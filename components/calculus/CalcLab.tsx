"use client";
import { useState, type ReactNode } from "react";
import type { CalcLabConfig, LabMeta } from "@/lib/course/types";
import { RichInline } from "@/components/Rich";

export type LabMode = "explore" | "guided" | "challenge";

export function CalcLabFrame({
  meta,
  accent = "#4F46E5",
  accentSoft = "#EEF2FF",
  badge,
  children,
}: {
  meta: LabMeta;
  accent?: string;
  accentSoft?: string;
  badge: string;
  children: (mode: LabMode) => ReactNode;
}) {
  const hasGuided = !!meta.guidedPrompt;
  const hasChallenge = !!meta.challenge;
  const [mode, setMode] = useState<LabMode>("explore");
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const ch = meta.challenge;
  const isRight = ch && picked !== null ? !!ch.options[picked]?.correct : false;

  return (
    <div className="space-y-4">
      {/* Header & Pengalih Mode */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
            {badge}
          </p>
          {meta.title && (
            <p className="font-display font-bold text-[17px] text-ink leading-tight mt-0.5">
              <RichInline text={meta.title} />
            </p>
          )}
        </div>
        {(hasGuided || hasChallenge) && (
          <div className="inline-flex rounded-xl border-2 border-line bg-white p-1 gap-1 self-start shrink-0" role="tablist" aria-label="Mode lab">
            {(["explore", ...(hasGuided ? ["guided"] : []), ...(hasChallenge ? ["challenge"] : [])] as LabMode[]).map((m) => {
              const on = mode === m;
              const label = m === "explore" ? "Eksplorasi" : m === "guided" ? "Terpandu" : "Tantangan";
              return (
                <button
                  type="button"
                  role="tab"
                  key={m}
                  aria-selected={on}
                  onClick={() => setMode(m)}
                  className="px-3 h-7 rounded-lg text-[12px] font-extrabold transition-all cursor-pointer whitespace-nowrap"
                  style={on ? { background: accent, color: "#fff" } : { color: "var(--color-muted)" }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Kartu Panduan / Tantangan */}
      {mode === "guided" && meta.guidedPrompt && (
        <div
          className="rounded-2xl border-2 px-4 py-3 text-[13.5px] leading-relaxed text-ink/90"
          style={{ background: accentSoft, borderColor: `color-mix(in srgb, ${accent} 32%, white)` }}
        >
          <span className="font-extrabold mr-1.5" style={{ color: accent }}>Tujuan Terpandu:</span>
          <RichInline text={meta.guidedPrompt} />
        </div>
      )}

      {mode === "challenge" && ch && (
        <div className="rounded-2xl border-2 border-amber/40 bg-amber-soft p-4 space-y-3">
          <div className="text-[14px] font-bold text-ink leading-snug">
            <span className="text-amber-dark font-extrabold mr-1.5">Prediksi dulu:</span>
            <RichInline text={ch.question} />
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            {ch.options.map((opt, idx) => {
              const on = picked === idx;
              const tone = checked
                ? opt.correct
                  ? "border-ok bg-ok-soft text-ok-dark"
                  : on
                    ? "border-bad bg-bad-soft text-bad-dark"
                    : "border-line bg-white/70 text-muted opacity-65"
                : on
                  ? "border-ink bg-white text-ink shadow-[0_2px_0_rgba(18,32,59,0.2)]"
                  : "border-line bg-white hover:border-amber text-ink";
              return (
                <button
                  type="button"
                  key={idx}
                  disabled={checked}
                  onClick={() => setPicked(idx)}
                  className={"text-left rounded-xl border-2 px-3 py-2 text-[13px] font-bold transition-all cursor-pointer " + tone}
                >
                  <RichInline text={opt.text} />
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!checked ? (
              <button
                type="button"
                disabled={picked === null}
                onClick={() => setChecked(true)}
                className="px-4 h-9 rounded-xl bg-amber text-white text-[13px] font-extrabold shadow-[0_3px_0_var(--color-amber-dark)] disabled:opacity-40 cursor-pointer"
              >
                Periksa prediksi
              </button>
            ) : (
              <div className="text-[13px] leading-snug flex-1">
                <p className={"font-extrabold " + (isRight ? "text-ok-dark" : "text-bad-dark")}>
                  {isRight ? "Prediksimu tepat! Buktikan di lab di bawah." : "Belum tepat — coba uji langsung di lab di bawah."}
                </p>
                <p className="text-ink/80 mt-0.5">
                  <RichInline text={isRight ? ch.explain : (picked !== null ? ch.options[picked].why : ch.explain)} />
                </p>
              </div>
            )}
            {checked && (
              <button
                type="button"
                onClick={() => { setChecked(false); setPicked(null); }}
                className="text-[12px] font-bold text-muted hover:text-ink underline cursor-pointer"
              >
                Coba lagi
              </button>
            )}
          </div>
        </div>
      )}

      {/* Panggung Interaktif */}
      {children(mode)}

      {/* Ringkasan tujuan singkat */}
      {meta.objective && mode === "explore" && (
        <p className="text-[12.5px] text-muted text-center">
          <RichInline text={meta.objective} />
        </p>
      )}
    </div>
  );
}

/** Format angka yang rapi dan stabil untuk pembacaan kalkulus. */
export const cf = (x: number, d = 3): string => {
  if (!Number.isFinite(x)) return "tak terdef.";
  if (Math.abs(x) < 1e-9) return "0";
  const r = Number(x.toFixed(d));
  return String(r).replace("-", "−");
};

/** Pembangun path SVG aman yang memutus garis pada diskontinuitas atau lonjakan vertikal. */
export function plotPath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  X: (x: number) => number,
  Y: (y: number) => number,
  yMin: number,
  yMax: number,
  samples = 360,
): string[] {
  const pieces: string[][] = [[]];
  let prev: number | null = null;
  const jumpTol = (yMax - yMin) * 0.9;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const y = fn(x);
    if (!Number.isFinite(y) || y < yMin * 2.5 || y > yMax * 2.5 || (prev !== null && Math.abs(y - prev) > jumpTol)) {
      if (pieces[pieces.length - 1].length > 1) pieces.push([]);
      else pieces[pieces.length - 1] = [];
      prev = Number.isFinite(y) ? y : null;
      continue;
    }
    pieces[pieces.length - 1].push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
    prev = y;
  }
  return pieces.filter((p) => p.length > 1).map((p) => `M${p.join(" L")}`);
}

export function LabSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  accent = "#4F46E5",
  unit = "",
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  accent?: string;
  unit?: string;
  display?: string;
}) {
  return (
    <label className="flex flex-col gap-1 text-[12.5px]">
      <span className="flex items-center justify-between gap-2">
        <span className="font-bold text-ink/80">{label}</span>
        <span className="font-extrabold tabular-nums" style={{ color: accent }}>
          {display ?? `${cf(value, step < 0.01 ? 3 : step < 0.1 ? 2 : 1)}${unit}`}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="w-full cursor-pointer"
        style={{ accentColor: accent }}
      />
    </label>
  );
}

export function StatTile({ label, value, color = "#12203b", sub }: { label: string; value: string; color?: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-white border border-line px-3 py-2 text-center">
      <p className="text-[10.5px] font-bold text-muted uppercase tracking-wide">{label}</p>
      <p className="font-display font-extrabold text-[15px] tabular-nums mt-0.5 leading-tight" style={{ color }}>
        {value}
      </p>
      {sub && <p className="text-[10.5px] text-muted mt-0.5">{sub}</p>}
    </div>
  );
}

export type { CalcLabConfig };
