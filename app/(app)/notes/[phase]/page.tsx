import Link from "next/link";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { abs } from "@/lib/site";
import { curriculum, findPhase } from "@/lib/curriculum";
import { readLesson } from "@/lib/markdown";
import { unitHref, lessonHref } from "@/lib/plan";
import Sidebar from "@/components/Sidebar";
import LessonBody from "@/components/LessonBody";
import Resources from "@/components/Resources";

export const dynamicParams = false;
export function generateStaticParams() { return curriculum.phases.map((p) => ({ phase: p.slug })); }

type Params = { params: Promise<{ phase: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = findPhase((await params).phase);
  return p ? { title: `${p.name}: catatan pelajaran`, description: `Catatan tertulis untuk ${p.name.toLowerCase()}: ${p.units.map((u) => u.name.toLowerCase()).join(", ")}.`, alternates: { canonical: abs(`/notes/${p.slug}/`) } } : {};
}

export default async function PhasePage({ params }: Params) {
  const { phase } = await params;
  const p = findPhase(phase);
  if (!p) notFound();
  const pi = curriculum.phases.indexOf(p);
  const test = await readLesson(path.join(process.cwd(), "content", "phases", `${p.slug}.md`));
  return (
    <div className="wrap">
      <div className="crumbs"><Link href="/notes/">Catatan</Link> / <span>Tahap {pi + 1}</span></div>
      <div className="learn">
        <Sidebar phaseSlug={p.slug} />
        <article>
          <h1>Tahap {pi + 1}: {p.name}</h1>
          <div className="card">
            <h3 style={{ marginTop: 0 }}>Unit di tahap ini</h3>
            <ol style={{ margin: 0, paddingLeft: 22 }}>
              {p.units.map((u) => (
                <li key={u.slug}>
                  <Link href={unitHref(p, u)}>{u.name}</Link>{" "}
                  <span className="muted small">· {u.lessons.length} pelajaran, mulai dari <Link href={lessonHref(p, u, u.lessons[0])}>{u.lessons[0].title}</Link></span>
                </li>
              ))}
            </ol>
            <Resources phase={p} />
          </div>
          <h2>Tes evaluasi</h2>
          {test ? (
            <LessonBody html={test.html} answersHtml={test.answersHtml} label="Lihat jawaban (setelah selesai)" />
          ) : (
            <div className="soon">
              <p style={{ marginTop: 0 }}>Tes tertulis untuk tahap ini segera hadir. Untuk sementara, kamu bisa membuatnya sendiri:</p>
              <ol>
                <li>Dari setiap unit, pilih dua soal latihan terakhir dari setiap pelajaran.</li>
                <li>Pasang pengatur waktu 30 menit dan kerjakan tanpa melihat catatan.</li>
                <li>Periksa semua jawaban. Di bawah 75%? Luangkan dua hari Minggu berikutnya untuk unit terlemahmu.</li>
              </ol>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
