"use client";
import { useState } from "react";
import type { CalcLabConfig } from "@/lib/course/types";
import { CalcLabFrame, LabSlider, StatTile, cf, plotPath } from "./CalcLab";

const ACCENT = "#C026D3";
const SOFT = "#FDF4FF";

/* ============================================================
 * E. PENJELAJAH INTEGRAL & AKUMULASI (Riemann + FTC)
 * ============================================================ */
export function IntegralExplorerLab({ lab }: { lab: Extract<CalcLabConfig, { type: "integral-explorer" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [n, setN] = useState(lab.initialN ?? 6);
  const [method, setMethod] = useState<"left" | "right" | "mid" | "trap">(lab.initialMethod ?? "left");
  const [upper, setUpper] = useState(preset === "sine" ? 3.14 : preset === "signed" ? 3 : 2.5);

  const meta = {
    poly: { name: "f(x) = x² + 0,5", a: 0, maxB: 3, yMin: -0.5, yMax: 10, f: (x: number) => x * x + 0.5, F: (x: number) => (x ** 3) / 3 + 0.5 * x },
    sine: { name: "f(x) = sin(x)", a: 0, maxB: 6.28, yMin: -1.3, yMax: 1.3, f: (x: number) => Math.sin(x), F: (x: number) => -Math.cos(x) + 1 },
    signed: { name: "f(x) = x − 1,5 (luas bertanda)", a: 0, maxB: 3.5, yMin: -1.8, yMax: 2.3, f: (x: number) => x - 1.5, F: (x: number) => 0.5 * x * x - 1.5 * x },
    exp: { name: "f(x) = e^(x/2)", a: 0, maxB: 3, yMin: -0.3, yMax: 5, f: (x: number) => Math.exp(x / 2), F: (x: number) => 2 * (Math.exp(x / 2) - 1) },
    ftc: { name: "FTC: F(x) = ∫₀ˣ (t² − 1) dt", a: 0, maxB: 2.8, yMin: -1.6, yMax: 7.2, f: (x: number) => x * x - 1, F: (x: number) => (x ** 3) / 3 - x },
  }[preset];

  const b = Math.max(0.2, Math.min(meta.maxB, upper));
  const dx = (b - meta.a) / n;
  let riemann = 0;
  let geomArea = 0;
  const rects: { x0: number; x1: number; h0: number; h1: number }[] = [];
  for (let i = 0; i < n; i++) {
    const x0 = meta.a + i * dx, x1 = x0 + dx;
    const sample = method === "left" ? meta.f(x0) : method === "right" ? meta.f(x1) : method === "mid" ? meta.f((x0 + x1) / 2) : (meta.f(x0) + meta.f(x1)) / 2;
    riemann += sample * dx;
    geomArea += Math.abs(sample) * dx;
    rects.push({ x0, x1, h0: method === "trap" ? meta.f(x0) : sample, h1: method === "trap" ? meta.f(x1) : sample });
  }
  const exact = meta.F(b) - meta.F(meta.a);

  const W = 420, H = 225, pad = 32;
  const X = (v: number) => pad + ((v - meta.a) / (meta.maxB - meta.a)) * (W - 2 * pad);
  const Y = (v: number) => H - pad - ((v - meta.yMin) / (meta.yMax - meta.yMin)) * (H - 2 * pad);

  return (
    <CalcLabFrame meta={lab} accent={ACCENT} accentSoft={SOFT} badge="Lab E · Penjelajah Integral & Akumulasi">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(["poly", "sine", "signed", "exp", "ftc"] as const).map((k) => (
                <button type="button" key={k} onClick={() => { setPreset(k); setUpper(k === "sine" ? 3.14 : k === "signed" ? 3 : 2.2); }}
                  className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (preset === k ? "bg-fuchsia-600 text-white border-fuchsia-600" : "bg-white text-muted border-line")}>
                  {k === "poly" ? "x²" : k === "sine" ? "sin x" : k === "signed" ? "Bertanda" : k === "exp" ? "eˣ/²" : "FTC"}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              {(["left", "mid", "right", "trap"] as const).map((m) => (
                <button type="button" key={m} onClick={() => setMethod(m)}
                  className={"px-2 h-7 rounded-lg text-[11px] font-bold border cursor-pointer " + (method === m ? "bg-ink text-white border-ink" : "bg-white text-muted border-line")}>
                  {m === "left" ? "Kiri" : m === "mid" ? "Tengah" : m === "right" ? "Kanan" : "Trap"}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line select-none" role="img" aria-label={`Jumlah Riemann untuk ${meta.name}`}>
            <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.3} />
            {rects.map((r, i) => {
              const pts = `${X(r.x0)},${Y(0)} ${X(r.x0)},${Y(r.h0)} ${X(r.x1)},${Y(r.h1)} ${X(r.x1)},${Y(0)}`;
              const neg = (r.h0 + r.h1) / 2 < 0;
              return <polygon key={i} points={pts} fill={neg ? "#ef4444" : ACCENT} opacity={0.22} stroke={neg ? "#dc2626" : ACCENT} strokeWidth={1} />;
            })}
            {plotPath(meta.f, meta.a, meta.maxB, X, Y, meta.yMin, meta.yMax).map((d, i) => <path key={i} d={d} fill="none" stroke="#12203b" strokeWidth={2.5} />)}
            {preset === "ftc" && plotPath((v) => meta.F(v) - meta.F(meta.a), meta.a, b, X, Y, meta.yMin, meta.yMax).map((d, i) => <path key={"F" + i} d={d} fill="none" stroke="#16a34a" strokeWidth={2.4} strokeDasharray="5 3" />)}
            <text x={pad + 4} y={18} className="fill-ink text-[11px] font-bold">{meta.name}</text>
            {preset === "ftc" && <text x={W - pad} y={18} textAnchor="end" className="fill-emerald-700 text-[10.5px] font-bold">F(x) putus</text>}
          </svg>

          <div className="grid sm:grid-cols-2 gap-3 bg-white border border-line rounded-2xl p-3.5">
            <LabSlider label="Jumlah partisi n" value={n} min={1} max={40} step={1} onChange={setN} accent={ACCENT} />
            <LabSlider label="Batas atas b" value={b} min={0.3} max={meta.maxB} step={0.1} onChange={setUpper} accent="#0284c7" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <StatTile label="Jumlah hampiran" value={cf(riemann, 3)} color={ACCENT} />
            <StatTile label="Eksak ∫ f dx" value={cf(exact, 3)} color="#16a34a" />
            <StatTile label="Galat |Δ|" value={cf(Math.abs(riemann - exact), 4)} color="#e11d48" />
            <StatTile label={preset === "signed" ? "Luas geometris" : "Lebar Δx"} value={preset === "signed" ? cf(geomArea, 3) : cf(dx, 3)} color="#d97706" />
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * F. PENJELAJAH TEKNIK INTEGRASI
 * ============================================================ */
export function TechniqueExplorerLab({ lab }: { lab: Extract<CalcLabConfig, { type: "technique-explorer" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [param, setParam] = useState(preset === "improper" ? 6 : 1.5);

  return (
    <CalcLabFrame meta={lab} accent="#0284c7" accentSoft="#e8f6ff" badge="Lab F · Penjelajah Teknik Integrasi">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(["u-sub", "ibp", "trig-sub", "partial-fractions", "improper"] as const).map((k) => (
              <button type="button" key={k} onClick={() => { setPreset(k); setParam(k === "improper" ? 6 : 1.2); }}
                className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (preset === k ? "bg-sky-600 text-white border-sky-600" : "bg-white text-muted border-line")}>
                {k === "u-sub" ? "Sub-u" : k === "ibp" ? "Parsial" : k === "trig-sub" ? "Sub Trig" : k === "partial-fractions" ? "Pecahan Parsial" : "Tak Wajar"}
              </button>
            ))}
          </div>

          {preset === "ibp" && (
            <div className="rounded-2xl bg-white border border-line p-4 space-y-3">
              <p className="text-[12px] font-bold text-ink">Bukti geometris: ∫ u dv + ∫ v du = luas persegi panjang u·v</p>
              <svg viewBox="0 0 360 190" className="w-full max-w-md mx-auto">
                <path d="M40,160 L40,40 Q170,40 310,120 L310,160 Z" fill="#0284c7" opacity={0.18} />
                <path d="M40,160 L40,40 L310,40 L310,120 Q170,40 40,40" fill="#f97316" opacity={0.2} />
                <rect x={40} y={40} width={270} height={120} fill="none" stroke="#12203b" strokeWidth={2} />
                <path d="M40,160 Q140,60 310,40" fill="none" stroke="#0284c7" strokeWidth={2.8} />
                <text x={225} y={130} className="fill-sky-700 text-[12px] font-extrabold">∫ u dv</text>
                <text x={115} y={76} className="fill-orange-700 text-[12px] font-extrabold">∫ v du</text>
                <text x={175} y={178} textAnchor="middle" className="fill-ink text-[11px] font-bold">u (mendatar) · luas total = u·v</text>
              </svg>
              <p className="text-[12.5px] text-muted text-center">Atur ulang luas persegi panjang: <b className="text-ink">∫ u dv = uv − ∫ v du</b></p>
            </div>
          )}

          {preset === "trig-sub" && (() => {
            const a = 3, x = Math.max(0.2, Math.min(2.85, param));
            const adj = Math.sqrt(Math.max(0, a * a - x * x));
            const theta = Math.asin(x / a);
            return (
              <div className="rounded-2xl bg-white border border-line p-4 space-y-3">
                <p className="text-[12px] font-bold text-ink">Segitiga bantu untuk √(a² − x²) dengan x = a sin θ (a = 3)</p>
                <svg viewBox="0 0 360 175" className="w-full max-w-md mx-auto">
                  <polygon points="60,145 270,145 270,40" fill="#e8f6ff" stroke="#0284c7" strokeWidth={2.5} strokeLinejoin="round" />
                  <polyline points="256,145 256,131 270,131" fill="none" stroke="#0284c7" strokeWidth={2} />
                  <text x={165} y={165} textAnchor="middle" className="fill-emerald-700 text-[12px] font-extrabold">√(9 − x²) = {cf(adj, 2)}</text>
                  <text x={282} y={96} className="fill-rose-600 text-[12px] font-extrabold">x = {cf(x, 2)}</text>
                  <text x={150} y={82} className="fill-sky-700 text-[12px] font-extrabold">a = 3</text>
                  <text x={100} y={136} className="fill-ink text-[12px] font-bold">θ</text>
                </svg>
                <LabSlider label="x = 3 sin θ" value={x} min={0.2} max={2.85} step={0.05} onChange={setParam} accent="#e11d48" />
                <div className="grid grid-cols-3 gap-2">
                  <StatTile label="θ (rad)" value={cf(theta, 3)} color="#0284c7" />
                  <StatTile label="cos θ" value={cf(Math.cos(theta), 3)} color="#16a34a" />
                  <StatTile label="dx = 3cosθ dθ" value={cf(3 * Math.cos(theta), 3)} color="#e11d48" />
                </div>
              </div>
            );
          })()}

          {preset === "improper" && (() => {
            const R = Math.max(2, Math.min(20, param));
            const area1 = Math.log(R);
            const area2 = 1 - 1 / R;
            const W = 420, H = 190, pad = 30;
            const X = (v: number) => pad + ((v - 1) / 19) * (W - 2 * pad);
            const Y = (v: number) => H - pad - (v / 1.1) * (H - 2 * pad);
            return (
              <div className="space-y-3">
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line">
                  <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.3} />
                  {plotPath((v) => 1 / v, 1, 20, X, Y, 0, 1.1).map((d, i) => <path key={"h" + i} d={d} fill="none" stroke="#ef4444" strokeWidth={2.2} />)}
                  {plotPath((v) => 1 / (v * v), 1, 20, X, Y, 0, 1.1).map((d, i) => <path key={"p" + i} d={d} fill="none" stroke="#16a34a" strokeWidth={2.4} />)}
                  <line x1={X(R)} x2={X(R)} y1={pad - 8} y2={H - pad} stroke="#12203b" strokeDasharray="4 4" strokeWidth={1.5} />
                  <text x={X(R) - 4} y={24} textAnchor="end" className="fill-ink text-[10.5px] font-bold">batas R = {cf(R, 1)}</text>
                  <text x={pad + 8} y={24} className="fill-rose-600 text-[10.5px] font-bold">1/x (divergen)</text>
                  <text x={pad + 105} y={24} className="fill-emerald-700 text-[10.5px] font-bold">1/x² (→ 1)</text>
                </svg>
                <div className="bg-white border border-line rounded-2xl p-3.5">
                  <LabSlider label="Batas atas R → ∞" value={R} min={2} max={20} step={0.5} onChange={setParam} accent="#12203b" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <StatTile label="∫₁ᴿ (1/x) dx = ln R" value={cf(area1, 3)} color="#dc2626" sub="Tak terbatas → Divergen" />
                  <StatTile label="∫₁ᴿ (1/x²) dx = 1 − 1/R" value={cf(area2, 4)} color="#15803d" sub="Mendekati 1 → Konvergen" />
                </div>
              </div>
            );
          })()}

          {(preset === "u-sub" || preset === "partial-fractions") && (
            <div className="rounded-2xl bg-white border border-line p-4 space-y-3 text-[13.5px]">
              {preset === "u-sub" ? (
                <>
                  <p className="font-bold text-ink">Substitusi pelestari luas: ∫₀² 2x·eˣ² dx</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
                      <p className="text-[11px] font-extrabold text-sky-700">Dunia-x</p>
                      <p className="font-semibold text-ink mt-1">Batas: x = 0 sampai x = 2</p>
                      <p className="text-muted text-[12.5px] mt-0.5">dx terentang oleh faktor 2x di dalam integran.</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                      <p className="text-[11px] font-extrabold text-emerald-700">Dunia-u (u = x², du = 2x dx)</p>
                      <p className="font-semibold text-ink mt-1">Batas: u = 0 sampai u = 4</p>
                      <p className="text-muted text-[12.5px] mt-0.5">∫₀⁴ eᵘ du = e⁴ − 1 ≈ {cf(Math.exp(4) - 1, 2)}</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-bold text-ink">Dekomposisi: 1 / [x(x + 1)] = 1/x − 1/(x + 1)</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-soft p-3"><p className="text-[11px] font-bold text-muted">Gabungan</p><p className="font-bold text-ink mt-1">1/[x(x+1)]</p></div>
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3"><p className="text-[11px] font-bold text-emerald-700">Suku 1</p><p className="font-bold text-ink mt-1">+1/x → ln|x|</p></div>
                    <div className="rounded-xl bg-rose-50 border border-rose-200 p-3"><p className="text-[11px] font-bold text-rose-700">Suku 2</p><p className="font-bold text-ink mt-1">−1/(x+1) → −ln|x+1|</p></div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * G. LABORATORIUM GEOMETRI 3D (Benda Putar)
 * ============================================================ */
export function SolidRevolutionLab({ lab }: { lab: Extract<CalcLabConfig, { type: "solid-revolution-lab" }> }) {
  const [method, setMethod] = useState(lab.preset);
  const [yaw, setYaw] = useState(-0.65);
  const [pitch, setPitch] = useState(0.42);
  const [sliceX, setSliceX] = useState(1.2);

  const proj = (x: number, y: number, z: number): [number, number] => {
    const cx = x * Math.cos(yaw) - z * Math.sin(yaw);
    const cz = x * Math.sin(yaw) + z * Math.cos(yaw);
    const cy = y * Math.cos(pitch) - cz * Math.sin(pitch);
    return [210 + cx * 62, 128 - cy * 62];
  };

  const ringPath = (xv: number, r: number, segs = 40) => {
    const pts: string[] = [];
    for (let i = 0; i <= segs; i++) {
      const th = (2 * Math.PI * i) / segs;
      const [px, py] = proj(xv, r * Math.cos(th), r * Math.sin(th));
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return `M${pts.join(" L")} Z`;
  };

  const outerR = (x: number) => Math.sqrt(Math.max(0.05, x));
  const innerR = (x: number) => (method === "washer" ? 0.35 * x : 0);
  const xRings = [0.2, 0.6, 1.0, 1.4, 1.8, 2.2];
  const rOut = outerR(sliceX), rIn = innerR(sliceX);
  const exactVol = method === "disc" ? Math.PI * (2.2 ** 2) / 2 : method === "washer" ? Math.PI * ((2.2 ** 2) / 2 - (0.35 ** 2 * 2.2 ** 3) / 3) : 2 * Math.PI * (2.2 ** 2.5) / 2.5;
  const dV = method === "disc" ? Math.PI * rOut ** 2 : method === "washer" ? Math.PI * (rOut ** 2 - rIn ** 2) : 2 * Math.PI * sliceX * rOut;

  return (
    <CalcLabFrame meta={lab} accent={ACCENT} accentSoft={SOFT} badge="Lab G · Benda Putar 3D">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(["disc", "washer", "shell"] as const).map((k) => (
              <button type="button" key={k} onClick={() => setMethod(k)}
                className={"px-3 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (method === k ? "bg-fuchsia-600 text-white border-fuchsia-600" : "bg-white text-muted border-line")}>
                {k === "disc" ? "Cakram (πr²)" : k === "washer" ? "Cincin π(R²−r²)" : "Kulit tabung (2πrh)"}
              </button>
            ))}
          </div>

          <svg viewBox="0 0 420 250" className="w-full rounded-2xl bg-[#0f172a] border border-line select-none" role="img" aria-label="Penampang benda putar 3D">
            {(() => {
              const a = proj(-0.3, 0, 0), b = proj(2.7, 0, 0);
              return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.4} />;
            })()}
            {xRings.map((xr) => (
              <g key={xr}>
                <path d={ringPath(xr - 1.1, outerR(xr))} fill="#38bdf8" fillOpacity={0.07} stroke="#38bdf8" strokeOpacity={0.42} strokeWidth={1.3} />
                {method === "washer" && <path d={ringPath(xr - 1.1, innerR(xr))} fill="#0f172a" fillOpacity={0.45} stroke="#f472b6" strokeOpacity={0.55} strokeWidth={1.2} />}
              </g>
            ))}
            {method === "shell" ? (
              <g>
                <path d={ringPath(sliceX - 1.1, rOut)} fill="#fbbf24" fillOpacity={0.25} stroke="#fbbf24" strokeWidth={2.5} />
                <path d={ringPath(sliceX - 1.1 + 0.18, rOut)} fill="none" stroke="#fbbf24" strokeWidth={2} strokeDasharray="4 3" />
              </g>
            ) : (
              <g>
                <path d={ringPath(sliceX - 1.1, rOut)} fill="#fbbf24" fillOpacity={0.42} stroke="#fbbf24" strokeWidth={2.6} />
                {method === "washer" && <path d={ringPath(sliceX - 1.1, rIn)} fill="#0f172a" fillOpacity={0.9} stroke="#f472b6" strokeWidth={2} />}
              </g>
            )}
            <text x={16} y={24} className="fill-white text-[11px] font-bold">
              y = √x diputar terhadap sumbu-x · {method === "disc" ? "Cakram" : method === "washer" ? "Cincin" : "Kulit silinder"}
            </text>
          </svg>

          <div className="grid sm:grid-cols-3 gap-3 bg-white border border-line rounded-2xl p-3.5">
            <LabSlider label="Posisi irisan x" value={sliceX} min={0.2} max={2.2} step={0.1} onChange={setSliceX} accent="#d97706" />
            <LabSlider label="Putar kiri/kanan" value={yaw} min={-1.4} max={1.4} step={0.05} onChange={setYaw} accent={ACCENT} />
            <LabSlider label="Miring atas/bawah" value={pitch} min={-0.6} max={1.1} step={0.05} onChange={setPitch} accent="#0284c7" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <StatTile label="Jari² luar R(x)" value={cf(rOut, 3)} color="#0284c7" />
            <StatTile label="Irisan dV/dx" value={cf(dV, 3)} color="#d97706" />
            <StatTile label="Volume eksak V" value={cf(exactVol, 3)} color="#16a34a" />
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * H. LABORATORIUM PERSAMAAN DIFERENSIAL (Medan Arah + Euler)
 * ============================================================ */
export function OdeLab({ lab }: { lab: Extract<CalcLabConfig, { type: "ode-lab" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [y0, setY0] = useState(preset === "cooling" ? 4.2 : preset === "logistic" ? 0.6 : 1);
  const [h, setH] = useState(0.5);

  const meta = {
    growth: { name: "dy/dx = 0,6y (Pertumbuhan eksponensial)", xMin: 0, xMax: 4, yMin: 0, yMax: 6, F: (_x: number, y: number) => 0.6 * y, exact: (x: number, yi: number) => yi * Math.exp(0.6 * x) },
    logistic: { name: "dy/dx = y(1 − y/4) (Logistik, setimbang y = 4)", xMin: 0, xMax: 6, yMin: 0, yMax: 5.5, F: (_x: number, y: number) => y * (1 - y / 4), exact: (x: number, yi: number) => 4 / (1 + ((4 - yi) / Math.max(0.05, yi)) * Math.exp(-x)) },
    cooling: { name: "dT/dt = −0,5(T − 1) (Pendinginan Newton)", xMin: 0, xMax: 5, yMin: 0, yMax: 5.5, F: (_x: number, y: number) => -0.5 * (y - 1), exact: (x: number, yi: number) => 1 + (yi - 1) * Math.exp(-0.5 * x) },
    euler: { name: "dy/dx = y − x (Euler vs Eksak)", xMin: 0, xMax: 3, yMin: 0, yMax: 6, F: (x: number, y: number) => y - x, exact: (x: number, yi: number) => x + 1 + (yi - 1) * Math.exp(x) },
  }[preset];

  const W = 420, H = 225, pad = 32;
  const X = (v: number) => pad + ((v - meta.xMin) / (meta.xMax - meta.xMin)) * (W - 2 * pad);
  const Y = (v: number) => H - pad - ((v - meta.yMin) / (meta.yMax - meta.yMin)) * (H - 2 * pad);

  const ticks: { x: number; y: number; dx: number; dy: number }[] = [];
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 8; j++) {
    const xv = meta.xMin + ((meta.xMax - meta.xMin) * i) / 10;
    const yv = meta.yMin + ((meta.yMax - meta.yMin) * j) / 8;
    const sl = meta.F(xv, yv);
    const len = 0.2;
    const ang = Math.atan(sl * ((meta.xMax - meta.xMin) / (meta.yMax - meta.yMin)));
    ticks.push({ x: X(xv), y: Y(yv), dx: Math.cos(ang) * len * 42, dy: -Math.sin(ang) * len * 42 });
  }

  const eulerPts: [number, number][] = [[meta.xMin, y0]];
  let ex = meta.xMin, ey = y0;
  while (ex < meta.xMax - 1e-6 && eulerPts.length < 60) {
    const step = Math.min(h, meta.xMax - ex);
    ey = ey + step * meta.F(ex, ey);
    ex = ex + step;
    eulerPts.push([ex, ey]);
  }
  const exactEnd = meta.exact(meta.xMax, y0);
  const eulerEnd = eulerPts[eulerPts.length - 1][1];

  return (
    <CalcLabFrame meta={lab} accent="#059669" accentSoft="#ecfdf5" badge="Lab H · Persamaan Diferensial & Medan Arah">
      {() => (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(["growth", "logistic", "cooling", "euler"] as const).map((k) => (
              <button type="button" key={k} onClick={() => { setPreset(k); setY0(k === "cooling" ? 4.2 : k === "logistic" ? 0.6 : 1.2); }}
                className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (preset === k ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-muted border-line")}>
                {k === "growth" ? "Pertumbuhan" : k === "logistic" ? "Logistik" : k === "cooling" ? "Pendinginan" : "Euler"}
              </button>
            ))}
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line select-none" role="img" aria-label={`Medan arah untuk ${meta.name}`}>
            <clipPath id="ode-clip"><rect x={pad} y={pad - 8} width={W - 2 * pad} height={H - 2 * pad + 8} /></clipPath>
            <g clipPath="url(#ode-clip)">
              {ticks.map((t, i) => <line key={i} x1={t.x - t.dx} y1={t.y - t.dy} x2={t.x + t.dx} y2={t.y + t.dy} stroke="#94a3b8" strokeWidth={1.3} strokeLinecap="round" />)}
              {plotPath((v) => meta.exact(v, y0), meta.xMin, meta.xMax, X, Y, meta.yMin, meta.yMax).map((d, i) => <path key={i} d={d} fill="none" stroke="#059669" strokeWidth={2.6} />)}
              <polyline points={eulerPts.map(([xv, yv]) => `${X(xv).toFixed(1)},${Y(yv).toFixed(1)}`).join(" ")} fill="none" stroke="#e11d48" strokeWidth={2.2} strokeDasharray="5 3" />
              {eulerPts.map(([xv, yv], i) => <circle key={i} cx={X(xv)} cy={Y(yv)} r={3.5} fill="#e11d48" />)}
            </g>
            <text x={pad + 4} y={18} className="fill-ink text-[11px] font-bold">{meta.name}</text>
          </svg>

          <div className="grid sm:grid-cols-2 gap-3 bg-white border border-line rounded-2xl p-3.5">
            <LabSlider label="Nilai awal y(0)" value={y0} min={0.4} max={4.8} step={0.2} onChange={setY0} accent="#059669" />
            <LabSlider label="Ukuran langkah Euler h" value={h} min={0.15} max={1.0} step={0.05} onChange={setH} accent="#e11d48" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <StatTile label="Euler y(akhir)" value={cf(eulerEnd, 3)} color="#e11d48" />
            <StatTile label="Eksak y(akhir)" value={cf(exactEnd, 3)} color="#059669" />
            <StatTile label="Galat" value={cf(Math.abs(eulerEnd - exactEnd), 3)} color="#d97706" />
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}

/* ============================================================
 * I. LABORATORIUM BARISAN & DERET (Barisan, Jumlah Parsial, Taylor)
 * ============================================================ */
const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));

export function SeriesLab({ lab }: { lab: Extract<CalcLabConfig, { type: "series-lab" }> }) {
  const [preset, setPreset] = useState(lab.preset);
  const [terms, setTerms] = useState(preset.startsWith("taylor") ? 3 : 10);
  const [evalX, setEvalX] = useState(1);

  const isTaylor = preset.startsWith("taylor");
  const W = 420, H = 225, pad = 32;

  if (isTaylor) {
    const tf = {
      "taylor-exp": { name: "eˣ vs Maclaurin Pₙ(x)", xMin: -2.5, xMax: 2.5, yMin: -0.5, yMax: 8, f: Math.exp, p: (x: number, deg: number) => Array.from({ length: deg + 1 }, (_, k) => x ** k / fact(k)).reduce((a, b) => a + b, 0) },
      "taylor-sin": { name: "sin(x) vs Maclaurin Pₙ(x)", xMin: -5, xMax: 5, yMin: -2, yMax: 2, f: Math.sin, p: (x: number, deg: number) => Array.from({ length: deg + 1 }, (_, k) => (k % 2 === 1 ? ((-1) ** ((k - 1) / 2)) * x ** k / fact(k) : 0)).reduce((a, b) => a + b, 0) },
      "taylor-cos": { name: "cos(x) vs Maclaurin Pₙ(x)", xMin: -5, xMax: 5, yMin: -2, yMax: 2, f: Math.cos, p: (x: number, deg: number) => Array.from({ length: deg + 1 }, (_, k) => (k % 2 === 0 ? ((-1) ** (k / 2)) * x ** k / fact(k) : 0)).reduce((a, b) => a + b, 0) },
      "taylor-ln": { name: "ln(1 + x) vs Pₙ(x)  (|x| < 1)", xMin: -0.95, xMax: 1.5, yMin: -2.5, yMax: 1.5, f: (x: number) => Math.log(1 + x), p: (x: number, deg: number) => Array.from({ length: deg }, (_, i) => { const k = i + 1; return ((-1) ** (k - 1)) * x ** k / k; }).reduce((a, b) => a + b, 0) },
      "taylor-geom": { name: "1/(1 − x) vs Σ xᵏ  (|x| < 1)", xMin: -0.9, xMax: 0.9, yMin: -0.2, yMax: 6, f: (x: number) => 1 / (1 - x), p: (x: number, deg: number) => Array.from({ length: deg + 1 }, (_, k) => x ** k).reduce((a, b) => a + b, 0) },
    }[preset as "taylor-exp" | "taylor-sin" | "taylor-cos" | "taylor-ln" | "taylor-geom"];

    const X = (v: number) => pad + ((v - tf.xMin) / (tf.xMax - tf.xMin)) * (W - 2 * pad);
    const Y = (v: number) => H - pad - ((v - tf.yMin) / (tf.yMax - tf.yMin)) * (H - 2 * pad);
    const safeEval = Math.max(tf.xMin + 0.05, Math.min(tf.xMax - 0.05, evalX));
    const exactV = tf.f(safeEval), approxV = tf.p(safeEval, terms);

    return (
      <CalcLabFrame meta={lab} accent={ACCENT} accentSoft={SOFT} badge="Lab I · Laboratorium Taylor & Deret">
        {() => (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(["taylor-exp", "taylor-sin", "taylor-cos", "taylor-ln", "taylor-geom", "partial-sums"] as const).map((k) => (
                <button type="button" key={k} onClick={() => { setPreset(k); setEvalX(k === "taylor-ln" || k === "taylor-geom" ? 0.5 : 1); }}
                  className={"px-2.5 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (preset === k ? "bg-fuchsia-600 text-white border-fuchsia-600" : "bg-white text-muted border-line")}>
                  {k === "taylor-exp" ? "eˣ" : k === "taylor-sin" ? "sin x" : k === "taylor-cos" ? "cos x" : k === "taylor-ln" ? "ln(1+x)" : k === "taylor-geom" ? "1/(1−x)" : "Jumlah parsial"}
                </button>
              ))}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line select-none">
              <clipPath id="ser-clip"><rect x={pad} y={pad - 8} width={W - 2 * pad} height={H - 2 * pad + 8} /></clipPath>
              {tf.yMin <= 0 && tf.yMax >= 0 && <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.2} />}
              {tf.xMin <= 0 && tf.xMax >= 0 && <line x1={X(0)} x2={X(0)} y1={pad - 8} y2={H - pad} stroke="#94a3b8" strokeWidth={1.2} />}
              <g clipPath="url(#ser-clip)">
                {plotPath(tf.f, tf.xMin, tf.xMax, X, Y, tf.yMin, tf.yMax).map((d, i) => <path key={"f" + i} d={d} fill="none" stroke="#12203b" strokeWidth={2.4} />)}
                {plotPath((v) => tf.p(v, terms), tf.xMin, tf.xMax, X, Y, tf.yMin, tf.yMax).map((d, i) => <path key={"p" + i} d={d} fill="none" stroke={ACCENT} strokeWidth={2.4} strokeDasharray="6 3" />)}
                <circle cx={X(safeEval)} cy={Y(exactV)} r={4.5} fill="#16a34a" />
                <circle cx={X(safeEval)} cy={Y(approxV)} r={4.5} fill={ACCENT} />
              </g>
              <text x={pad + 4} y={18} className="fill-ink text-[11px] font-bold">{tf.name} · derajat n = {terms}</text>
            </svg>
            <div className="grid sm:grid-cols-2 gap-3 bg-white border border-line rounded-2xl p-3.5">
              <LabSlider label="Derajat polinomial n" value={terms} min={1} max={11} step={1} onChange={setTerms} accent={ACCENT} />
              <LabSlider label="Titik uji x" value={safeEval} min={tf.xMin + 0.05} max={tf.xMax - 0.05} step={0.1} onChange={setEvalX} accent="#16a34a" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <StatTile label={`P${terms}(x)`} value={cf(approxV, 4)} color={ACCENT} />
              <StatTile label="Eksak f(x)" value={cf(exactV, 4)} color="#16a34a" />
              <StatTile label="Galat |Rₙ|" value={Math.abs(exactV - approxV).toExponential(1)} color="#e11d48" />
            </div>
          </div>
        )}
      </CalcLabFrame>
    );
  }

  const isSeq = preset === "sequence";
  const vals = Array.from({ length: terms }, (_, idx) => {
    const k = idx + 1;
    if (isSeq) return 1 + (k % 2 === 0 ? 1 : -1) / k;
    let s = 0;
    for (let j = 1; j <= k; j++) s += (0.5) ** j;
    return s;
  });
  const limit = 1;
  const X = (k: number) => pad + ((k - 0.5) / Math.max(1, terms)) * (W - 2 * pad);
  const Y = (v: number) => H - pad - (v / 2.0) * (H - 2 * pad);

  return (
    <CalcLabFrame meta={lab} accent={ACCENT} accentSoft={SOFT} badge="Lab I · Barisan & Jumlah Parsial">
      {() => (
        <div className="space-y-3">
          <div className="flex gap-1.5">
            <button type="button" onClick={() => setPreset("sequence")} className={"px-3 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (isSeq ? "bg-fuchsia-600 text-white border-fuchsia-600" : "bg-white text-muted border-line")}>Barisan aₙ → 1</button>
            <button type="button" onClick={() => setPreset("partial-sums")} className={"px-3 h-7 rounded-lg text-[11.5px] font-bold border cursor-pointer " + (!isSeq ? "bg-fuchsia-600 text-white border-fuchsia-600" : "bg-white text-muted border-line")}>Jumlah parsial Σ(1/2)ᵏ</button>
            <button type="button" onClick={() => setPreset("taylor-exp")} className="px-3 h-7 rounded-lg text-[11.5px] font-bold border bg-white text-muted border-line cursor-pointer">Taylor Pₙ(x)</button>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white border border-line">
            <line x1={pad} x2={W - pad} y1={Y(limit)} y2={Y(limit)} stroke="#16a34a" strokeDasharray="5 4" strokeWidth={1.6} />
            <line x1={pad} x2={W - pad} y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth={1.3} />
            {vals.map((v, idx) => (
              <g key={idx}>
                <line x1={X(idx + 1)} x2={X(idx + 1)} y1={Y(0)} y2={Y(v)} stroke={ACCENT} strokeOpacity={0.35} strokeWidth={2} />
                <circle cx={X(idx + 1)} cy={Y(v)} r={4.5} fill={ACCENT} stroke="#fff" strokeWidth={1.2} />
              </g>
            ))}
            <text x={pad + 4} y={18} className="fill-ink text-[11px] font-bold">{isSeq ? "aₙ = 1 + (−1)ⁿ / n" : "Sₙ = Σₖ₌₁ⁿ (1/2)ᵏ"}</text>
            <text x={W - pad} y={Y(limit) - 6} textAnchor="end" className="fill-emerald-700 text-[10.5px] font-bold">Limit L = 1</text>
          </svg>
          <div className="bg-white border border-line rounded-2xl p-3.5">
            <LabSlider label="Jumlah suku N" value={terms} min={3} max={24} step={1} onChange={setTerms} accent={ACCENT} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <StatTile label={`Suku N = ${terms}`} value={cf(vals[vals.length - 1], 4)} color={ACCENT} />
            <StatTile label="Limit Eksak" value="1" color="#16a34a" />
            <StatTile label="Selisih |aₙ − L|" value={cf(Math.abs(vals[vals.length - 1] - limit), 4)} color="#e11d48" />
          </div>
        </div>
      )}
    </CalcLabFrame>
  );
}
