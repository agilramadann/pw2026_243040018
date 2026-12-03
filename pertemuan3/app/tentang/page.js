import Link from "next/link";

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-emerald-950">Tentang RakAruna</h1>
        <p className="mt-2 text-slate-600">
          RakAruna adalah katalog referensi mini karya Agil Ramadhan (NPM
          243040018) untuk mendukung pembelajaran Teknologi Informasi.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00-17.00 WIB</li>
            <li>Sabtu: 09.00-14.00 WIB</li>
            <li>Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Lokasi Ruang Baca</h2>
          <p className="mt-2 text-sm text-slate-600">
            Jl. Dr. Setiabudi No.193, Gegerkalong, Kec. Sukasari, Kota Bandung,
            Jawa Barat 40153.
          </p>
        </div>
      </div>
      <Link
        href="/buku"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Jelajahi Katalog Buku
      </Link>
    </div>
  );
}
