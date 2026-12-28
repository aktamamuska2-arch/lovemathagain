"use client";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LEVELS, PATHWAYS, SUBJECTS, type Subject } from "@/content/course/map";
import { MODULES } from "@/content/course";
import { useHydrated, useProgress } from "@/lib/progress";
import Icon from "@/components/Icon";

const byId = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
function ancestors(id: string, acc = new Set<string>()) {
  for (const p of byId[id]?.prereqs ?? []) {
    if (!acc.has(p)) {
      acc.add(p);
      ancestors(p, acc);
    }
  }
  return acc;
}
const unlocks = (id: string) => SUBJECTS.filter((s) => s.prereqs.includes(id));

const LEVEL_COLORS = ["#2563EB", "#059669", "#7C3AED", "#EA580C", "#0284C7", "#DB2777", "#0F766E"];
const LEVEL_SOFTS = ["#EFF6FF", "#ECFDF5", "#F5F3FF", "#FFF7ED", "#F0F9FF", "#FDF2F8", "#F0FDFA"];

export default function ExplorePage() {
  const p = useProgress();
  const ready = useHydrated();
  const [sel, setSel] = useState<string>("numbers");
  const [path, setPath] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const nodes = useRef<Record<string, HTMLButtonElement | null>>({});
  const [edges, setEdges] = useState<{ from: string; to: string; d: string }[]>([]);

  const layout = useCallback(() => {
    const b = box.current?.getBoundingClientRect();
    if (!b) return;
    const out: { from: string; to: string; d: string }[] = [];
    for (const s of SUBJECTS) {
      for (const pr of s.prereqs) {
        const a = nodes.current[pr]?.getBoundingClientRect();
        const c = nodes.current[s.id]?.getBoundingClientRect();
        if (!a || !c) continue;
        const x1 = a.left + a.width / 2 - b.left;
        const y1 = a.bottom - b.top;
        const x2 = c.left + c.width / 2 - b.left;
        const y2 = c.top - b.top;
        const my = (y1 + y2) / 2;
        out.push({ from: pr, to: s.id, d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}` });
      }
    }
    setEdges(out);
  }, []);

  useLayoutEffect(() => { layout(); }, [layout]);
  useEffect(() => {
    const ro = new ResizeObserver(layout);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [layout]);

  const pathSet = path ? new Set(PATHWAYS.find((x) => x.id === path)!.subjects.flatMap((s) => [s, ...ancestors(s)])) : null;
  const focus = new Set([sel, ...ancestors(sel)]);
  const s = byId[sel];
  const sColor = LEVEL_COLORS[(s.level - 1) % LEVEL_COLORS.length];
  const sSoft = LEVEL_SOFTS[(s.level - 1) % LEVEL_SOFTS.length];
  const mod = s.live ? MODULES.find((m) => m.id === s.live) : null;
  const done = mod ? mod.lessons.filter((l) => p.lessons[l.id]?.done).length : 0;
  const status = (x: Subject) => {
    if (!x.live) return "planned";
    const m = MODULES.find((mm) => mm.id === x.live)!;
    const d = m.lessons.filter((l) => p.lessons[l.id]?.done).length;
    return ready && d === m.lessons.length ? "done" : ready && d > 0 ? "active" : "live";
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 lg:py-9 animate-[rise_.45s_ease-out]">
      {/* Illustrated Constellation Atlas Hero */}
      <div
        className="relative rounded-[28px] overflow-hidden border-2 border-[#312e81]/40 min-h-[185px] sm:min-h-[200px] flex items-end sm:items-center"
        style={{
          background: "#0f172a",
          boxShadow: "0 7px 0 rgba(30, 41, 59, 0.25), 0 22px 44px -22px rgba(15, 23, 42, 0.65)",
        }}
      >
        <img
          src="/images/explore-atlas.jpg"
          alt="Atlas konstelasi pulau matematika yang saling terhubung"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(100deg, rgba(10,18,40,0.92) 0%, rgba(10,18,40,0.78) 48%, rgba(10,18,40,0.28) 100%)",
          }}
        />
        <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 w-full">
          <div className="max-w-xl text-white">
            <p className="text-[12px] font-extrabold text-[#fbbf24] tracking-wide">
              {LEVELS.length} tingkat · {SUBJECTS.length} cabang ilmu matematika
            </p>
            <h1 className="text-[32px] sm:text-[42px] leading-[1.06] text-white mt-1">Peta matematika</h1>
            <p className="text-white/85 mt-2 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Dari berhitung hingga garda depan riset. Ketuk topik mana saja untuk menyalakan jalur dasarnya — semua bebas dibuka kapan pun.
            </p>
          </div>
          <Link href="/learn/" className="btn-ok h-11 px-5 text-[14px] self-start sm:self-center">
            Ke jalur belajar →
          </Link>
        </div>
      </div>

      {/* Pathway Filters */}
      <div className="flex gap-2 overflow-x-auto py-5 -mx-1 px-1">
        <button
          type="button"
          onClick={() => setPath(null)}
          className={"px-4 h-10 rounded-xl text-[14px] font-bold shrink-0 border-2 transition-all cursor-pointer whitespace-nowrap " +
            (!path
              ? "bg-ink text-white border-ink shadow-[0_3px_0_#020617]"
              : "bg-white text-ink border-line hover:bg-soft shadow-[0_3px_0_#dce3ee]")}
        >
          Semua jalur
        </button>
        {PATHWAYS.map((pw) => {
          const on = path === pw.id;
          return (
            <button
              type="button"
              key={pw.id}
              onClick={() => setPath(pw.id)}
              className={"px-4 h-10 rounded-xl text-[14px] font-bold shrink-0 border-2 transition-all cursor-pointer whitespace-nowrap " +
                (on
                  ? "bg-brand text-white border-brand shadow-[0_3px_0_var(--color-brand-dark)]"
                  : "bg-white text-ink border-line hover:bg-soft shadow-[0_3px_0_#dce3ee]")}
            >
              {pw.name}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
        {/* Interactive Graph-Paper Atlas Zones */}
        <div
          ref={box}
          className="relative rounded-[28px] border-2 border-line bg-white bg-graph-paper p-4 sm:p-6 overflow-hidden"
          style={{ boxShadow: "0 6px 0 rgba(203, 213, 225, 0.45), 0 18px 36px -22px rgba(18, 32, 59, 0.2)" }}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
            {edges.map((e) => {
              const hot = focus.has(e.to) && focus.has(e.from);
              const dim = pathSet && !(pathSet.has(e.to) && pathSet.has(e.from));
              return (
                <g key={e.from + e.to}>
                  {hot && (
                    <path d={e.d} fill="none" stroke={sColor} strokeWidth={7} strokeLinecap="round" opacity={0.2} />
                  )}
                  <path
                    d={e.d}
                    fill="none"
                    stroke={hot ? sColor : "#cbd5e1"}
                    strokeWidth={hot ? 3 : 1.75}
                    strokeLinecap="round"
                    opacity={dim ? 0.16 : hot ? 1 : 0.72}
                  />
                </g>
              );
            })}
          </svg>

          <div className="relative space-y-4">
            {LEVELS.map((L) => {
              const c = LEVEL_COLORS[(L.n - 1) % LEVEL_COLORS.length];
              const soft = LEVEL_SOFTS[(L.n - 1) % LEVEL_SOFTS.length];
              return (
                <div
                  key={L.n}
                  className="rounded-2xl border-2 p-4 sm:p-5 relative"
                  style={{
                    background: `color-mix(in srgb, ${soft} 78%, rgba(255,255,255,0.65))`,
                    borderColor: `color-mix(in srgb, ${c} 22%, #dce3ee)`,
                  }}
                >
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <span
                      className="size-7 rounded-lg text-white font-display font-extrabold text-[13px] grid place-items-center shrink-0"
                      style={{
                        background: c,
                        boxShadow: `0 2px 0 color-mix(in srgb, ${c} 70%, black)`,
                      }}
                      aria-hidden
                    >
                      {L.n}
                    </span>
                    <p className="text-[13px] font-extrabold" style={{ color: c }}>
                      Tingkat {L.n} · <span className="text-ink/80">{L.name}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {SUBJECTS.filter((x) => x.level === L.n).map((x) => {
                      const st = status(x);
                      const isSel = sel === x.id;
                      const isAncestor = !isSel && focus.has(x.id);
                      const dim = pathSet && !pathSet.has(x.id);
                      return (
                        <button
                          type="button"
                          key={x.id}
                          ref={(el) => { nodes.current[x.id] = el; }}
                          onClick={() => setSel(x.id)}
                          aria-pressed={isSel}
                          className={"relative z-10 rounded-2xl border-2 px-3.5 py-2 text-[14px] font-bold transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 " +
                            (dim ? "opacity-45 hover:opacity-100 " : "")}
                          style={isSel ? {
                            background: `linear-gradient(145deg, ${c}, color-mix(in srgb, ${c} 76%, black))`,
                            borderColor: c,
                            color: "#fff",
                            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.32), 0 4px 0 color-mix(in srgb, ${c} 64%, black), 0 0 0 4px ${soft}`,
                          } : st === "done" ? {
                            background: "linear-gradient(145deg, #ecfdf5, #d1fae5)",
                            borderColor: "var(--color-ok)",
                            color: "var(--color-ok-dark)",
                            boxShadow: "0 3px 0 #86efac",
                          } : isAncestor ? {
                            background: "#ffffff",
                            borderColor: sColor,
                            color: "var(--color-ink)",
                            boxShadow: `0 3px 0 color-mix(in srgb, ${sColor} 35%, white)`,
                          } : {
                            background: "#ffffff",
                            borderColor: `color-mix(in srgb, ${c} 32%, #dce3ee)`,
                            color: "var(--color-ink)",
                            boxShadow: `0 3px 0 color-mix(in srgb, ${c} 18%, #dce3ee)`,
                          }}
                        >
                          {st === "done" && !isSel && <Icon name="check" className="size-3.5 inline -mt-0.5 mr-1 text-ok" />}
                          {x.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rich Inspector Card */}
        <aside
          className="rounded-[28px] border-2 bg-white overflow-hidden lg:sticky lg:top-8"
          style={{
            borderColor: `color-mix(in srgb, ${sColor} 35%, #dce3ee)`,
            boxShadow: `0 6px 0 color-mix(in srgb, ${sColor} 22%, #dce3ee), 0 18px 34px -22px rgba(18,32,59,0.22)`,
          }}
          aria-live="polite"
        >
          <div
            className="p-6 text-white relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${sColor} 0%, color-mix(in srgb, ${sColor} 72%, #0f172a) 100%)`,
            }}
          >
            <svg className="absolute -right-4 -bottom-6 size-28 opacity-15 pointer-events-none" viewBox="0 0 100 100" fill="none" aria-hidden>
              <circle cx="50" cy="50" r="38" stroke="white" strokeWidth="8" />
              <circle cx="50" cy="50" r="14" fill="white" />
            </svg>
            <p className="text-[12px] font-extrabold text-white/90 relative z-10">
              Tingkat {s.level} · {LEVELS[s.level - 1].name}
            </p>
            <h2 className="text-[28px] font-bold mt-1 text-white leading-tight relative z-10">{s.name}</h2>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <p className="text-[12px] font-extrabold text-muted mb-1.5">Topik utama</p>
              <p className="text-[14px] text-ink/85 leading-relaxed">{s.topics.join(" · ")}</p>
            </div>

            {s.prereqs.length > 0 && (
              <div>
                <p className="text-[12px] font-extrabold text-ink mb-2">Berdasarkan</p>
                <div className="flex flex-wrap gap-2">
                  {s.prereqs.map((pr) => (
                    <button
                      type="button"
                      key={pr}
                      onClick={() => setSel(pr)}
                      className="text-[13px] font-bold px-3 py-1.5 rounded-xl bg-soft text-brand hover:bg-brand-soft transition-colors cursor-pointer"
                    >
                      ← {byId[pr].name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {unlocks(s.id).length > 0 && (
              <div>
                <p className="text-[12px] font-extrabold text-ink mb-2">Membuka</p>
                <div className="flex flex-wrap gap-2">
                  {unlocks(s.id).map((u) => (
                    <button
                      type="button"
                      key={u.id}
                      onClick={() => setSel(u.id)}
                      className="text-[13px] font-bold px-3 py-1.5 rounded-xl bg-ok-soft text-ok-dark hover:bg-[#d1fae5] transition-colors cursor-pointer"
                    >
                      {u.name} →
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mod ? (
              <div className="pt-1 space-y-3">
                <div className="rounded-2xl p-3.5 border border-line" style={{ background: sSoft }}>
                  <div className="flex justify-between text-[12px] font-extrabold mb-1.5 tabular-nums">
                    <span className="text-ink/70">Pelajaran selesai</span>
                    <span style={{ color: sColor }}>{ready ? done : 0} / {mod.lessons.length}</span>
                  </div>
                  <div className="h-3 rounded-full bg-white overflow-hidden p-0.5 border border-black/5">
                    <div
                      className="h-full rounded-full transition-[width] duration-700"
                      style={{
                        width: `${Math.max((done / mod.lessons.length) * 100, done > 0 ? 8 : 0)}%`,
                        background: sColor,
                      }}
                    />
                  </div>
                </div>
                <Link href={`/learn/#${mod.id}`} className="btn-ok w-full">
                  {done ? "Lanjutkan unit →" : "Buka di jalur belajar →"}
                </Link>
                {s.notes && (
                  <Link href={s.notes} className="btn-ghost w-full h-11 text-[14px]">
                    Baca catatan unit
                  </Link>
                )}
              </div>
            ) : (
              <div className="pt-1 space-y-2.5">
                {s.notes && (
                  <Link href={s.notes} className="btn-primary w-full">
                    Buka materi &amp; catatan →
                  </Link>
                )}
                <Link
                  href={(() => { const m = s.notes?.match(/\/notes\/(\d+)-/); return m ? `/learn/#phase-${+m[1]}` : "/learn/"; })()}
                  className="btn-ghost w-full h-11 text-[14px]"
                >
                  Lihat di jalur belajar
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
