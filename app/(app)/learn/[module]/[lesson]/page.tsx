import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Card, Question } from "@/lib/course/types";
import { LESSONS, conceptName, lessonIntro, lessonPageHref, moduleHref, playHref } from "@/content/course";
import { SITE_NAME, abs, plain } from "@/lib/site";
import Rich, { RichInline } from "@/components/Rich";
import { WidgetView } from "@/components/widgets";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() { return LESSONS.map((r) => ({ module: r.module.id, lesson: r.lesson.id })); }
type Params = { params: Promise<{ module: string; lesson: string }> };
const find = (m: string, l: string) => LESSONS.find((r) => r.module.id === m && r.lesson.id === l);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { module, lesson } = await params; const r = find(module, lesson); if (!r) return {};
  const url = abs(lessonPageHref(r.module, r.lesson));
  const description = plain(`${r.lesson.blurb} ${lessonIntro(r.lesson)}`);
  return { title: `${r.lesson.title}: ${r.module.title}`, description, alternates: { canonical: url },
    openGraph: { type: "article", title: r.lesson.title, description, url } };
}

const LABEL: Record<string, string> = { discover: "Temukan", explain: "Pahami", explore: "Visualisasikan", example: "Contoh soal", apply: "Terapkan", continue: "Berikutnya" };

function answerOf(q: Question) {
  switch (q.kind) {
    case "mcq": return q.options.filter((o) => o.correct).map((o) => o.text).join(" or ");
    case "numeric": return `$${q.answer}$${q.unit ? " " + q.unit : ""}`;
    case "fill": return q.template.replace(/\{([^}]+)\}/g, "**$1**");
    case "order": return q.items.join(", ");
    case "match": return q.pairs.map(([a, b]) => `${a} → ${b}`).join(", ");
    default: return `$${q.answer}$`;
  }
}

function TryIt({ q, n }: { q: Question; n: number }) {
  return (
    <div className="card p-6">
      <p className="text-[12px] font-extrabold text-brand">Coba sendiri · soal {n}</p>
      <div className="text-lg font-bold text-ink mt-2"><Rich text={q.prompt} /></div>
      {q.kind === "mcq" && <ul className="mt-3 space-y-2">{q.options.map((o, i) => <li key={i} className="flex items-center gap-3"><span className="size-7 rounded-lg bg-soft text-muted text-xs font-extrabold grid place-items-center">{String.fromCharCode(65 + i)}</span><RichInline text={o.text} /></li>)}</ul>}
      {q.kind === "order" && <p className="mt-2 text-muted">Urutkan: <RichInline text={[...q.items].sort().join(", ")} /></p>}
      <details className="mt-4 group">
        <summary className="cursor-pointer font-bold text-ok-dark hover:underline list-none">Lihat jawaban →</summary>
        <div className="mt-2.5 rounded-2xl bg-ok-soft border-2 border-ok/20 p-4 space-y-1"><p className="font-bold text-ok-dark">Jawaban: <RichInline text={answerOf(q)} /></p><Rich text={q.explain} className="text-ink/80" /></div>
      </details>
    </div>
  );
}

