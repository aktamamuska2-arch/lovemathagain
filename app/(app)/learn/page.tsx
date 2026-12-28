"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PHASES, lessonPageHref, moduleHref, playHref, type Unit } from "@/content/course";
import { currentLesson } from "@/lib/course/status";
import { useHydrated, useProgress, type Progress } from "@/lib/progress";
import Icon from "@/components/Icon";

const W = 400, STEP = 112, TOP = 82;
const SWAY = [-54, 54];
const TOTAL = PHASES.reduce((a, p) => a + p.units.reduce((b, u) => b + u.total, 0), 0);
const BUILT = PHASES.reduce((a, p) => a + p.units.reduce((b, u) => b + u.lessons.length, 0), 0);

export default function LearnPage() {
  const p = useProgress();
  const ready = useHydrated();
  const cur = ready ? currentLesson(p) : null;
  const curPhase = cur ? PHASES.find((ph) => ph.units.some((u) => u.lessons.some((l) => l.id === cur.lesson.id)))?.n ?? 1 : 1;
  const [sel, setSel] = useState<number | null>(null);
  const [targetUnit, setTargetUnit] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      const h = location.hash.replace(/^#/, "");
      if (!h) return;
      const pm = h.match(/^phase-(\d+)$/);
      if (pm) {
        setSel(Math.min(PHASES.length, Math.max(1, +pm[1])));
        setTargetUnit(null);
        return;
      }
      const owner = PHASES.find((ph) => ph.units.some((u) => u.id === h));
      if (owner) {
        setSel(owner.n);
        setTargetUnit(h);
      }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const phase = PHASES[(sel ?? curPhase) - 1];

  useEffect(() => {
    if (!targetUnit) return;
    const id = requestAnimationFrame(() => {
      document.getElementById(targetUnit)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTargetUnit(null);
    });
    return () => cancelAnimationFrame(id);
  }, [targetUnit, phase.n]);

  const pick = (n: number) => {
    setSel(n);
    setTargetUnit(null);
    try { history.replaceState(null, "", `#phase-${n}`); } catch { /* ignore in restricted iframe */ }
  };

  const phaseTotal = phase.units.reduce((a, u) => a + u.total, 0);
  const phaseBuilt = phase.units.reduce((a, u) => a + u.lessons.length, 0);
  const phaseDone = ready ? phase.units.reduce((a, u) => a + u.lessons.filter((l) => p.lessons[l.id]?.done).length, 0) : 0;
  const phasePct = Math.round((phaseDone / Math.max(1, phaseTotal)) * 100);

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-6 lg:py-9 animate-[rise_.45s_ease-out]">
      {/* Illustrated Journey Hero Banner */}
      <div
        className="relative rounded-[28px] overflow-hidden border-2 border-[#7dd3fc]/60 min-h-[190px] sm:min-h-[210px] flex items-end sm:items-center"
        style={{
          background: "#0ea5e9",
          boxShadow: "0 7px 0 #bae6fd, 0 20px 40px -22px rgba(2,132,199,0.5)",
        }}
      >
        <img
          src="/images/learn-journey.jpg"
          alt="Ilustrasi jalur petualangan matematika melewati bukit warna-warni"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(100deg, rgba(12,34,68,0.88) 0%, rgba(12,34,68,0.72) 48%, rgba(12,34,68,0.18) 100%)",
          }}
        />
        <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 w-full">
          <div className="max-w-lg text-white">
            <p className="text-[12px] font-extrabold text-[#fde68a] tracking-wide">
              {PHASES.length} tahap · Bebas pilih urutan sesukamu
            </p>
            <h1 className="text-[32px] sm:text-[42px] leading-[1.06] text-white mt-1">Jalur belajar</h1>
            <p className="text-white/90 mt-2 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              {TOTAL} pelajaran dari berhitung hingga matematika kuliah — {BUILT} pelajaran interaktif siap dimainkan kapan saja.
            </p>
          </div>
          <Link href="/explore/" className="btn-ghost h-11 px-5 text-[14px] self-start sm:self-center bg-white/95">
            <Icon name="explore" className="size-4 text-sky" />
            Peta matematika
          </Link>
        </div>
      </div>

      {/* Phase selector: all 10 stages visible & clickable in any order */}
      <div
        className="mt-7 -mx-5 px-5 sm:mx-0 sm:px-0 flex gap-2.5 overflow-x-auto pb-3 sm:flex-wrap sm:overflow-visible snap-x"
        role="tablist"
        aria-label="Tahap"
      >
        {PHASES.map((ph) => {
          const built = ph.units.reduce((a, u) => a + u.lessons.length, 0);
          const total = ph.units.reduce((a, u) => a + u.total, 0);
          const done = ready ? ph.units.reduce((a, u) => a + u.lessons.filter((l) => p.lessons[l.id]?.done).length, 0) : 0;
          const on = ph.n === phase.n;
          return (
            <button
              type="button"
              key={ph.n}
              id={`tab-${ph.n}`}
              role="tab"
              aria-selected={on}
              onClick={() => pick(ph.n)}
              className="snap-start shrink-0 w-[144px] sm:w-[calc(20%-8px)] rounded-2xl p-3 text-left transition-all border-2 cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 relative overflow-hidden"
              style={on ? {
                background: `linear-gradient(145deg, ${ph.colour}, color-mix(in srgb, ${ph.colour} 78%, black))`,
                borderColor: ph.colour,
                color: "#fff",
                boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.32), 0 5px 0 color-mix(in srgb, ${ph.colour} 66%, black)`,
              } : {
                background: `linear-gradient(155deg, ${ph.soft} 0%, #ffffff 78%)`,
                borderColor: `color-mix(in srgb, ${ph.colour} 28%, #dce3ee)`,
                color: "var(--color-ink)",
                boxShadow: `0 3px 0 color-mix(in srgb, ${ph.colour} 18%, #dce3ee)`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold" style={{ color: on ? "rgba(255,255,255,0.9)" : ph.colour }}>
                  Tahap {ph.n}
                </span>
                <span
                  className="text-[12px] font-display font-extrabold px-1.5 py-0.5 rounded-lg leading-none"
                  style={{
                    background: on ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.9)",
                    color: on ? "#fff" : ph.colour,
                  }}
                  aria-hidden
                >
                  {ph.glyph}
                </span>
              </div>
              <span className="block font-display text-[13.5px] font-bold leading-tight mt-1.5 truncate">{ph.short}</span>
              <span className="block text-[11px] font-semibold mt-1 tabular-nums" style={{ color: on ? "rgba(255,255,255,0.9)" : "var(--color-muted)" }}>
                {built ? `${done}/${built} interaktif` : `${total} materi`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Vibrant Duolingo-inspired Phase Banner with Mathematical Backdrop */}
      <section className="mt-5" aria-labelledby="phase-h">
        <div
          className="rounded-[28px] p-6 sm:p-8 text-white relative overflow-hidden"
          style={{
            background: `linear-gradient(125deg, ${phase.colour} 0%, color-mix(in srgb, ${phase.colour} 74%, #0f172a) 100%)`,
            boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.25), 0 7px 0 color-mix(in srgb, ${phase.colour} 64%, #0f172a), 0 18px 34px -20px color-mix(in srgb, ${phase.colour} 80%, transparent)`,
          }}
        >
          {/* Decorative geometric arcs & grid motif */}
          <svg className="absolute right-0 top-0 h-full w-2/3 pointer-events-none opacity-15" viewBox="0 0 400 200" fill="none" aria-hidden>
            <circle cx="340" cy="40" r="110" stroke="white" strokeWidth="2" />
            <circle cx="340" cy="40" r="72" stroke="white" strokeWidth="1.5" strokeDasharray="6 6" />
            <path d="M120 190 Q 240 20 390 150" stroke="white" strokeWidth="2.5" />
            <path d="M0 100 H400 M240 0 V200" stroke="white" strokeWidth="1" opacity="0.5" />
          </svg>

          <div className="flex items-center justify-between gap-6 relative z-10">
            <div className="min-w-0">
              <p className="text-[13px] font-extrabold text-white/90">Tahap {phase.n} dari {PHASES.length}</p>
              <h2 id="phase-h" className="text-[28px] sm:text-[36px] text-white mt-1 leading-tight">{phase.name}</h2>
              <p className="text-[14px] text-white/90 mt-2 tabular-nums">
                {phase.units.length} unit · {phaseTotal} materi · {phaseBuilt ? `${phaseDone} dari ${phaseBuilt} interaktif selesai` : "semua terbuka lewat catatan & panduan belajar"}
              </p>
              <div className="mt-4 flex items-center gap-3 max-w-sm">
                <div className="flex-1 h-3.5 rounded-full bg-black/22 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-white transition-[width] duration-700"
                    style={{ width: `${Math.max(phaseDone > 0 ? 6 : 0, phasePct)}%` }}
                  />
                </div>
                <span className="text-[12px] font-extrabold tabular-nums text-white/95">{phasePct}%</span>
              </div>
            </div>
            <div
              className="hidden sm:grid size-24 rounded-[26px] bg-white/18 border-2 border-white/35 backdrop-blur-xs place-items-center font-display font-extrabold text-[34px] text-white shrink-0 shadow-[0_6px_0_rgba(0,0,0,0.16)]"
              aria-hidden
            >
              {phase.glyph}
            </div>
          </div>
        </div>

        {/* Unit Stepping-Stone Adventure Paths */}
        <div className="mt-9 space-y-10">
          {phase.units.map((u, ui) => (
            <UnitPath key={u.id} u={u} n={ui + 1} p={p} ready={ready} curId={cur?.lesson.id} />
          ))}
        </div>

        {/* Prev / Next Phase Portal Cards */}
        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {phase.n > 1 ? (
            <button
              type="button"
              onClick={() => { pick(phase.n - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="w-full rounded-[24px] border-2 p-5 text-left flex items-center gap-4 card-lift cursor-pointer bg-white"
              style={{
                borderColor: `color-mix(in srgb, ${PHASES[phase.n - 2].colour} 30%, #dce3ee)`,
                boxShadow: `0 5px 0 color-mix(in srgb, ${PHASES[phase.n - 2].colour} 20%, #dce3ee)`,
              }}
            >
              <span
                className="size-12 rounded-2xl text-white grid place-items-center shrink-0"
                style={{
                  background: `linear-gradient(145deg, ${PHASES[phase.n - 2].colour}, color-mix(in srgb, ${PHASES[phase.n - 2].colour} 76%, black))`,
                  boxShadow: `0 3px 0 color-mix(in srgb, ${PHASES[phase.n - 2].colour} 66%, black)`,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
              </span>
              <div className="min-w-0">
                <span className="text-[12px] font-extrabold block" style={{ color: PHASES[phase.n - 2].colour }}>Sebelumnya · Tahap {phase.n - 1}</span>
                <span className="font-display text-[19px] font-bold text-ink truncate block">{PHASES[phase.n - 2].name}</span>
              </div>
            </button>
          ) : <div />}

          {phase.n < PHASES.length && (
            <button
              type="button"
              onClick={() => { pick(phase.n + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="w-full rounded-[24px] border-2 p-5 text-left flex items-center justify-between gap-4 card-lift cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${PHASES[phase.n].soft} 0%, #ffffff 100%)`,
                borderColor: `color-mix(in srgb, ${PHASES[phase.n].colour} 38%, white)`,
                boxShadow: `0 5px 0 color-mix(in srgb, ${PHASES[phase.n].colour} 26%, white)`,
              }}
            >
              <div className="min-w-0">
                <span className="text-[12px] font-extrabold block" style={{ color: PHASES[phase.n].colour }}>Berikutnya · Tahap {phase.n + 1}</span>
                <span className="font-display text-[19px] font-bold text-ink truncate block">{PHASES[phase.n].name}</span>
              </div>
              <span
                className="size-12 rounded-2xl text-white grid place-items-center shrink-0"
                style={{
                  background: `linear-gradient(145deg, ${PHASES[phase.n].colour}, color-mix(in srgb, ${PHASES[phase.n].colour} 76%, black))`,
                  boxShadow: `0 3px 0 color-mix(in srgb, ${PHASES[phase.n].colour} 66%, black)`,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
              </span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function UnitPath({ u, n, p, ready, curId }: { u: Unit; n: number; p: Progress; ready: boolean; curId?: string }) {
  const d = ready ? u.lessons.filter((l) => p.lessons[l.id]?.done).length : 0;
  const items = u.stops;
  const pts = items.map((_, i) => ({ x: W / 2 + SWAY[i % SWAY.length], y: TOP + i * STEP }));
  const curve = (k: number) => pts.slice(0, k).map((pt, i) => {
    if (i === 0) return `M${pt.x} ${pt.y}`;
    const a = pts[i - 1], my = (a.y + pt.y) / 2;
    return `C ${a.x} ${my}, ${pt.x} ${my}, ${pt.x} ${pt.y}`;
  }).join(" ");
  const lastDone = Math.max(0, ...items.map((s, i) => (ready && s.kind === "lesson" && p.lessons[s.lesson.id]?.done ? i + 1 : 0)));
  const H = TOP + (items.length - 1) * STEP + 82;

  return (
    <section
      id={u.id}
      className="scroll-mt-20 rounded-[28px] border-2 overflow-hidden bg-white"
      style={{
        borderColor: `color-mix(in srgb, ${u.colour} 28%, #dce3ee)`,
        boxShadow: `0 6px 0 color-mix(in srgb, ${u.colour} 18%, #dce3ee), 0 18px 34px -22px rgba(18,32,59,0.2)`,
      }}
      aria-labelledby={`${u.id}-h`}
    >
      {/* Tinted Unit Header Band */}
      <div
        className="px-6 sm:px-8 pt-6 pb-5 border-b-2"
        style={{
          background: `linear-gradient(125deg, ${u.soft} 0%, #ffffff 85%)`,
          borderColor: `color-mix(in srgb, ${u.colour} 16%, #e2e8f0)`,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span
              className="size-11 rounded-2xl text-white font-display font-extrabold text-[17px] grid place-items-center shrink-0 mt-0.5"
              style={{
                background: `linear-gradient(145deg, ${u.colour}, color-mix(in srgb, ${u.colour} 76%, black))`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.32), 0 3px 0 color-mix(in srgb, ${u.colour} 66%, black)`,
              }}
              aria-hidden
            >
              {n}
            </span>
            <div>
              <p className="text-[12px] font-extrabold" style={{ color: u.colour }}>Unit {n}</p>
              <h3 id={`${u.id}-h`} className="text-[22px] sm:text-[25px] font-bold text-ink leading-tight mt-0.5">
                <Link href={u.lessons.length ? moduleHref(u) : u.notesHref} className="hover:underline underline-offset-4">
                  {u.title}
                </Link>
              </h3>
            </div>
          </div>
          <Link
            href={u.lessons.length ? moduleHref(u) : u.notesHref}
            className="text-[13px] font-extrabold tabular-nums shrink-0 pt-2 hover:underline underline-offset-4 whitespace-nowrap"
            style={{ color: u.colour }}
          >
            {u.lessons.length ? `${d} / ${u.lessons.length} selesai` : "Buka unit →"}
          </Link>
        </div>
        <div className="h-3 rounded-full mt-4 overflow-hidden bg-white border border-black/5 p-0.5">
          <div
            className="h-full rounded-full transition-[width] duration-700"
            style={{
              width: `${Math.max((d / Math.max(1, u.total)) * 100, d > 0 ? 6 : 0)}%`,
              background: `linear-gradient(90deg, ${u.colour}, color-mix(in srgb, ${u.colour} 70%, white))`,
            }}
          />
        </div>
      </div>

      {/* Illustrated Stepping-Stone Game Board */}
      <div
        className="relative px-4 py-6 bg-dot-soft overflow-hidden"
        style={{
          backgroundColor: `color-mix(in srgb, ${u.soft} 34%, #ffffff)`,
        }}
      >
        {/* Subtle decorative math motifs in side margins */}
        <svg className="hidden sm:block absolute left-6 top-10 w-24 h-24 opacity-[0.14] pointer-events-none" viewBox="0 0 100 100" fill="none" aria-hidden>
          <polygon points="50,10 90,85 10,85" stroke={u.colour} strokeWidth="5" strokeLinejoin="round" />
          <circle cx="50" cy="60" r="10" fill={u.colour} />
        </svg>
        <svg className="hidden sm:block absolute right-6 bottom-10 w-24 h-24 opacity-[0.14] pointer-events-none" viewBox="0 0 100 100" fill="none" aria-hidden>
          <circle cx="50" cy="50" r="36" stroke={u.colour} strokeWidth="5" strokeDasharray="10 8" />
          <path d="M25 50 H75 M50 25 V75" stroke={u.colour} strokeWidth="4" strokeLinecap="round" />
        </svg>

        <div className="relative mx-auto" style={{ width: W, maxWidth: "100%", height: H }}>
          <svg className="absolute inset-0 pointer-events-none" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
            {/* Outer soft trail base */}
            <path d={curve(items.length)} fill="none" stroke="#dbe3ef" strokeWidth={14} strokeLinecap="round" />
            {/* Inner dashed adventure road line */}
            <path d={curve(items.length)} fill="none" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" strokeDasharray="7 9" />
            {/* Completed glowing path */}
            {lastDone > 1 && (
              <path d={curve(lastDone)} fill="none" stroke={u.colour} strokeWidth={10} strokeLinecap="round" opacity={0.9} />
            )}
          </svg>
          <ol>
            {items.map((it, i) => {
              const pt = pts[i];
              const right = pt.x <= W / 2;
              const side = (size: number) => (right ? { left: size + 18 } : { right: size + 18 });
              if (it.kind === "soon") return (
                <li key={"s" + i} className="absolute" style={{ left: pt.x - 30, top: pt.y - 30 }}>
                  <Link
                    href={it.notes}
                    aria-label={`Buka materi ${it.title}`}
                    className="size-[60px] rounded-2xl border-2 grid place-items-center transition-transform hover:scale-108 hover:-rotate-3 active:translate-y-1 bg-white"
                    style={{
                      borderColor: `color-mix(in srgb, ${u.colour} 38%, #dce3ee)`,
                      color: u.colour,
                      boxShadow: `0 5px 0 color-mix(in srgb, ${u.colour} 22%, #dce3ee)`,
                    }}
                  >
                    <Icon name="book" className="size-[22px]" />
                  </Link>
                  <span className={"absolute top-1/2 -translate-y-1/2 w-[156px] text-[13px] " + (right ? "text-left" : "text-right")} style={side(60)}>
                    <Link href={it.notes} className="font-bold text-ink/90 hover:text-brand hover:underline underline-offset-4 block leading-snug">
                      {it.title}
                    </Link>
                    <Link href={it.notes} className="inline-block text-[12px] font-extrabold mt-0.5 hover:underline" style={{ color: u.colour }}>
                      {it.written ? "Baca catatan →" : "Panduan belajar →"}
                    </Link>
                  </span>
                </li>
              );
              const l = it.lesson;
              const done = ready && !!p.lessons[l.id]?.done;
              const isCur = curId === l.id;
              const size = isCur ? 76 : 62;
              return (
                <li key={l.id} className="absolute" style={{ left: pt.x - size / 2, top: pt.y - size / 2 }}>
                  {isCur && (
                    <>
                      <span
                        className="absolute -inset-2.5 rounded-full animate-[halo_2.4s_ease-in-out_infinite] pointer-events-none"
                        style={{ background: u.colour, opacity: 0.25 }}
                        aria-hidden
                      />
                      <span
                        className="absolute left-1/2 -translate-x-1/2 -top-12 h-8 px-4 rounded-xl bg-ink text-white text-[12px] font-extrabold grid place-items-center whitespace-nowrap animate-[float_2.4s_ease-in-out_infinite] shadow-[0_4px_0_rgba(0,0,0,0.22)]"
                      >
                        {p.resume?.lesson === l.id ? "Lanjut" : "Mulai"}
                      </span>
                    </>
                  )}
                  <Link
                    href={playHref(l)}
                    aria-label={`${done ? "Ulangi" : "Mulai"} ${l.title}`}
                    className="relative rounded-full grid place-items-center transition-transform hover:scale-108 active:translate-y-1"
                    style={{
                      width: size,
                      height: size,
                      background: done
                        ? "linear-gradient(145deg, #22c55e, #16a34a)"
                        : isCur
                          ? `linear-gradient(145deg, ${u.colour}, color-mix(in srgb, ${u.colour} 76%, black))`
                          : "#ffffff",
                      color: done || isCur ? "#ffffff" : u.colour,
                      border: done || isCur ? "3px solid #ffffff" : `2.5px solid color-mix(in srgb, ${u.colour} 40%, #dce3ee)`,
                      boxShadow: done
                        ? "0 6px 0 var(--color-ok-dark), 0 10px 20px -10px rgba(22,163,74,0.6)"
                        : isCur
                          ? `0 7px 0 color-mix(in srgb, ${u.colour} 66%, black), 0 14px 26px -12px color-mix(in srgb, ${u.colour} 85%, transparent)`
                          : `0 5px 0 color-mix(in srgb, ${u.colour} 22%, #dce3ee)`,
                    }}
                  >
                    {done ? (
                      <Icon name="check" className="size-7 text-white" />
                    ) : isCur ? (
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                    ) : (
                      <span className="font-display text-[18px] font-extrabold tabular-nums">{i + 1}</span>
                    )}
                  </Link>
                  <span className={"absolute top-1/2 -translate-y-1/2 w-[156px] " + (right ? "text-left" : "text-right")} style={side(size)}>
                    <Link
                      href={lessonPageHref(u, l)}
                      className={"block text-[14px] leading-snug hover:underline underline-offset-4 " + (isCur ? "font-extrabold text-ink" : "font-bold text-ink/90")}
                    >
                      {l.title}
                    </Link>
                    {done && (
                      <span className="block text-[12px] font-extrabold text-ok-dark mt-0.5 tabular-nums">
                        ★ Terbaik {p.lessons[l.id].best}%
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
