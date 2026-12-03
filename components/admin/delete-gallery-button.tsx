"use client";

import { deleteGallery } from "@/app/(admin)/admin/(dashboard)/galeri/actions";
import { Button } from "@/components/ui/button";

export function DeleteGalleryButton({
  id,
  title,
}: {
  id: number;
  title: string;
}) {
  return (
    <form
      action={deleteGallery}
      onSubmit={(event) => {
        if (!window.confirm(`Hapus item galeri "${title}"?`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="ghost" size="sm" className="text-danger">
        Hapus
      </Button>
    </form>
  );
}
