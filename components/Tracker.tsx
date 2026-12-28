"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { KIND_LABEL, TASKS, isoDate, layout, parseDate, type Step } from "@/lib/plan";

interface Props { seq: Step[]; phases: { name: string; short: string }[]; defaultStart: string; total: number }

const DONE_KEY = "lma-done";
const START_KEY = "lma-start";
const ISO = /^\d{4}-\d{2}-\d{2}$/;

const fmt = (s: string, o: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) =>
  parseDate(s).toLocaleDateString("id-ID", o);
const longDate = (s: string) => fmt(s, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Tracker({ seq, phases, defaultStart, total }: Props) {
  const [start, setStart] = useState(defaultStart);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [today, setToday] = useState<string | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [phaseFilter, setPhaseFilter] = useState<number | null>(null);
  const [q, setQ] = useState("");

  // Load saved progress after the first render so the static HTML stays the same for everyone.
  useEffect(() => {
    setToday(isoDate(new Date()));
    try {
      const s = localStorage.getItem(START_KEY);
      if (s && ISO.test(s)) setStart(s);
      const d = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
      if (Array.isArray(d)) setDone(new Set(d.filter((n) => Number.isInteger(n))));
    } catch { /* storage unavailable: start fresh */ }
  }, []);

  const days = useMemo(() => layout(seq, start, total), [seq, start, total]);
  const now = today ?? days[0].date;
  const before = now < days[0].date, after = now > days[days.length - 1].date;
  let tIdx = days.findIndex((d) => d.date === now);
  if (tIdx < 0) tIdx = before ? 0 : days.length - 1;
  const cur = sel ?? tIdx;
  const day = days[cur];
  const phase = phaseFilter ?? days[tIdx].phase;
  const open = (_i: number) => true;

  const save = (next: Set<number>) => {
    setDone(next);
    try { localStorage.setItem(DONE_KEY, JSON.stringify([...next])); } catch { /* ignore */ }
  };
  const toggle = (n: number) => {
    if (!open(n - 1)) return;
    const next = new Set(done);
    if (next.has(n)) next.delete(n); else next.add(n);
    save(next);
  };
  const changeStart = (v: string) => {
    if (!ISO.test(v)) return;
    setStart(v); setSel(null);
    try { localStorage.setItem(START_KEY, v); } catch { /* ignore */ }
  };
  const go = (i: number) => setSel(Math.max(0, Math.min(days.length - 1, i)));

  // Streaks
  let streak = 0;
  if (!before) { let i = tIdx; if (!done.has(days[i].n)) i--; while (i >= 0 && done.has(days[i].n)) { streak++; i--; } }
  let best = 0, run = 0;
  for (const d of days) { if (done.has(d.n)) { run++; best = Math.max(best, run); } else run = 0; }
  const pDays = days.filter((d) => d.phase === days[tIdx].phase);
  const pDone = pDays.filter((d) => done.has(d.n)).length;

  // Month grid
  const months = useMemo(() => {
    const m = new Map<string, number[]>();
    days.forEach((d, i) => { const k = d.date.slice(0, 7); if (!m.has(k)) m.set(k, []); m.get(k)!.push(i); });
    return [...m.entries()];
  }, [days]);

  const query = q.trim().toLowerCase();
  const rows = query
    ? days.filter((d) => d.kind !== "review" && (d.title + " " + d.unit).toLowerCase().includes(query))
    : days.filter((d) => d.phase === phase);
  const phaseRange = (pi: number) => {
    const ds = days.filter((d) => d.phase === pi && d.kind !== "review");
    return ds.length ? `${fmt(ds[0].date, { day: "numeric", month: "short", year: "numeric" })} sampai ${fmt(ds[ds.length - 1].date, { day: "numeric", month: "short", year: "numeric" })}` : "";
  };

  const isDone = done.has(day.n), isToday = cur === tIdx && !before && !after;
  const daysToGo = Math.round((parseDate(days[0].date).getTime() - parseDate(now).getTime()) / 864e5);

  return (
    <>
      <section className="wrap hero">
        <h1>Matematika setiap pagi</h1>
        <p className="muted" style={{ fontSize: 17, margin: 0 }}>
          730 hari sejak {longDate(start)}. Tiga puluh menit sehari, dari berhitung hingga matematika awal kuliah fisika.
        </p>
        <p className="startrow">
          <label htmlFor="start">Tanggal mulai</label>
          <input type="date" id="start" value={start} onChange={(e) => changeStart(e.target.value)} />
          <span className="muted small">Mulai di lain hari? Ubah tanggalnya dan seluruh rencana ikut bergeser.</span>
        </p>

        <div className="top">
          <article className="card page" aria-live="polite">
            <div className="meta">
              {before && cur === 0 ? <b>Mulai dalam {daysToGo} hari</b> : isToday ? <b>Hari ini</b> : null}
              <span>Hari {day.n} dari {total}</span><span>{longDate(day.date)}</span>
            </div>
            <div className="meta" style={{ marginTop: 4 }}>
              <span>Tahap {day.phase + 1}: {phases[day.phase].name}</span><span>{day.unit}</span><span>{KIND_LABEL[day.kind]}</span>
            </div>
            <h2>{day.title}</h2>
            <p className="task">{TASKS[day.kind]}</p>
            {day.kind !== "review" && (
              <ul className="routine">
                <li><b>5 menit</b>Pemanasan: satu soal dari kemarin</li>
                <li><b>15 menit</b>Belajar dan salin contoh</li>
                <li><b>10 menit</b>Latihan, periksa, perbaiki</li>
              </ul>
            )}
            <div className="row">
              {day.href && <Link className="btn go" href={day.href}>Buka pelajaran →</Link>}
              <button className={"go" + (isDone ? " on" : "")} style={day.href ? { background: "transparent", color: "var(--blue)" } : undefined}
                onClick={() => toggle(day.n)} disabled={!open(cur)}>
                {isDone ? "✓ Selesai — batal" : "Tandai selesai"}
              </button>
              <button onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="Hari sebelumnya">‹ Sebelumnya</button>
              <button onClick={() => go(cur + 1)} disabled={cur === days.length - 1} aria-label="Hari berikutnya">Berikutnya ›</button>
              {cur !== tIdx && <button onClick={() => setSel(null)}>Kembali ke hari ini</button>}
            </div>
          </article>

          <aside className="stats">
            <div className="card">
              <div className="big">{streak}</div>
              <div className="muted small">hari beruntun</div>
              <p className="muted small" style={{ margin: "8px 0 0" }}>
                {best ? `Rekor terbaik: ${best} hari` : `Kotak pertamamu dimulai pada ${fmt(start, { day: "numeric", month: "long" })}.`}
              </p>
            </div>
            <div className="card">
              <div className="muted small">Hari selesai</div>
              <div className="big" style={{ fontSize: 44 }}>{done.size} / {total}</div>
              <div className="bar"><i style={{ width: `${(done.size / total) * 100}%` }} /></div>
              <div className="muted small">Tahap {days[tIdx].phase + 1} ({phases[days[tIdx].phase].short}): {pDone} dari {pDays.length} hari</div>
            </div>
          </aside>
        </div>
      </section>

      <section className="wrap">
        <h2>Dua tahun, satu kotak per hari</h2>
        <div className="card months">
          {months.map(([m, idx]) => (
            <div className="mo" key={m}>
              <span>{fmt(m + "-01", { month: "short" }).slice(0, 3)} ’{m.slice(2, 4)}</span>
              <div className="cells">
                {idx.map((i) => {
                  const d = days[i];
                  const cls = ["c", d.kind === "review" ? "sun" : "", done.has(d.n) ? "done" : d.date < now ? "miss" : "",
                    i === tIdx && !before && !after ? "today" : "", i === cur ? "sel" : ""].join(" ");
                  return (
                    <button key={i} className={cls} style={{ gridColumn: +d.date.slice(8) }} onClick={() => go(i)}
                      title={`Hari ${d.n} · ${fmt(d.date)} · ${d.title}`}
                      aria-label={`Hari ${d.n}, ${fmt(d.date)}: ${d.title}${done.has(d.n) ? ", selesai" : ""}`} />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="key">
          <span><i style={{ background: "var(--blue)", borderColor: "var(--blue)" }} />Selesai</span>
          <span><i style={{ background: "var(--miss)", borderColor: "transparent" }} />Terlewat</span>
          <span><i style={{ background: "var(--pale)" }} />Ulasan Minggu</span>
          <span><i style={{ outline: "2px solid var(--red)" }} />Hari ini</span>
          <span>Ketuk kotak untuk membuka hari tersebut. Progres disimpan di browser ini.</span>
        </div>
      </section>

      <section className="wrap">
        <h2>Rencana lengkap</h2>
        <div className="chips" role="toolbar" aria-label="Tahap">
          {phases.map((p, i) => (
            <button key={i} aria-pressed={!query && i === phase} onClick={() => { setPhaseFilter(i); setQ(""); }}>{i + 1}. {p.short}</button>
          ))}
        </div>
        <div className="row">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari topik, mis. quadratic" aria-label="Cari di rencana" />
          <button onClick={() => { setPhaseFilter(null); setQ(""); setSel(null); }}>Lompat ke hari ini</button>
        </div>
        <p className="muted small" style={{ margin: "14px 0 0" }}>
          {query ? `${rows.length} hari cocok dengan “${q.trim()}”` : `Tahap ${phase + 1}: ${phases[phase].name} · ${phaseRange(phase)}`}
        </p>
        <div className="list">
          {rows.length ? rows.map((d) => {
            const i = d.n - 1;
            return (
              <div key={d.n} className={`item${d.kind === "review" ? " rev" : ""}${i === tIdx && !before ? " is-today" : ""}`} onClick={() => go(i)}>
                <input type="checkbox" checked={done.has(d.n)} disabled={!open(i)} aria-label={`Tandai hari ${d.n} selesai`}
                  onClick={(e) => e.stopPropagation()} onChange={() => toggle(d.n)} />
                <span className="d">{fmt(d.date)}</span>
                <span className="n">Hari {d.n}</span>
                <span className="t">
                  {d.href ? <Link href={d.href} onClick={(e) => e.stopPropagation()}>{d.title}</Link> : d.title}
                  <span className="u">{d.unit} · {KIND_LABEL[d.kind]}</span>
                </span>
              </div>
            );
          }) : <p style={{ padding: 14, margin: 0 }}>Tidak ada yang cocok. Coba kata yang lebih singkat.</p>}
        </div>
      </section>
    </>
  );
}
