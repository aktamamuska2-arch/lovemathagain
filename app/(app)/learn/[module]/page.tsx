import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MODULES, lessonPageHref, moduleHref, phaseOf, playHref } from "@/content/course";
import Icon from "@/components/Icon";
import { SITE_NAME, abs } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() { return MODULES.map((m) => ({ module: m.id })); }
type Params = { params: Promise<{ module: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { module } = await params; const m = MODULES.find((x) => x.id === module);
  if (!m) return {};
  const title = `${m.title}: free interactive lessons`;
  const description = `${m.description} Short interactive lessons with worked examples, practice and instant feedback.`;
  return { title, description, alternates: { canonical: abs(moduleHref(m)) }, openGraph: { title, description, url: abs(moduleHref(m)) } };
}

export default async function ModulePage({ params }: Params) {
  const { module } = await params;
  const mi = MODULES.findIndex((x) => x.id === module); if (mi < 0) notFound();
  const m = MODULES[mi]; const next = MODULES[mi + 1]; const ph = phaseOf(m);
  const unitNo = ph.units.findIndex((u) => u.id === m.id) + 1;
  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
        <Link href="/learn/" className="hover:text-brand">Belajar</Link> <span aria-hidden>/</span> <Link href={`/learn/#phase-${ph.n}`} className="hover:text-brand">Tahap {ph.n}</Link> <span aria-hidden>/</span> <span className="text-ink">{m.title}</span>
      </nav>
      <header
        className="mt-6 rounded-3xl p-7 sm:p-9 text-white"
        style={{
          background: m.colour,
          boxShadow: `0 6px 0 color-mix(in srgb, ${m.colour} 72%, black)`,
        }}
      >
        <div className="inline-grid size-14 rounded-2xl bg-white/20 border-2 border-white/30 place-items-center font-display text-2xl font-extrabold" aria-hidden>{m.glyph}</div>
        <p className="mt-5 text-[13px] font-bold text-white/85">Tahap {ph.n} · {ph.name} · Unit {unitNo} dari {ph.units.length}</p>
        <h1 className="text-3xl sm:text-5xl mt-1 text-white">{m.title}</h1>
        <p className="mt-3 text-[17px] text-white/90 max-w-xl">{m.description}</p>
        <Link href={playHref(m.lessons[0])} className="btn bg-white text-ink hover:bg-white/95 mt-6 shadow-[0_4px_0_rgba(0,0,0,0.2)]">
          Mulai pelajaran pertama →
        </Link>
      </header>
      <h2 className="text-2xl mt-10 mb-1 text-ink">{m.stops.length} pelajaran</h2>
      <p className="text-muted mb-5 text-[15px]">{m.lessons.length === m.stops.length ? "Semua sudah interaktif." : `${m.lessons.length} sudah interaktif; sisanya langsung bisa dibuka lewat catatan & panduan belajar.`}</p>
      <ol className="card divide-y-2 divide-line overflow-hidden">
        {m.stops.map((st, i) => st.kind === "lesson" ? (
          <li key={st.lesson.id} className="p-5 flex items-center gap-4 hover:bg-canvas/60 transition-colors">
            <span className="size-10 rounded-xl font-display font-extrabold text-sm grid place-items-center shrink-0 tabular-nums" style={{ background: m.soft, color: m.colour }}>{String(i + 1).padStart(2, "0")}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-[17px] font-bold text-ink"><Link href={lessonPageHref(m, st.lesson)} className="hover:text-brand hover:underline underline-offset-4">{st.lesson.title}</Link></h3>
              <p className="text-muted text-[14px] mt-0.5">{st.lesson.blurb}</p>
            </div>
            <Link href={playHref(st.lesson)} className="btn-ok h-10 px-4 text-sm shrink-0">Mulai</Link>
          </li>
        ) : (
          <li key={"soon-" + i} className="p-5 flex items-center gap-4 hover:bg-canvas/60 transition-colors">
            <span className="size-10 rounded-xl font-display font-bold text-sm grid place-items-center shrink-0 tabular-nums" style={{ background: m.soft, color: m.colour }}>{String(i + 1).padStart(2, "0")}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-[16px] font-bold text-ink flex items-center gap-2">
                <Icon name="book" className="size-4 shrink-0" />
                <Link href={st.notes} className="hover:text-brand hover:underline underline-offset-4">{st.title}</Link>
              </h3>
              <p className="mt-0.5 text-[13px] text-muted">{st.written ? "Catatan tertulis lengkap siap dibaca." : "Panduan belajar & referensi gratis siap dibuka."}</p>
            </div>
            <Link href={st.notes} className="btn-ghost h-10 px-4 text-sm shrink-0">{st.written ? "Baca catatan" : "Buka materi"}</Link>
          </li>
        ))}
      </ol>
      {next && (
        <Link href={moduleHref(next)} className="mt-8 card flex items-center justify-between p-6 hover:-translate-y-0.5 transition-transform">
          <span><span className="text-[12px] font-bold block" style={{ color: next.colour }}>Unit berikutnya</span><span className="font-display text-xl font-bold text-ink">{next.title}</span></span>
          <span className="size-12 rounded-2xl text-white grid place-items-center font-display text-lg font-extrabold" style={{ background: next.colour, boxShadow: `0 3px 0 color-mix(in srgb, ${next.colour} 72%, black)` }} aria-hidden>{next.glyph}</span>
        </Link>
      )}
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Course", name: m.title, description: m.description, url: abs(moduleHref(m)),
        provider: { "@type": "Organization", name: SITE_NAME, url: abs("/") }, isAccessibleForFree: true, inLanguage: "en",
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${m.lessons.length * 8}M` },
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD", category: "Free" },
        hasPart: m.lessons.map((l) => ({ "@type": "LearningResource", name: l.title, url: abs(lessonPageHref(m, l)) })),
        isPartOf: { "@type": "Course", name: ph.name },
      }} />
    </div>
  );
}
