import Link from "next/link";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum } from "@/lib/curriculum";
import { phaseHref } from "@/lib/plan";

export const metadata: Metadata = { title: "Cara kerjanya: kebiasaan belajar matematika 30 menit sehari", description: "Satu pelajaran singkat sehari, ulasan hari Minggu, dan rentetan belajar ringan. Cara Love Math Again menjadikan matematika sebagai kebiasaan.", alternates: { canonical: abs("/how-it-works/") } };

export default function HowItWorks() {
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Hari Ini</Link> / <span>Cara kerjanya</span></div>
      <h1>Cara kerjanya</h1>
      <p className="muted" style={{ fontSize: 17, maxWidth: "62ch" }}>
        Satu pelajaran setiap pagi, tiga puluh menit, selama dua tahun. Kamu mulai dari berhitung dan selesai dengan matematika dasar yang dipakai pada fisika tahun pertama kuliah.
      </p>

      <div className="cols" style={{ marginTop: 20 }}>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>30 menit tersebut</h3>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            <li><b>5 menit pemanasan.</b> Kerjakan ulang satu soal dari kemarin dari ingatan.</li>
            <li><b>15 menit belajar.</b> Baca pelajaran dan salin contoh soal dengan tangan.</li>
            <li><b>10 menit latihan.</b> Kerjakan soal latihan, lalu buka jawaban dan periksa. Ulangi setiap kesalahan.</li>
          </ol>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Jadwal mingguan</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Senin sampai Sabtu: satu pelajaran baru.</li>
            <li>Minggu: ulasan dan kejar materi. Ulangi hari yang terlewat, lalu kerjakan ulang soal tersulit minggu itu.</li>
            <li>Akhir unit: hari latihan campuran.</li>
            <li>Akhir tahap: tes evaluasi berbatas waktu.</li>
            <li>Mulai Tahap 7: setiap topik mendapat dua hari, satu untuk belajar dan satu untuk latihan.</li>
          </ul>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Menjaga kebiasaan</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>Waktu sama, tempat sama. Tepat setelah gosok gigi, sebelum membuka ponsel.</li>
            <li>Jangan bolong dua kali berturut-turut. Sehari terlewat itu wajar; dua hari bisa jadi kebiasaan baru.</li>
            <li>Hari sibuk? Cukup kerjakan lima soal. Versi kecil tetap dihitung.</li>
            <li>Siapkan satu buku kotak-kotak khusus untuk belajar ini.</li>
          </ul>
        </div>
      </div>

      <h2>Sepuluh tahap belajar</h2>
      <div className="card">
        <ol style={{ margin: 0, paddingLeft: 22 }}>
          {curriculum.phases.map((p) => (
            <li key={p.slug} style={{ margin: "4px 0" }}>
              <Link href={phaseHref(p)}>{p.name}</Link>
              <span className="muted small"> · {p.units.map((u) => u.name).join(", ")}</span>
            </li>
          ))}
        </ol>
      </div>

      <h2>Buku rekomendasi (opsional)</h2>
      <div className="card">
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li><b>K.A. Stroud &amp; Dexter Booth, <i>Engineering Mathematics</i>.</b> Mulai dari aritmatika sampai kalkulus dalam langkah singkat yang mudah dicek mandiri. Mencakup Tahap 1–9.</li>
          <li><b>Mary Boas, <i>Mathematical Methods in the Physical Sciences</i>.</b> Buku pegangan standar matematika untuk mahasiswa fisika. Tahap 10.</li>
          <li><b>Buku teks matematika sekolah menengah dan kumpulan soal ujian.</b> Sangat bagus untuk tambahan latihan Tahap 1–6.</li>
        </ul>
        <p className="muted small" style={{ marginBottom: 0 }}>Kamu tidak wajib membelinya. Setiap halaman tahap menyertakan tautan kursus video dan buku teks gratis.</p>
      </div>
    </div>
  );
}
