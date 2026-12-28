"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { GLOSSARY } from "@/content/glossary";
import { lessonForConcept } from "@/content/course";
import { RichInline } from "@/components/Rich";
import { slugify } from "@/lib/site";

export default function GlossaryPage() {
  const [q, setQ] = useState("");
  const terms = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GLOSSARY.filter((t) => !s || [t.term, t.def, ...(t.also ?? [])].join(" ").toLowerCase().includes(s)).sort((a, b) => a.term.localeCompare(b.term));
  }, [q]);
  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6 lg:py-10">
      <h1 className="text-[32px] sm:text-[42px] leading-tight text-ink">Glosarium</h1>
      <p className="text-muted mt-1.5 mb-6 text-[16px]">Setiap istilah yang kamu temui di kursus, dijelaskan dengan bahasa yang mudah dipahami.</p>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Cari istilah, mis. denominator"
        aria-label="Cari di glosarium"
        className="w-full h-13 rounded-2xl border-2 border-line focus:border-brand outline-none px-5 text-[16px] font-medium bg-white mb-7 shadow-[0_3px_0_#e2e8f0]"
      />
      {letters.map((L) => (
        <section key={L} className="mb-7">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="size-8 rounded-xl bg-amber text-white font-display font-extrabold text-[15px] grid place-items-center shadow-[0_2px_0_var(--color-amber-dark)]">{L}</span>
            <h2 className="sr-only">{L}</h2>
          </div>
          <div className="card divide-y-2 divide-line overflow-hidden">
            {terms.filter((t) => t.term[0].toUpperCase() === L).map((t) => {
              const lesson = t.concept ? lessonForConcept(t.concept) : null;
              return (
                <div key={t.term} id={t.term.toLowerCase().replace(/[^a-z]+/g, "-")} className="p-5 hover:bg-canvas/60 transition-colors">
                  <h3 className="font-display font-bold text-[19px] text-ink">
                    <Link href={`/glossary/${slugify(t.term)}/`} className="hover:text-brand hover:underline underline-offset-4">{t.term}</Link>
                    {t.also && <span className="text-[13px] font-medium text-muted"> · juga disebut {t.also.join(", ")}</span>}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-ink/90 leading-relaxed"><RichInline text={t.def} /></p>
                  {t.example && <p className="mt-1.5 text-[14px] text-muted">Contoh: <RichInline text={t.example} /></p>}
                  {lesson && (
                    <Link href={`/learn/${lesson.module.id}/${lesson.lesson.id}/`} className="inline-block mt-2.5 text-[13px] font-bold text-brand hover:underline underline-offset-4">
                      Pelajari: {lesson.lesson.title} →
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {!terms.length && <p className="text-muted font-medium">Tidak ada istilah yang cocok. Coba kata yang lebih singkat.</p>}
    </div>
  );
}
