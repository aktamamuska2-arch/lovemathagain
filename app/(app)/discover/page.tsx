import Link from "next/link";
import type { Metadata } from "next";
import { DISCOVERIES } from "@/content/discover";
import { abs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Temukan: cerita singkat tentang indahnya matematika",
  description: "Bilangan prima, rasio emas, jumlah tak hingga, dan matematika uang, dijelaskan secara visual dalam beberapa menit.",
  alternates: { canonical: abs("/discover/") },
};

export default function DiscoverPage() {
  const featured = DISCOVERIES[0];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-6 lg:py-9 animate-[rise_.45s_ease-out]">
      {/* Dramatic Editorial Spotlight Banner */}
      <section
        className="relative rounded-[28px] overflow-hidden border-2 border-[#312e81]/35 min-h-[240px] sm:min-h-[270px] flex items-end mb-9"
        style={{
          background: "#0b1120",
          boxShadow: "0 7px 0 rgba(30, 27, 75, 0.28), 0 24px 48px -22px rgba(15, 23, 42, 0.7)",
        }}
      >
        <img
          src="/images/discover-spotlight.jpg"
          alt="Spiral rasio emas dan polihedra kristal berkilau"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(96deg, rgba(11,17,32,0.92) 0%, rgba(11,17,32,0.78) 46%, rgba(11,17,32,0.22) 100%)",
          }}
        />
        <div className="relative z-10 p-6 sm:p-9 max-w-xl text-white">
          <p className="text-[12px] font-extrabold text-[#fbbf24] tracking-wide">
            Cerita visual interaktif · Tanpa kuis, tanpa tekanan
          </p>
          <h1 className="text-[34px] sm:text-[44px] leading-[1.06] text-white mt-1.5">Temukan</h1>
          <p className="text-white/88 mt-2.5 text-[15px] sm:text-[16px] leading-relaxed">
            Kisah visual singkat tentang pola tersembunyi, bilangan ajaib, dan keindahan matematika di sekitar kita.
          </p>
          {featured && (
            <Link href={`/discover/${featured.slug}/`} className="btn-gold mt-5 h-11 px-6 text-[14.5px]">
              Mulai baca: {featured.title} →
            </Link>
          )}
        </div>
      </section>

      <div className="grid sm:grid-cols-2 gap-6">
        {DISCOVERIES.map((d) => (
          <Link
            key={d.slug}
            href={`/discover/${d.slug}/`}
            className="rounded-[26px] bg-white border-2 overflow-hidden card-lift group flex flex-col"
            style={{
              borderColor: `color-mix(in srgb, ${d.colour} 32%, #dce3ee)`,
              boxShadow: `0 6px 0 color-mix(in srgb, ${d.colour} 22%, #dce3ee), 0 16px 32px -22px rgba(18,32,59,0.22)`,
            }}
          >
            <div className="aspect-[16/9] w-full relative overflow-hidden" style={{ background: d.colour }}>
              <img
                src={d.image}
                alt={d.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(15,23,42,0.45), transparent)" }}
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[12px] font-extrabold" style={{ color: d.colour }}>
                  {d.minutes} menit baca interaktif
                </p>
                <h2 className="text-[23px] font-bold text-ink mt-1 leading-snug">{d.title}</h2>
                <p className="text-muted mt-1.5 text-[15px] leading-relaxed">{d.teaser}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-line/70">
                <span className="text-[14px] font-extrabold" style={{ color: d.colour }}>Baca cerita</span>
                <span
                  className="size-8 rounded-full grid place-items-center text-white text-[14px] font-bold transition-transform group-hover:translate-x-1"
                  style={{ background: d.colour }}
                  aria-hidden
                >
                  →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
