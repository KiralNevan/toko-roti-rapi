export default function Loading() {
  return (
    <div
      className="mx-auto max-w-6xl px-5 py-16"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="bg-sand h-3 w-32 rounded-full" />
      <div className="bg-sand mt-4 h-10 w-2/3 rounded-md" />
      <div className="bg-sand/70 mt-3 h-4 w-1/2 rounded-md" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-sand/60 h-32 rounded-lg" />
        ))}
      </div>
      <span className="sr-only">Memuat halaman…</span>
    </div>
  );
}
