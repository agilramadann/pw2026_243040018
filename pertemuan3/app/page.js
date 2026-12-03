import Link from "next/link";
import { daftarBuku } from "@/data/buku";

export default function HomePage() {
  const bukuPilihan = daftarBuku.slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl border border-emerald-900/10 bg-emerald-950 p-8 text-white shadow-xl shadow-emerald-950/10 sm:p-10">
        <span className="inline-block rounded-full border border-emerald-400/40 px-3 py-1 text-xs font-medium text-emerald-200">
          Koleksi Digital &amp; Rak Teknik Informatika
        </span>
        <h1 className="mt-5 max-w-xl text-4xl font-bold leading-tight">
          Temukan bacaan terbaik untuk setiap tahap belajar.
        </h1>
        <p className="mt-4 max-w-2xl text-emerald-100/85">
          Jelajahi referensi pemrograman, teknologi web, desain antarmuka,
          sistem, dan pengembangan diri dalam satu katalog ringan.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/buku"
            className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-amber-200"
          >
            Lihat Katalog Buku
          </Link>
          <Link
            href="/tentang"
            className="rounded-full border border-emerald-400/50 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900"
          >
            Info Layanan
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Buku Rekomendasi</h2>
          <Link
            href="/buku"
            className="text-sm font-medium text-slate-700 hover:underline"
          >
            Semua Koleksi &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {bukuPilihan.map((buku) => (
            <Link
              key={buku.id}
              href={`/buku/${buku.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                {buku.ikon}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{buku.judul}</h3>
              <p className="mt-1 text-xs text-slate-500">{buku.penulis}</p>
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {buku.kategori}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
