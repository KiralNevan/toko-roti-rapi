import { GalleryFilter } from "@/components/gallery/gallery-filter";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { getPublicGalleries } from "@/lib/queries/galleries";
import { getSettings } from "@/lib/settings";

export const metadata = {
  title: "Galeri Acara",
  description:
    "Contoh tampahan, hantaran pernikahan, dan parcel musiman dari Toko Roti Rapi Semarang.",
  alternates: { canonical: "/galeri-acara" },
};

const categoryMap = {
  tampahan: "TAMPAHAN",
  hantaran: "HANTARAN",
  parcel: "PARCEL",
} as const;

type SearchParams = { kategori?: string };

export default async function GaleriAcaraPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const rawCategory =
    typeof params.kategori === "string" ? params.kategori : "";
  const category = categoryMap[rawCategory as keyof typeof categoryMap];

  const [settings, items] = await Promise.all([
    getSettings(),
    getPublicGalleries(category),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Galeri acara
      </p>
      <h1 className="text-cocoa mt-3 max-w-3xl text-4xl leading-tight font-semibold md:text-5xl">
        Tampahan, hantaran, dan parcel yang disusun rapi.
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
        Contoh paket untuk lamaran, pernikahan, syukuran, dan musim parcel. Isi
        dan harga final dikonfirmasi admin sesuai kebutuhan acara.
      </p>

      <div className="mt-8">
        <GalleryFilter active={category ? rawCategory : undefined} />
      </div>

      <p className="text-muted-foreground mt-6 text-sm">
        {items.length} item ditampilkan.
      </p>

      <div className="mt-4">
        {items.length > 0 ? (
          <GalleryGrid items={items} whatsapp={settings.contact.whatsapp} />
        ) : (
          <div className="border-border bg-surface rounded-lg border px-5 py-14 text-center">
            <p className="text-cocoa font-display text-2xl font-semibold">
              Belum ada item di kategori ini.
            </p>
            <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm">
              Hubungi admin untuk melihat contoh paket atau menanyakan paket
              musiman yang sedang tersedia.
            </p>
            <a
              href={`https://wa.me/${settings.contact.whatsapp}?text=${encodeURIComponent(
                "Halo, saya ingin melihat contoh tampahan/hantaran/parcel.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4 inline-block text-sm font-semibold hover:underline"
            >
              Tanya via WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
