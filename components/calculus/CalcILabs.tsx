"use client";
import { useEffect, useState } from "react";
import type { CalcLabConfig } from "@/lib/course/types";
import { CalcLabFrame, LabSlider, StatTile, cf, plotPath } from "./CalcLab";

const ACCENT = "#4F46E5";
const SOFT = "#EEF2FF";

/* ============================================================
 * A. PENJELAJAH FUNGSI & LIMIT
 * ============================================================ */
export function LimitExplorerLab({ lab }: { lab: Extract<CalcLabConfig, { type: "limit-explorer" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [x, setX] = useState(preset === "infinity" ? 4 : preset === "squeeze" ? 0.6 : preset === "epsilon-delta" ? 1.5 : 1.2);
  const [eps, setEps] = useState(0.5);
  const [delta, setDelta] = useState(0.35);

  const meta = {
    hole: { label: "(x² − 1)/(x − 1) saat x → 1", a: 1, L: 2, xMin: -1, xMax: 3, yMin: -1, yMax: 4.5, f: (v: number) => (Math.abs(v - 1) < 1e-4 ? NaN : (v * v - 1) / (v - 1)) },
    jump: { label: "Loncatan sepotong di x = 1", a: 1, L: NaN, xMin: -1, xMax: 3, yMin: -0.5, yMax: 4.5, f: (v: number) => (v < 1 ? v + 0.5 : v + 2) },
    infinite: { label: "1/(x − 1)² saat x → 1", a: 1, L: Infinity, xMin: -1, xMax: 3, yMin: -0.5, yMax: 9, f: (v: number) => (Math.abs(v - 1) < 0.02 ? NaN : 1 / ((v - 1) ** 2)) },
    squeeze: { label: "sin(x)/x saat x → 0", a: 0, L: 1, xMin: -4, xMax: 4, yMin: -0.5, yMax: 1.4, f: (v: number) => (Math.abs(v) < 1e-4 ? NaN : Math.sin(v) / v) },
    infinity: { label: "(2x² + 1)/(x² + 2) saat x → ∞", a: Infinity, L: 2, xMin: -2, xMax: 16, yMin: -0.2, yMax: 2.8, f: (v: number) => (2 * v * v + 1) / (v * v + 2) },
    "epsilon-delta": { label: "f(x) = 2x − 1, L = 3 di a = 2", a: 2, L: 3, xMin: 0, xMax: 4, yMin: -0.5, yMax: 6.5, f: (v: number) => 2 * v - 1 },
  }[preset];

  const W = 420, H = 240, pad = 34;
  const X = (v: number) => pad + ((v - meta.xMin) / (meta.xMax - meta.xMin)) * (W - 2 * pad);
  const Y = (v: number) => H - pad - ((v - meta.yMin) / (meta.yMax - meta.yMin)) * (H - 2 * pad);

  const paths = plotPath(meta.f, meta.xMin, meta.xMax, X, Y, meta.yMin, meta.yMax, 420);
  const leftVal = preset === "jump" ? 1.5 : preset === "hole" ? 2 : preset === "squeeze" ? 1 : preset === "infinite" ? Infinity : preset === "epsilon-delta" ? 3 : 2;
  const rightVal = preset === "jump" ? 3 : leftVal;
  const fx = meta.f(x);
  const epsSatisfied = preset === "epsilon-delta" ? delta <= eps / 2 + 1e-6 : false;

  const squeezeUpper = preset === "squeeze" ? plotPath(() => 1, meta.xMin, meta.xMax, X, Y, meta.yMin, meta.yMax, 60) : [];
  const squeezeLower = preset === "squeeze" ? plotPath((v) => Math.cos(v), meta.xMin, meta.xMax, X, Y, meta.yMin, meta.yMax, 180) : [];

  return (
    <CalcLabFrame meta={lab} accent={ACCENT} accentSoft={SOFT} badge="Lab A · Penjelajah Fungsi & Limit">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(["hole", "jump", "infinite", "squeeze", "infinity", "epsilon-delta"] as const).map((k) => (
              <button
                type="button"
                key={k}
                onClick={() => {
                  setPreset(k);
                  setX(k === "infinity" ? 4 : k === "squeeze" ? 0.6 : k === "epsilon-delta" ? 1.7 : 0.6);
                }}
                className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border transition-all cursor-pointer " +
                  (preset === k ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-muted border-line hover:text-ink")}
              >
                {k === "hole" ? "Lubang" : k === "jump" ? "Loncat" : k === "infinite" ? "Asimtot" : k === "squeeze" ? "Apit" : k === "infinity" ? "x → ∞" : "ε–δ"}
              </button>
            ))}
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line select-none" role="img" aria-label={`Grafik limit untuk ${meta.label}`}>
            <clipPath id="lim-clip"><rect x={pad} y={pad - 12} width={W - 2 * pad} height={H - 2 * pad + 12} /></clipPath>

            {preset === "epsilon-delta" && (
              <g clipPath="url(#lim-clip)">
                <rect x={pad} y={Y(meta.L + eps)} width={W - 2 * pad} height={Math.max(0, Y(meta.L - eps) - Y(meta.L + eps))} fill="#16a34a" opacity={0.14} />
                <rect x={X(meta.a - delta)} y={pad - 12} width={Math.max(0, X(meta.a + delta) - X(meta.a - delta))} height={H - 2 * pad + 12} fill="#4F46E5" opacity={0.14} />
                <line x1={pad} x2={W - pad} y1={Y(meta.L + eps)} y2={Y(meta.L + eps)} stroke="#16a34a" strokeDasharray="4 4" strokeWidth={1.2} />
                <line x1={pad} x2={W - pad} y1={Y(meta.L - eps)} y2={Y(meta.L - eps)} stroke="#16a34a" strokeDasharray="4 4" strokeWidth={1.2} />
              </g>
            )}

            {meta.yMin <= 0 && meta.yMax >= 0 && <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.4} />}
            {meta.xMin <= 0 && meta.xMax >= 0 && <line x1={X(0)} x2={X(0)} y1={pad - 8} y2={H - pad} stroke="#94a3b8" strokeWidth={1.4} />}

            {Number.isFinite(meta.L) && (
              <line x1={pad} x2={W - pad} y1={Y(meta.L)} y2={Y(meta.L)} stroke="#059669" strokeWidth={1.4} strokeDasharray="5 4" />
            )}
            {Number.isFinite(meta.a) && (
              <line x1={X(meta.a)} x2={X(meta.a)} y1={pad - 8} y2={H - pad} stroke="#f59e0b" strokeWidth={1.3} strokeDasharray="4 4" />
            )}

            {preset === "squeeze" && (
              <g clipPath="url(#lim-clip)">
                {squeezeUpper.map((d, i) => <path key={"su" + i} d={d} fill="none" stroke="#16a34a" strokeWidth={1.6} strokeDasharray="5 4" />)}
                {squeezeLower.map((d, i) => <path key={"sl" + i} d={d} fill="none" stroke="#f97316" strokeWidth={1.6} strokeDasharray="5 4" />)}
              </g>
            )}

            <g clipPath="url(#lim-clip)">
              {paths.map((d, i) => <path key={i} d={d} fill="none" stroke={ACCENT} strokeWidth={2.6} strokeLinecap="round" />)}
            </g>

            {preset === "hole" && <circle cx={X(1)} cy={Y(2)} r={5.5} fill="#fff" stroke={ACCENT} strokeWidth={2.4} />}
            {preset === "squeeze" && <circle cx={X(0)} cy={Y(1)} r={5.5} fill="#fff" stroke={ACCENT} strokeWidth={2.4} />}
            {preset === "jump" && (
              <>
                <circle cx={X(1)} cy={Y(1.5)} r={5} fill="#fff" stroke={ACCENT} strokeWidth={2.2} />
                <circle cx={X(1)} cy={Y(3)} r={5} fill={ACCENT} stroke="#fff" strokeWidth={1.5} />
              </>
            )}

            {Number.isFinite(fx) && fx >= meta.yMin && fx <= meta.yMax && (
              <g>
                <line x1={X(x)} x2={X(x)} y1={Y(0)} y2={Y(fx)} stroke="#e11d48" strokeDasharray="3 3" strokeWidth={1.2} />
                <circle cx={X(x)} cy={Y(fx)} r={6} fill="#e11d48" stroke="#fff" strokeWidth={2} />
              </g>
            )}

            <text x={pad + 6} y={20} className="fill-ink text-[11px] font-bold">{meta.label}</text>
            {Number.isFinite(meta.L) && (
              <text x={W - pad - 4} y={Y(meta.L) - 5} textAnchor="end" className="fill-emerald-700 text-[10.5px] font-extrabold">
                L = {meta.L}
              </text>
            )}
          </svg>

          <div className="grid sm:grid-cols-2 gap-3 bg-white border border-line rounded-2xl p-3.5">
            {preset === "epsilon-delta" ? (
              <>
                <LabSlider label="Toleransi ε (pita hijau)" value={eps} min={0.1} max={1.2} step={0.05} onChange={setEps} accent="#16a34a" />
                <LabSlider label="Radius input δ (pita nila)" value={delta} min={0.05} max={0.8} step={0.02} onChange={setDelta} accent={ACCENT} />
              </>
            ) : (
              <div className="sm:col-span-2">
                <LabSlider
                  label={preset === "infinity" ? "Geser x → +∞" : `Dekati x → ${meta.a}`}
                  value={Math.max(meta.xMin + 0.1, Math.min(meta.xMax - 0.1, x))}
                  min={meta.xMin + 0.1}
                  max={meta.xMax - 0.1}
                  step={preset === "infinity" ? 0.25 : 0.02}
                  onChange={setX}
                  accent="#e11d48"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <StatTile label="x" value={cf(x, 2)} color="#e11d48" />
            <StatTile label="f(x)" value={Number.isFinite(fx) ? cf(fx, 4) : "tak terdef."} color={ACCENT} />
            {preset === "epsilon-delta" ? (
              <>
                <StatTile label="Syarat δ ≤ ε/2" value={cf(eps / 2, 3)} color="#16a34a" />
                <StatTile label="Kondisi" value={epsSatisfied ? "✓ Terpenuhi" : "✗ Terlalu lebar"} color={epsSatisfied ? "#15803d" : "#dc2626"} />
              </>
            ) : (
              <>
                <StatTile label="Limit kiri L⁻" value={Number.isFinite(leftVal) ? cf(leftVal) : "+∞"} color="#0284c7" />
                <StatTile label="Limit kanan L⁺" value={Number.isFinite(rightVal) ? cf(rightVal) : "+∞"} color="#059669" />
              </>
            )}
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * B. PENJELAJAH TURUNAN (Sekan → Singgung, f', f'', Aproksimasi Linear)
 * ============================================================ */
export function DerivativeExplorerLab({ lab }: { lab: Extract<CalcLabConfig, { type: "derivative-explorer" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [x0, setX0] = useState(lab.initialX ?? 1);
  const [h, setH] = useState(preset === "linear-approx" ? 0.02 : 1.0);
  const [showD1, setShowD1] = useState(preset !== "linear-approx");
  const [showD2, setShowD2] = useState(!!lab.showSecond);

  const fnMap = {
    quadratic: { name: "f(x) = 0,5x²", xMin: -4, xMax: 4, yMin: -4, yMax: 8, f: (v: number) => 0.5 * v * v, df: (v: number) => v, d2f: () => 1 },
    cubic: { name: "f(x) = 0,3x³ − 1,5x", xMin: -3.5, xMax: 3.5, yMin: -4, yMax: 4, f: (v: number) => 0.3 * v ** 3 - 1.5 * v, df: (v: number) => 0.9 * v * v - 1.5, d2f: (v: number) => 1.8 * v },
    sine: { name: "f(x) = sin(x) (radian)", xMin: -4, xMax: 4, yMin: -1.8, yMax: 1.8, f: (v: number) => Math.sin(v), df: (v: number) => Math.cos(v), d2f: (v: number) => -Math.sin(v) },
    exp: { name: "f(x) = eˣ", xMin: -2.5, xMax: 2.5, yMin: -0.5, yMax: 8, f: (v: number) => Math.exp(v), df: (v: number) => Math.exp(v), d2f: (v: number) => Math.exp(v) },
    ln: { name: "f(x) = ln(x)", xMin: 0.15, xMax: 5, yMin: -2.5, yMax: 2.5, f: (v: number) => Math.log(v), df: (v: number) => 1 / v, d2f: (v: number) => -1 / (v * v) },
    "linear-approx": { name: "f(x) = √x di dekat a = 1", xMin: 0, xMax: 4.5, yMin: -0.3, yMax: 2.5, f: (v: number) => Math.sqrt(Math.max(0, v)), df: (v: number) => (v <= 0.01 ? NaN : 0.5 / Math.sqrt(v)), d2f: (v: number) => (v <= 0.05 ? NaN : -0.25 / (v ** 1.5)) },
  }[preset];

  const W = 420, H = 240, pad = 32;
  const X = (v: number) => pad + ((v - fnMap.xMin) / (fnMap.xMax - fnMap.xMin)) * (W - 2 * pad);
  const Y = (v: number) => H - pad - ((v - fnMap.yMin) / (fnMap.yMax - fnMap.yMin)) * (H - 2 * pad);

  const safeX = Math.max(fnMap.xMin + 0.15, Math.min(fnMap.xMax - 0.15, x0));
  const y0 = fnMap.f(safeX);
  const slope = fnMap.df(safeX);
  const slope2 = fnMap.d2f(safeX);
  const secX = Math.min(fnMap.xMax, safeX + h);
  const effH = secX - safeX;
  const secSlope = Math.abs(effH) > 1e-4 ? (fnMap.f(secX) - y0) / effH : slope;

  const linePts = (m: number, px: number, py: number) => {
    const a = fnMap.xMin, b = fnMap.xMax;
    return `M${X(a)},${Y(py + m * (a - px))} L${X(b)},${Y(py + m * (b - px))}`;
  };

  return (
    <CalcLabFrame meta={lab} accent={ACCENT} accentSoft={SOFT} badge="Lab B · Penjelajah Turunan">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(["quadratic", "cubic", "sine", "exp", "ln", "linear-approx"] as const).map((k) => (
                <button
                  type="button"
                  key={k}
                  onClick={() => { setPreset(k); setX0(k === "ln" || k === "linear-approx" ? 1 : 0.8); }}
                  className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " +
                    (preset === k ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-muted border-line")}
                >
                  {k === "quadratic" ? "x²/2" : k === "cubic" ? "Kubik" : k === "sine" ? "sin x" : k === "exp" ? "eˣ" : k === "ln" ? "ln x" : "√x L(x)"}
                </button>
              ))}
            </div>
            <div className="flex gap-2 text-[11.5px] font-bold">
              <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showD1} onChange={(e) => setShowD1(e.target.checked)} className="accent-emerald-600" /> f′(x)</label>
              <label className="flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showD2} onChange={(e) => setShowD2(e.target.checked)} className="accent-orange-500" /> f″(x)</label>
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line select-none" role="img" aria-label={`Penjelajah turunan untuk ${fnMap.name}`}>
            <clipPath id="der-clip"><rect x={pad} y={pad - 10} width={W - 2 * pad} height={H - 2 * pad + 10} /></clipPath>
            {fnMap.yMin <= 0 && fnMap.yMax >= 0 && <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.3} />}
            {fnMap.xMin <= 0 && fnMap.xMax >= 0 && <line x1={X(0)} x2={X(0)} y1={pad - 8} y2={H - pad} stroke="#94a3b8" strokeWidth={1.3} />}
            <g clipPath="url(#der-clip)">
              {showD1 && plotPath(fnMap.df, fnMap.xMin, fnMap.xMax, X, Y, fnMap.yMin, fnMap.yMax).map((d, i) => <path key={"d1" + i} d={d} fill="none" stroke="#16a34a" strokeWidth={1.8} strokeDasharray="5 4" />)}
              {showD2 && plotPath(fnMap.d2f, fnMap.xMin, fnMap.xMax, X, Y, fnMap.yMin, fnMap.yMax).map((d, i) => <path key={"d2" + i} d={d} fill="none" stroke="#f97316" strokeWidth={1.5} strokeDasharray="2 4" />)}
              {plotPath(fnMap.f, fnMap.xMin, fnMap.xMax, X, Y, fnMap.yMin, fnMap.yMax).map((d, i) => <path key={"f" + i} d={d} fill="none" stroke={ACCENT} strokeWidth={2.7} />)}
              {Number.isFinite(slope) && <path d={linePts(slope, safeX, y0)} stroke="#e11d48" strokeWidth={2} />}
              {effH > 0.05 && Number.isFinite(secSlope) && (
                <>
                  <path d={linePts(secSlope, safeX, y0)} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 3" />
                  <circle cx={X(secX)} cy={Y(fnMap.f(secX))} r={5} fill="#f59e0b" stroke="#fff" strokeWidth={1.5} />
                </>
              )}
              <circle cx={X(safeX)} cy={Y(y0)} r={6} fill="#e11d48" stroke="#fff" strokeWidth={2} />
            </g>
            <text x={pad + 6} y={20} className="fill-ink text-[11px] font-bold">{fnMap.name}</text>
          </svg>

          <div className="grid sm:grid-cols-2 gap-3 bg-white border border-line rounded-2xl p-3.5">
            <LabSlider label="Titik x₀" value={safeX} min={fnMap.xMin + 0.15} max={fnMap.xMax - 0.15} step={0.05} onChange={setX0} accent="#e11d48" />
            <LabSlider label="Langkah sekan h → 0" value={h} min={0.01} max={1.8} step={0.02} onChange={setH} accent="#f59e0b" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <StatTile label="f(x₀)" value={cf(y0, 3)} color={ACCENT} />
            <StatTile label="Gradien sekan" value={cf(secSlope, 3)} color="#d97706" />
            <StatTile label="Singgung f′(x₀)" value={cf(slope, 3)} color="#e11d48" />
            <StatTile label="Kecekungan f″(x₀)" value={cf(slope2, 3)} color={slope2 >= 0 ? "#15803d" : "#7c3aed"} sub={slope2 > 0.01 ? "Cekung atas" : slope2 < -0.01 ? "Cekung bawah" : "Titik belok"} />
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * C. LABORATORIUM GERAK (Posisi, Kecepatan, Percepatan)
 * ============================================================ */
export function MotionLab({ lab }: { lab: Extract<CalcLabConfig, { type: "motion-lab" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [t, setT] = useState(1.5);
  const [playing, setPlaying] = useState(false);

  const cfg = {
    throw: { name: "Bola dilempar ke atas: s(t) = 20t − 5t²", tMax: 4, sMin: -2, sMax: 24, vMin: -22, vMax: 22, s: (u: number) => 20 * u - 5 * u * u, v: (u: number) => 20 - 10 * u, a: () => -10 },
    cubic: { name: "Partikel: s(t) = t³ − 6t² + 9t", tMax: 4.2, sMin: -2, sMax: 6, vMin: -4, vMax: 10, s: (u: number) => u ** 3 - 6 * u * u + 9 * u, v: (u: number) => 3 * u * u - 12 * u + 9, a: (u: number) => 6 * u - 12 },
    oscillator: { name: "Harmonik: s(t) = 3 sin(t)", tMax: 6.3, sMin: -3.5, sMax: 3.5, vMin: -3.5, vMax: 3.5, s: (u: number) => 3 * Math.sin(u), v: (u: number) => 3 * Math.cos(u), a: (u: number) => -3 * Math.sin(u) },
  }[preset];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setT((prev) => (prev + 0.06 > cfg.tMax ? 0 : prev + 0.06)), 40);
    return () => window.clearInterval(id);
  }, [playing, cfg.tMax]);

  const W = 420, H = 175, pad = 28;
  const X = (u: number) => pad + (u / cfg.tMax) * (W - 2 * pad);
  const Ys = (y: number) => H - pad - ((y - cfg.sMin) / (cfg.sMax - cfg.sMin)) * (H - 2 * pad);
  const Yv = (y: number) => H - pad - ((y - cfg.vMin) / (cfg.vMax - cfg.vMin)) * (H - 2 * pad);

  const curS = cfg.s(t), curV = cfg.v(t), curA = cfg.a(t);
  const avgV = t > 0.02 ? (curS - cfg.s(0)) / t : curV;
  const trackPct = Math.max(0, Math.min(100, ((curS - cfg.sMin) / (cfg.sMax - cfg.sMin)) * 100));

  return (
    <CalcLabFrame meta={lab} accent="#0284c7" accentSoft="#e8f6ff" badge="Lab C · Laboratorium Gerak">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(["throw", "cubic", "oscillator"] as const).map((k) => (
                <button type="button" key={k} onClick={() => { setPreset(k); setT(1); setPlaying(false); }}
                  className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (preset === k ? "bg-sky-600 text-white border-sky-600" : "bg-white text-muted border-line")}>
                  {k === "throw" ? "Proyektil" : k === "cubic" ? "Lintasan kubik" : "Gelombang"}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setPlaying((p) => !p)} className="px-3 h-7 rounded-lg bg-ok text-white text-[12px] font-extrabold shadow-[0_2px_0_var(--color-ok-dark)] cursor-pointer">
              {playing ? "Jeda" : "Putar gerak"}
            </button>
          </div>

          <div className="rounded-xl bg-white border border-line px-4 py-3">
            <p className="text-[11px] font-bold text-muted mb-2">{cfg.name}</p>
            <div className="relative h-6 rounded-full bg-soft flex items-center">
              <div className="absolute inset-x-3 h-0.5 bg-line" />
              <div className="absolute size-5 rounded-full bg-sky-600 border-2 border-white shadow-sm transition-[left] duration-75" style={{ left: `calc(${trackPct}% - 10px)` }} />
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line select-none" role="img" aria-label="Grafik posisi dan kecepatan">
            <line x1={pad} x2={W - pad} y1={Ys(0)} y2={Ys(0)} stroke="#cbd5e1" strokeWidth={1.2} />
            {plotPath(cfg.s, 0, cfg.tMax, X, Ys, cfg.sMin, cfg.sMax).map((d, i) => <path key={"s" + i} d={d} fill="none" stroke="#0284c7" strokeWidth={2.5} />)}
            {plotPath(cfg.v, 0, cfg.tMax, X, Yv, cfg.vMin, cfg.vMax).map((d, i) => <path key={"v" + i} d={d} fill="none" stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />)}
            <line x1={X(t)} x2={X(t)} y1={pad - 6} y2={H - pad} stroke="#12203b" strokeWidth={1.3} strokeDasharray="3 3" />
            <circle cx={X(t)} cy={Ys(curS)} r={5} fill="#0284c7" stroke="#fff" strokeWidth={1.5} />
            <circle cx={X(t)} cy={Yv(curV)} r={4.5} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
            <text x={pad + 4} y={18} className="fill-sky-700 text-[10.5px] font-bold">s(t) utuh</text>
            <text x={pad + 68} y={18} className="fill-rose-600 text-[10.5px] font-bold">v(t) putus</text>
          </svg>

          <div className="bg-white border border-line rounded-2xl p-3.5">
            <LabSlider label="Waktu t" value={t} min={0} max={cfg.tMax} step={0.05} onChange={setT} unit=" s" accent="#0284c7" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <StatTile label="Posisi s(t)" value={`${cf(curS, 2)} m`} color="#0284c7" />
            <StatTile label="Kecepatan v(t)" value={`${cf(curV, 2)} m/s`} color="#e11d48" />
            <StatTile label="Percep. a(t)" value={`${cf(curA, 2)} m/s²`} color="#7c3aed" />
            <StatTile label="v rata² [0, t]" value={`${cf(avgV, 2)} m/s`} color="#d97706" />
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * D. LABORATORIUM OPTIMASI & METODE NEWTON
 * ============================================================ */
export function OptimizationLab({ lab }: { lab: Extract<CalcLabConfig, { type: "optimization-lab" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [cut, setCut] = useState(1.2);
  const [x0, setX0] = useState(lab.initialX ?? 2.2);
  const [steps, setSteps] = useState(3);

  const W = 420, H = 225, pad = 32;

  const nf = (v: number) => v * v - 2;
  const ndf = (v: number) => 2 * v;
  const iter: number[] = [x0];
  for (let i = 0; i < steps; i++) {
    const cur = iter[iter.length - 1];
    const d = ndf(cur);
    if (Math.abs(d) < 1e-4) break;
    iter.push(cur - nf(cur) / d);
  }

  return (
    <CalcLabFrame meta={lab} accent="#7c3aed" accentSoft="#f2edff" badge="Lab D · Optimasi & Metode Newton">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(["extrema", "box", "newton"] as const).map((k) => (
              <button type="button" key={k} onClick={() => setPreset(k)}
                className={"px-3 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (preset === k ? "bg-violet-600 text-white border-violet-600" : "bg-white text-muted border-line")}>
                {k === "extrema" ? "Ekstrem & cekung" : k === "box" ? "Kotak tanpa tutup" : "Metode Newton"}
              </button>
            ))}
          </div>

          {preset === "box" ? (() => {
            const V = (x: number) => x * (10 - 2 * x) ** 2;
            const X = (v: number) => pad + (v / 5) * (W - 2 * pad);
            const Y = (v: number) => H - pad - (v / 85) * (H - 2 * pad);
            const optX = 5 / 3, optV = V(optX);
            return (
              <>
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line" role="img" aria-label="Kurva volume kotak tanpa tutup">
                  <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.3} />
                  {plotPath(V, 0, 5, X, Y, 0, 85).map((d, i) => <path key={i} d={d} fill="none" stroke="#7c3aed" strokeWidth={2.6} />)}
                  <circle cx={X(optX)} cy={Y(optV)} r={5} fill="#16a34a" stroke="#fff" strokeWidth={1.5} />
                  <line x1={X(cut)} x2={X(cut)} y1={Y(0)} y2={Y(V(cut))} stroke="#e11d48" strokeDasharray="3 3" strokeWidth={1.4} />
                  <circle cx={X(cut)} cy={Y(V(cut))} r={6} fill="#e11d48" stroke="#fff" strokeWidth={2} />
                  <text x={X(optX)} y={Y(optV) - 10} textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-bold">Maks di x = 5/3</text>
                  <text x={pad + 4} y={19} className="fill-ink text-[11px] font-bold">V(x) = x(10 − 2x)² dari lembaran 10×10</text>
                </svg>
                <div className="bg-white border border-line rounded-2xl p-3.5">
                  <LabSlider label="Potongan sudut x" value={cut} min={0.1} max={4.9} step={0.05} onChange={setCut} accent="#7c3aed" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <StatTile label="Potongan x" value={cf(cut, 2)} color="#7c3aed" />
                  <StatTile label="Sisi alas" value={cf(10 - 2 * cut, 2)} color="#0284c7" />
                  <StatTile label="Volume V(x)" value={cf(V(cut), 2)} color="#16a34a" sub={`Maks ≈ ${cf(optV, 2)}`} />
                </div>
              </>
            );
          })() : preset === "newton" ? (() => {
            const xMin = 0.2, xMax = 3.2, yMin = -2.4, yMax = 8.5;
            const X = (v: number) => pad + ((v - xMin) / (xMax - xMin)) * (W - 2 * pad);
            const Y = (v: number) => H - pad - ((v - yMin) / (yMax - yMin)) * (H - 2 * pad);
            const last = iter[iter.length - 1];
            return (
              <>
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line" role="img" aria-label="Langkah garis singgung Newton untuk x² - 2">
                  <clipPath id="newt-clip"><rect x={pad} y={pad - 8} width={W - 2 * pad} height={H - 2 * pad + 8} /></clipPath>
                  <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.3} />
                  <g clipPath="url(#newt-clip)">
                    {plotPath(nf, xMin, xMax, X, Y, yMin, yMax).map((d, i) => <path key={i} d={d} fill="none" stroke="#7c3aed" strokeWidth={2.6} />)}
                    {iter.slice(0, -1).map((xi, k) => (
                      <g key={k}>
                        <line x1={X(xi)} x2={X(xi)} y1={Y(0)} y2={Y(nf(xi))} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth={1.1} />
                        <line x1={X(xi)} x2={X(iter[k + 1])} y1={Y(nf(xi))} y2={Y(0)} stroke="#e11d48" strokeWidth={1.8} />
                        <circle cx={X(xi)} cy={Y(nf(xi))} r={4} fill="#e11d48" />
                      </g>
                    ))}
                    <circle cx={X(Math.SQRT2)} cy={Y(0)} r={5} fill="#16a34a" stroke="#fff" strokeWidth={1.5} />
                  </g>
                  <text x={pad + 4} y={19} className="fill-ink text-[11px] font-bold">Mencari √2: f(x) = x² − 2</text>
                </svg>
                <div className="grid sm:grid-cols-2 gap-3 bg-white border border-line rounded-2xl p-3.5">
                  <LabSlider label="Tebakan awal x₀" value={x0} min={0.4} max={3} step={0.1} onChange={setX0} accent="#e11d48" />
                  <LabSlider label="Iterasi" value={steps} min={1} max={5} step={1} onChange={setSteps} accent="#7c3aed" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <StatTile label={`x${iter.length - 1}`} value={cf(last, 6)} color="#7c3aed" />
                  <StatTile label="Nilai eksak √2" value="1.414214" color="#16a34a" />
                  <StatTile label="Galat" value={Math.abs(last - Math.SQRT2).toExponential(1)} color="#e11d48" />
                </div>
              </>
            );
          })() : (() => {
            const f = (v: number) => v ** 3 - 3 * v;
            const X = (v: number) => pad + ((v + 2.4) / 4.8) * (W - 2 * pad);
            const Y = (v: number) => H - pad - ((v + 3.5) / 7) * (H - 2 * pad);
            return (
              <>
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line" role="img" aria-label="Ekstrem dan kecekungan x³ - 3x">
                  <rect x={pad} y={pad - 8} width={X(0) - pad} height={H - 2 * pad + 8} fill="#7c3aed" opacity={0.08} />
                  <rect x={X(0)} y={pad - 8} width={W - pad - X(0)} height={H - 2 * pad + 8} fill="#16a34a" opacity={0.08} />
                  <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.2} />
                  <line x1={X(0)} x2={X(0)} y1={pad - 8} y2={H - pad} stroke="#94a3b8" strokeWidth={1.2} />
                  {plotPath(f, -2.2, 2.2, X, Y, -3.5, 3.5).map((d, i) => <path key={i} d={d} fill="none" stroke="#12203b" strokeWidth={2.6} />)}
                  <circle cx={X(-1)} cy={Y(2)} r={5.5} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
                  <circle cx={X(1)} cy={Y(-2)} r={5.5} fill="#0284c7" stroke="#fff" strokeWidth={1.5} />
                  <circle cx={X(0)} cy={Y(0)} r={5.5} fill="#f59e0b" stroke="#fff" strokeWidth={1.5} />
                  <text x={X(-1)} y={Y(2) - 10} textAnchor="middle" className="fill-rose-600 text-[10.5px] font-bold">Maks lokal (−1, 2)</text>
                  <text x={X(1)} y={Y(-2) + 18} textAnchor="middle" className="fill-sky-700 text-[10.5px] font-bold">Min lokal (1, −2)</text>
                  <text x={X(0) + 10} y={Y(0) - 8} className="fill-amber-700 text-[10.5px] font-bold">Titik belok (0, 0)</text>
                  <text x={pad + 8} y={pad + 4} className="fill-violet-700 text-[10px] font-bold">f″ &lt; 0 (bawah)</text>
                  <text x={W - pad - 8} y={pad + 4} textAnchor="end" className="fill-emerald-700 text-[10px] font-bold">f″ &gt; 0 (atas)</text>
                </svg>
                <div className="grid grid-cols-3 gap-2">
                  <StatTile label="Maks Lokal" value="(−1, 2)" color="#e11d48" sub="f′=0, f″=−6" />
                  <StatTile label="Titik Belok" value="(0, 0)" color="#d97706" sub="f″ berganti tanda" />
                  <StatTile label="Min Lokal" value="(1, −2)" color="#0284c7" sub="f′=0, f″=+6" />
                </div>
              </>
            );
          })()}
        </div>
      )}
    </CalcLabFrame>
  );
}
