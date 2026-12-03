"use client";

import { ImagePlus, Loader2 } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;

  const bitmap = await createImageBitmap(file);
  const max = 1600;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    return file;
  }

  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/webp", 0.82);
  });

  if (!blob) return file;

  return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", {
    type: "image/webp",
  });
}

export function ImageUploadField({
  initialUrl,
  initialAlt,
  label = "Foto",
  urlName = "imageUrl",
  altName = "imageAlt",
}: {
  initialUrl?: string | null;
  initialAlt?: string | null;
  label?: string;
  urlName?: string;
  altName?: string;
}) {
  const id = useId();
  const fileId = `${id}-file`;
  const altId = `${id}-alt`;
  const [url, setUrl] = useState(initialUrl ?? "");
  const [alt, setAlt] = useState(initialAlt ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const compressed = await compressImage(file);
      const body = new FormData();
      body.append("file", compressed);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body,
      });

      const result = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !result.url) {
        throw new Error(result.error ?? "Upload gagal.");
      }

      setUrl(result.url);
      if (!alt) {
        setAlt(file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
      }
    } catch (uploadError) {
      setError(
        uploadError instanceof Error ? uploadError.message : "Upload gagal.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <Label htmlFor={fileId}>{label}</Label>
      <input type="hidden" name={urlName} value={url} />
      <input type="hidden" name={altName} value={alt} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="border-border bg-surface-muted flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-md border">
          {url ? (
            <Image
              src={url}
              alt={alt || "Pratinjau gambar"}
              width={112}
              height={112}
              className="size-28 object-cover"
              unoptimized
            />
          ) : (
            <ImagePlus
              className="text-muted-foreground size-8"
              aria-hidden="true"
            />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <Input
            ref={inputRef}
            id={fileId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(event) => handleFile(event.target.files?.[0])}
            disabled={uploading}
            className="h-auto py-2"
          />
          <p className="text-muted-foreground text-xs">
            JPG/PNG/WebP, maksimal 4 MB. Dikompres otomatis ke WebP.
          </p>
          {uploading ? (
            <p className="text-muted-foreground flex items-center gap-2 text-xs">
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              Mengunggah dan mengompres…
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="text-danger text-xs font-medium">
              {error}
            </p>
          ) : null}
          <div className="space-y-1.5">
            <Label htmlFor={altId} className="text-xs">
              Teks alternatif (alt)
            </Label>
            <Input
              id={altId}
              value={alt}
              onChange={(event) => setAlt(event.target.value)}
              placeholder="Deskripsi singkat gambar"
              maxLength={160}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