export default async function LessonArticle({ params }: Params) {
  const { module, lesson } = await params; const r = find(module, lesson); if (!r) notFound();
  const { module: m, lesson: l } = r;
  const prev = LESSONS[r.global - 1], next = LESSONS[r.global + 1];
  let qn = 0;
  const block = (c: Card, i: number) => {
    if (c.type === "practice") return null;
    if (c.type === "question") return <TryIt key={i} q={c.q} n={++qn} />;
    if (c.type === "continue") return null;
    if (c.type === "example") return (
      <section key={i}>
        <p className="text-[12px] font-extrabold text-gold-dark">{LABEL.example}</p>
        {c.title && <h2 className="text-2xl mt-1 text-ink">{c.title}</h2>}
        <div className="mt-3 text-lg rounded-2xl bg-brand-soft border-2 border-brand/20 p-5 font-medium"><Rich text={c.problem} /></div>
        {c.widget && <div className="card p-5 mt-4"><WidgetView w={c.widget} /></div>}
        <ol className="mt-4 space-y-3">{c.steps.map((s, k) => <li key={k} className="flex gap-3"><span className="shrink-0 size-8 rounded-xl bg-brand text-white text-sm font-extrabold grid place-items-center shadow-[0_2px_0_var(--color-brand-dark)]">{k + 1}</span><Rich text={s} className="pt-0.5" /></li>)}</ol>
      </section>
    );
    return (
      <section key={i}>
        <p className="text-[12px] font-extrabold text-brand">{LABEL[c.type]}</p>
        {"title" in c && c.title && <h2 className="text-2xl mt-1 text-ink">{c.title}</h2>}
        <Rich text={c.body} className="mt-3 text-[17px] text-ink/85" />
        {"widget" in c && c.widget && <div className="card p-5 mt-5"><WidgetView w={c.widget} /></div>}
        {c.type === "explore" && c.caption && <p className="text-sm text-muted mt-2">{c.caption}</p>}
        {c.type === "apply" && c.q && <div className="mt-5"><TryIt q={c.q} n={++qn} /></div>}
      </section>
    );
  };
  return (
    <article className="max-w-2xl mx-auto px-5 sm:px-8 py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted flex flex-wrap gap-1.5">
        <Link href="/learn/" className="hover:text-brand">Belajar</Link><span aria-hidden>/</span>
        <Link href={moduleHref(m)} className="hover:text-brand">{m.title}</Link>
      </nav>
      <header className="mt-6">
        <p className="text-[13px] font-extrabold" style={{ color: m.colour }}>{m.title} · Pelajaran {r.index + 1} dari {m.lessons.length}</p>
        <h1 className="text-4xl sm:text-5xl mt-2 text-ink">{l.title}</h1>
        <p className="text-lg text-muted mt-3">{l.blurb}</p>
        <div className="flex flex-wrap items-center gap-4 mt-6">
          <Link href={playHref(l)} className="btn-ok">Mulai pelajaran interaktif →</Link>
          <span className="text-sm font-semibold text-muted">Sekitar {Math.max(4, Math.round(l.cards.length * 0.8))} menit · gratis</span>
        </div>
      </header>
      <div className="mt-12 space-y-12">{l.cards.map(block)}</div>
      <aside className="mt-14 rounded-3xl p-7" style={{ background: m.soft }}>
        <h2 className="text-2xl">Latihan sampai benar-benar paham</h2>
        <p className="mt-2 text-ink/75">Pelajaran interaktif menghadirkan soal latihan baru setiap kali, menjelaskan setiap kesalahan, dan mengingatkan kembali beberapa hari kemudian.</p>
        <Link href={playHref(l)} className="btn-ok mt-5">Mulai pelajaran</Link>
        {l.concepts.length > 0 && <p className="text-sm text-ink/60 mt-4">Kemampuan: {l.concepts.map(conceptName).join(", ")}</p>}
      </aside>
      <nav className="mt-10 grid sm:grid-cols-2 gap-3" aria-label="Pelajaran lainnya">
        {prev ? <Link href={lessonPageHref(prev.module, prev.lesson)} className="rounded-2xl border border-line p-4 hover:bg-soft"><span className="eyebrow block">Sebelumnya</span><span className="font-semibold">{prev.lesson.title}</span></Link> : <span />}
        {next && <Link href={lessonPageHref(next.module, next.lesson)} className="rounded-2xl border border-line p-4 hover:bg-soft sm:text-right"><span className="eyebrow block">Berikutnya</span><span className="font-semibold">{next.lesson.title}</span></Link>}
      </nav>
      {l.notes && <p className="mt-8 text-sm text-muted">Ingin lebih mendalam? Baca <Link href={l.notes} className="underline underline-offset-4 hover:text-ink">catatan lengkap untuk topik ini</Link>.</p>}
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "LearningResource", name: l.title, description: plain(`${l.blurb} ${lessonIntro(l)}`, 300),
          url: abs(lessonPageHref(m, l)), learningResourceType: "Lesson", educationalLevel: "Beginner", inLanguage: "en", isAccessibleForFree: true,
          teaches: l.concepts.map(conceptName), isPartOf: { "@type": "Course", name: m.title, url: abs(moduleHref(m)) },
          provider: { "@type": "Organization", name: SITE_NAME, url: abs("/") } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Learn", item: abs("/learn/") },
          { "@type": "ListItem", position: 2, name: m.title, item: abs(moduleHref(m)) },
          { "@type": "ListItem", position: 3, name: l.title, item: abs(lessonPageHref(m, l)) }] },
      ]} />
    </article>
  );
}
