import { PageIntro } from "@/components/layout/page-intro";

export const metadata = { title: "Kebijakan Privasi" };

export default function KebijakanPrivasiPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
      <PageIntro
        eyebrow="Privasi"
        title="Kebijakan privasi."
        description="Kami hanya menggunakan data yang Anda kirim untuk menindaklanjuti permintaan pesanan atau penawaran."
      />

      <div className="text-muted-foreground space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="text-cocoa text-xl font-semibold">
            Data yang dikumpulkan
          </h2>
          <p className="mt-2">
            Nama, nomor WhatsApp, email (opsional), instansi (opsional), detail
            pesanan, dan tanggal acara yang Anda kirim melalui formulir.
          </p>
        </section>

        <section>
          <h2 className="text-cocoa text-xl font-semibold">
            Tujuan penggunaan
          </h2>
          <p className="mt-2">
            Data digunakan untuk menghubungi Anda, menyiapkan penawaran,
            merencanakan produksi, dan menindaklanjuti pesanan.
          </p>
        </section>

        <section>
          <h2 className="text-cocoa text-xl font-semibold">Penyimpanan</h2>
          <p className="mt-2">
            Data disimpan untuk kebutuhan tindak lanjut dan dihapus atau
            dianonimkan setelah masa retensi yang berlaku. Akses dibatasi pada
            admin yang berwenang.
          </p>
        </section>

        <section>
          <h2 className="text-cocoa text-xl font-semibold">Kontak</h2>
          <p className="mt-2">
            Untuk pertanyaan atau permintaan penghapusan data, hubungi{" "}
            <a
              href="https://wa.me/6285100604013"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link font-semibold underline-offset-4 hover:underline"
            >
              WhatsApp admin
            </a>
            .
          </p>
        </section>

        <p className="text-muted-foreground text-xs">
          Dokumen ini masih versi awal dan akan dilengkapi sebelum peluncuran.
        </p>
      </div>
    </div>
  );
}
