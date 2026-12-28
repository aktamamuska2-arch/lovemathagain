import Link from "next/link";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum, allLessons, isWritten } from "@/lib/curriculum";
import { lessonHref, phaseHref, unitHref } from "@/lib/plan";

export const metadata: Metadata = { title: "Catatan matematika, dari berhitung hingga universitas", description: "Catatan tertulis lengkap untuk setiap topik, dari nilai tempat dan pembagian bersusun hingga kalkulus, lengkap dengan contoh soal, latihan, dan jawaban.", alternates: { canonical: abs("/notes/") } };

export default function CoursePage() {
  const written = allLessons.filter(isWritten).length;
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/">Beranda</Link> / <span>Catatan</span></div>
      <h1>Catatan pelajaran</h1>
      <p className="muted" style={{ fontSize: 17, maxWidth: "62ch" }}>
        Catatan tertulis lengkap di balik kursus: sepuluh tahap, {allLessons.length} topik, sesuai urutan rencana 730 hari. Setiap pelajaran berisi penjelasan, contoh soal, latihan, dan jawaban. Sejauh ini {written} pelajaran sudah tersedia; sisanya menampilkan panduan belajar sementara.
      </p>
      <div className="toc">
        {curriculum.phases.map((p, pi) => (
          <section className="card" key={p.slug}>
            <h2 style={{ marginTop: 4 }}><Link href={phaseHref(p)} style={{ color: "inherit" }}>Tahap {pi + 1}: {p.name}</Link></h2>
            {p.units.map((u) => (
              <div key={u.slug}>
                <h3><Link href={unitHref(p, u)} style={{ color: "inherit" }}>{u.name}</Link></h3>
                <ol>
                  {u.lessons.map((l) => {
                    const ref = allLessons.find((r) => r.href === lessonHref(p, u, l))!;
                    return (
                      <li key={l.slug}>
                        <Link href={lessonHref(p, u, l)}>{l.title}</Link>
                        {!isWritten(ref) && <span className="badge">segera</span>}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
