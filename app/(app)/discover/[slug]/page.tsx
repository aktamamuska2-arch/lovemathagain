import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DISCOVERIES } from "@/content/discover";
import { SITE_NAME, abs, plain } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Rich from "@/components/Rich";
import { WidgetView } from "@/components/widgets";
import { Compound, Fibonacci, Halves } from "@/components/DiscoverWidgets";

export const dynamicParams = false;
export function generateStaticParams() { return DISCOVERIES.map((d) => ({ slug: d.slug })); }
type Params = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Params): Promise<Metadata> { const { slug } = await params; const d = DISCOVERIES.find((x) => x.slug === slug); if (!d) return {};
  const description = plain(`${d.teaser} ${d.sections[0].body}`);
  return { title: d.title, description, alternates: { canonical: abs(`/discover/${d.slug}/`) }, openGraph: { type: "article", title: d.title, description, url: abs(`/discover/${d.slug}/`) } }; }

export default async function DiscoveryPage({ params }: Params) {
  const { slug } = await params;
  const d = DISCOVERIES.find((x) => x.slug === slug); if (!d) notFound();
  const others = DISCOVERIES.filter((x) => x.slug !== d.slug).slice(0, 2);
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-6 lg:py-10">
      <Link href="/discover/" className="text-sm font-bold text-muted hover:text-brand transition-colors">← Kembali ke Temukan</Link>

      <div className="mt-5 rounded-3xl overflow-hidden aspect-[16/9] border-2 border-line shadow-[0_5px_0_#e2e8f0]" style={{ background: d.colour }}>
        <img src={d.image} alt={d.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
      </div>

      <div className="mt-7">
        <p className="text-[13px] font-bold" style={{ color: d.colour }}>Temukan · {d.minutes} menit baca</p>
        <h1 className="text-3xl sm:text-5xl font-bold mt-2 leading-[1.08] text-ink">{d.title}</h1>
        <p className="text-lg text-muted mt-3">{d.teaser}</p>
      </div>

      <div className="space-y-8 mt-8">
        {d.sections.map((s, i) => (
          <section key={i} className="space-y-4">
            {s.heading && <h2 className="text-2xl font-bold text-ink">{s.heading}</h2>}
            <Rich text={s.body} className="text-[17px] text-ink/90" />
            {(s.widget || s.custom) && (
              <div className="card p-5 sm:p-6">
                {s.widget && <WidgetView w={s.widget} />}
                {s.custom === "fibonacci" && <Fibonacci />}
                {s.custom === "halves" && <Halves />}
                {s.custom === "compound" && <Compound />}
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="card p-6 mt-10">
        <p className="font-display text-lg font-bold text-ink">Terkait dengan</p>
        <div className="flex flex-wrap gap-2.5 mt-3">
          {d.connects.map((c) => (
            <Link key={c.href} href={c.href} className="btn-ghost h-10 px-4 text-[14px]">
              {c.label} →
            </Link>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        {others.map((o) => (
          <Link key={o.slug} href={`/discover/${o.slug}/`} className="card p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
            <img src={o.image} alt={o.title} referrerPolicy="no-referrer" className="size-16 rounded-xl object-cover shrink-0 border border-line" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold" style={{ color: o.colour }}>Cerita berikutnya</p>
              <p className="font-display font-bold text-[15px] text-ink leading-snug truncate">{o.title}</p>
            </div>
          </Link>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: d.title, description: plain(d.teaser + " " + d.sections[0].body, 300), url: abs(`/discover/${d.slug}/`), author: { "@type": "Organization", name: SITE_NAME }, publisher: { "@type": "Organization", name: SITE_NAME } }} />
    </article>
  );
}
