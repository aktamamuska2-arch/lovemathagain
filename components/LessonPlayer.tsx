"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Card, Question } from "@/lib/course/types";
import { generate } from "@/lib/course/skills";
import { conceptName } from "@/content/course";
import { addXp, completeLesson, getProgress, recordAnswer, scheduleConcepts, setResume, isMastered, toggleBookmark, useProgress } from "@/lib/progress";
import Icon from "./Icon";
import Rich, { RichInline } from "./Rich";
import { Blocks, FractionBar, NumberLine, WidgetView } from "./widgets";

type Step = Exclude<Card, { type: "practice" }> & { retry?: boolean };
type Mode = "lesson" | "review" | "practice";

const shuffle = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const parseNum = (s: string) => { const t = s.replace(/[\s, ]/g, "").replace("−", "-"); return t === "" || isNaN(+t) ? null : +t; };

interface Props {
  id: string; title: string; cards: Card[]; mode?: Mode;
  next?: { href: string; title: string } | null; exitHref?: string; concepts?: string[]; notes?: string;
}

export default function LessonPlayer({ id, title, cards, mode = "lesson", next, exitHref = "/learn/", concepts = [], notes }: Props) {
  const router = useRouter();
  // Expand practice cards into generated questions once, on the client.
  const [steps, setSteps] = useState<Step[] | null>(null);
  useEffect(() => {
    const out: Step[] = [];
    for (const c of cards) {
      if (c.type === "practice") generate(c.skill, c.count, c.level ?? 1).forEach((q) => out.push({ type: "question", q }));
      else out.push(c);
    }
    setSteps(out);
  }, [cards]);

  const [i, setI] = useState(0);
  const [resumed, setResumed] = useState(false);
  useEffect(() => {
    if (!steps || resumed || mode !== "lesson") return;
    const r = getProgress().resume;
    if (r && r.lesson === id && r.card > 0 && r.card < steps.length) setI(r.card);
    setResumed(true);
  }, [steps, resumed, id, mode]);
  useEffect(() => { if (steps && mode === "lesson" && resumed) setResume(id, i); }, [i, steps, resumed, id, mode]);

  const stats = useRef({ right: 0, total: 0, xp: 0, byConcept: {} as Record<string, { right: number; total: number }> });
  const savedAnswers = useRef<Record<number, { answer: unknown; result: { ok: boolean; why?: string } }>>({});
  const [done, setDone] = useState(false);

  const extra = mode === "lesson" ? { lessonId: id, notes } : {};
  if (!steps) return <Shell title={title} exitHref={exitHref} pct={0} {...extra}><div className="h-64" /></Shell>;
  if (done) return <Finish title={title} mode={mode} stats={stats.current} next={next} exitHref={exitHref} concepts={concepts} />;

  const step = steps[i];
  const isQuestion = step.type === "question" || (step.type === "apply" && !!step.q);
  const goBack = i > 0 ? () => { setI(i - 1); window.scrollTo({ top: 0 }); } : undefined;
  const advance = () => {
    if (i + 1 < steps.length) { setI(i + 1); window.scrollTo({ top: 0 }); return; }
    // Finished.
    const s = stats.current;
    const acc = s.total ? s.right / s.total : 1;
    const xp = (mode === "lesson" ? 10 : 5) + s.xp;
    s.xp = xp;
    addXp(xp);
    scheduleConcepts(Object.keys(s.byConcept).length ? s.byConcept : Object.fromEntries(concepts.map((c) => [c, { right: 1, total: 1 }])));
    if (mode === "lesson") completeLesson(id, Math.round(acc * 100));
    setDone(true);
  };
  const onAnswered = (q: Question, correct: boolean, answer: unknown, result: { ok: boolean; why?: string }) => {
    if (savedAnswers.current[i]) return;
    savedAnswers.current[i] = { answer, result };
    const st = steps[i];
    if (!st.retry) {
      const s = stats.current; s.total++; if (correct) { s.right++; s.xp += 1; }
      const c = q.concept ?? concepts[0];
      if (c) { s.byConcept[c] = s.byConcept[c] ?? { right: 0, total: 0 }; s.byConcept[c].total++; if (correct) s.byConcept[c].right++; }
      recordAnswer(c, correct);
    }
    // A missed question comes back at the end, like a flashcard.
    if (!correct && !st.retry) setSteps([...steps, { ...(st as Step), retry: true }]);
  };

  return (
    <Shell title={title} exitHref={exitHref} pct={(i / steps.length) * 100} {...extra}>
      <div key={i} className="animate-[rise_.3s_ease-out]">
        {isQuestion
          ? <QuestionStep step={step} saved={savedAnswers.current[i]} onAnswered={onAnswered} onBack={goBack} onContinue={advance} />
          : <ContentStep step={step} onBack={goBack} onContinue={advance} />}
      </div>
    </Shell>
  );
}

function Shell({ title, exitHref, pct, children, lessonId, notes }: { title: string; exitHref: string; pct: number; children: React.ReactNode; lessonId?: string; notes?: string }) {
  const p = useProgress(); const saved = !!lessonId && p.bookmarks.includes(lessonId);
  return (
    <div className="min-h-dvh bg-canvas flex flex-col">
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b-2 border-line">
        <div className="max-w-2xl mx-auto px-3 sm:px-6 h-16 flex items-center gap-3.5">
          <Link href={exitHref} aria-label="Keluar dari pelajaran" className="size-10 grid place-items-center rounded-xl hover:bg-soft text-muted hover:text-ink transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
          </Link>
          <div className="flex-1 h-3.5 rounded-full bg-soft overflow-hidden p-0.5" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={`Progres ${title}`}>
            <div className="h-full bg-ok rounded-full transition-[width] duration-500 relative overflow-hidden" style={{ width: `${Math.max(4, pct)}%` }}>
              <span className="absolute inset-x-1.5 top-0.5 h-1 rounded-full bg-white/35" aria-hidden />
            </div>
          </div>
          {notes && <Link href={notes} className="hidden sm:inline text-sm font-bold text-brand hover:underline underline-offset-4 whitespace-nowrap">Catatan</Link>}
          {lessonId && (
            <button onClick={() => toggleBookmark(lessonId)} aria-pressed={saved} aria-label={saved ? "Hapus simpanan" : "Simpan pelajaran ini"}
              className={"size-10 grid place-items-center rounded-xl hover:bg-soft transition-colors cursor-pointer " + (saved ? "text-gold" : "text-muted")}>
              <Icon name="bookmark" fill={saved} className="size-5" />
            </button>
          )}
        </div>
      </header>
      <main className="flex-1 w-full max-w-2xl mx-auto px-5 sm:px-6 pt-8 pb-48">{children}</main>
    </div>
  );
}

function BottomBar({ children, tone }: { children: React.ReactNode; tone?: "ok" | "bad" }) {
  // Rendered into <body> so the card's entry animation (a CSS transform) can't move it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div className={"fixed inset-x-0 bottom-0 z-20 border-t-2 " + (tone === "ok" ? "bg-ok-soft border-ok/30" : tone === "bad" ? "bg-bad-soft border-bad/30" : "bg-white border-line")}>
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-4 sm:py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">{children}</div>
    </div>,
    document.body,
  );
}

const LABEL: Record<string, string> = { discover: "Temukan", explain: "Pahami", explore: "Visualisasikan", example: "Contoh soal", apply: "Terapkan", continue: "Berikutnya" };
const LABEL_COLOR: Record<string, string> = { discover: "text-violet", explain: "text-brand", explore: "text-sky", example: "text-gold-dark", apply: "text-ok-dark", continue: "text-ok-dark" };

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="btn-ghost gap-1.5 sm:min-w-32" onClick={onClick}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M15 18l-6-6 6-6" />
      </svg>
      Mundur
    </button>
  );
}

function ContentStep({ step, onBack, onContinue }: { step: Step; onBack?: () => void; onContinue: () => void }) {
  const [shown, setShown] = useState(1);
  const ref = useRef<HTMLButtonElement>(null);
  const exampleDone = step.type !== "example" || shown >= step.steps.length;
  useEffect(() => { ref.current?.focus(); }, [shown]);
  if (step.type === "question") return null;
  return (
    <div className="card p-6 sm:p-8">
      <p className={"text-[13px] font-extrabold mb-2 " + (LABEL_COLOR[step.type] ?? "text-brand")}>{LABEL[step.type]}</p>
      {"title" in step && step.title && <h1 className="text-[28px] sm:text-[34px] leading-tight mb-5 text-ink"><RichInline text={step.title} /></h1>}
      {step.type === "example" ? (
        <div className="space-y-5">
          <div className="rounded-2xl bg-brand-soft border-2 border-brand/20 p-5 text-lg font-medium text-ink"><Rich text={step.problem} /></div>
          {step.widget && <div className="rounded-2xl bg-canvas border-2 border-line p-5"><WidgetView w={step.widget} /></div>}
          <ol className="space-y-3.5">
            {step.steps.slice(0, shown).map((s, k) => (
              <li key={k} className="flex gap-3.5 animate-[rise_.3s_ease-out]">
                <span className="shrink-0 size-8 rounded-xl bg-brand text-white text-sm font-extrabold grid place-items-center shadow-[0_2px_0_var(--color-brand-dark)]">{k + 1}</span>
                <div className="pt-0.5 text-[17px] text-ink/90"><Rich text={s} /></div>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div className="space-y-5">
          <Rich text={step.body} className="text-[17px] sm:text-[18px] text-ink/85" />
          {"widget" in step && step.widget && <div className="rounded-2xl bg-canvas border-2 border-line p-4 sm:p-6"><WidgetView w={step.widget} /></div>}
          {step.type === "explore" && step.caption && <p className="text-sm font-medium text-muted text-center">{step.caption}</p>}
        </div>
      )}
      <BottomBar>
        <div className={"flex items-center gap-3 " + (onBack ? "justify-between" : "justify-end")}>
          {onBack && <BackButton onClick={onBack} />}
          {exampleDone
            ? <button ref={ref} className={"btn-ok sm:min-w-44 " + (onBack ? "flex-1 sm:flex-none" : "w-full sm:w-auto")} onClick={onContinue}>Lanjut</button>
            : <button ref={ref} className={"btn-primary sm:min-w-44 " + (onBack ? "flex-1 sm:flex-none" : "w-full sm:w-auto")} onClick={() => setShown(shown + 1)}>Langkah berikutnya</button>}
        </div>
      </BottomBar>
    </div>
  );
}

function QuestionStep({ step, saved, onAnswered, onBack, onContinue }: { step: Step; saved?: { answer: unknown; result: { ok: boolean; why?: string } }; onAnswered: (q: Question, ok: boolean, answer: unknown, result: { ok: boolean; why?: string }) => void; onBack?: () => void; onContinue: () => void }) {
  const q = (step.type === "question" ? step.q : step.type === "apply" ? step.q : undefined)!;
  const [answer, setAnswer] = useState<unknown>(saved ? saved.answer : null);
  const [result, setResult] = useState<null | { ok: boolean; why?: string }>(saved ? saved.result : null);
  const [hint, setHint] = useState(false);
  const ready = isReady(q, answer);
  const check = () => {
    if (!ready || result) return;
    const r = grade(q, answer); setResult(r); onAnswered(q, r.ok, answer, r);
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Enter") { e.preventDefault(); if (result) onContinue(); else check(); } };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });
  return (
    <div className="card p-6 sm:p-8">
      {step.type === "apply" && (
        <>
          <p className="text-[13px] font-extrabold text-ok-dark mb-2">Terapkan</p>
          <h1 className="text-[28px] sm:text-[34px] leading-tight mb-4 text-ink"><RichInline text={step.title} /></h1>
          <Rich text={step.body} className="text-[17px] text-ink/85 mb-5" />
        </>
      )}
      {step.retry && <p className="text-[13px] font-extrabold text-gold-dark mb-3">Ayo coba soal ini lagi</p>}
      <div className="font-display text-[22px] sm:text-[26px] font-bold tracking-tight leading-snug mb-6 text-ink"><Rich text={q.prompt} /></div>
      {q.widget && <div className="rounded-2xl bg-canvas border-2 border-line p-4 sm:p-6 mb-6"><WidgetView w={q.widget} /></div>}
      <div className={result && !result.ok ? "animate-[shake_.4s]" : ""}>
        <AnswerInput q={q} value={answer} onChange={setAnswer} locked={!!result} onSubmit={check} />
      </div>
      {q.hint && !result && (
        <div className="mt-5">
          {hint ? <div className="rounded-2xl bg-amber-soft border-2 border-amber/30 p-4 text-[15px] text-ink flex gap-3"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" className="shrink-0 mt-0.5" aria-hidden><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></svg><span><RichInline text={q.hint} /></span></div>
            : <button className="text-brand hover:underline underline-offset-4 font-bold text-sm cursor-pointer" onClick={() => setHint(true)}>Butuh petunjuk?</button>}
        </div>
      )}
      <BottomBar tone={result ? (result.ok ? "ok" : "bad") : undefined}>
        {result ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1 min-w-0 animate-[rise_.25s_ease-out]">
              <div className="flex items-center gap-3 mb-1.5">
                <span className={"size-9 rounded-full grid place-items-center shrink-0 " + (result.ok ? "bg-ok shadow-[0_3px_0_var(--color-ok-dark)]" : "bg-bad shadow-[0_3px_0_var(--color-bad-dark)]")}>
                  {result.ok ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5 10 17 19 7" /></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>}
                </span>
                <p className={"font-display text-2xl font-extrabold " + (result.ok ? "text-ok-dark" : "text-bad-dark")}>{result.ok ? pickPraise() : "Belum tepat"}</p>
                {result.ok && !step.retry && <span className="ml-auto text-[14px] font-extrabold text-ok-dark tabular-nums">+1 XP</span>}
              </div>
              {!result.ok && result.why && <div className="text-[15px] font-semibold mb-1 text-bad-dark"><RichInline text={result.why} /></div>}
              {!result.ok && <div className="text-[15px] font-semibold text-ink mb-1">Jawaban: <RichInline text={answerText(q)} /></div>}
              <div className="text-[15px] text-ink/75"><Rich text={q.explain} /></div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {onBack && <BackButton onClick={onBack} />}
              <button autoFocus className={(result.ok ? "btn-ok" : "btn-bad") + " sm:min-w-36 " + (onBack ? "flex-1 sm:flex-none" : "w-full sm:w-auto")} onClick={onContinue}>Lanjut</button>
            </div>
          </div>
        ) : (
          <div className={"flex items-center gap-3 " + (onBack ? "justify-between" : "justify-end")}>
            {onBack && <BackButton onClick={onBack} />}
            <button className={"btn-ok sm:min-w-44 " + (onBack ? "flex-1 sm:flex-none" : "w-full sm:w-auto")} disabled={!ready} onClick={check}>Periksa jawaban</button>
          </div>
        )}
      </BottomBar>
    </div>
  );
}

const PRAISE = ["Keren sekali!", "Benar!", "Tepat sekali!", "Mantap!", "Kamu berhasil!"];
const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

/* ---------------- answers ---------------- */

function blanks(template: string) { return [...template.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]); }

function isReady(q: Question, a: unknown): boolean {
  switch (q.kind) {
    case "mcq": return typeof a === "number";
    case "numeric": return typeof a === "string" && parseNum(a) !== null;
    case "fill": { const b = blanks(q.template); return Array.isArray(a) && b.every((_, k) => typeof a[k] === "string" && a[k].trim() !== ""); }
    case "order": return Array.isArray(a) && a.length === q.items.length;
    case "match": return !!a && Object.keys(a as object).length === q.pairs.length;
    case "place": case "build": return typeof a === "number";
    case "shade": return Array.isArray(a) && a.some(Boolean);
  }
}

function grade(q: Question, a: unknown): { ok: boolean; why?: string } {
  switch (q.kind) {
    case "mcq": { const opt = q.options[a as number]; return { ok: !!opt.correct, why: opt.why }; }
    case "numeric": {
      const v = parseNum(a as string)!; const ok = Math.abs(v - q.answer) <= (q.tolerance ?? 1e-9);
      return { ok, why: ok ? undefined : q.mistakes?.find((m) => Math.abs(m.value - v) < 1e-9)?.why };
    }
    case "fill": {
      const want = blanks(q.template); const got = a as string[];
      const ok = want.every((w, k) => { const gn = parseNum(got[k]), wn = parseNum(w); return gn !== null && wn !== null ? Math.abs(gn - wn) < 1e-9 : got[k].trim().toLowerCase() === w.trim().toLowerCase(); });
      return { ok };
    }
    case "order": return { ok: (a as string[]).every((x, k) => x === q.items[k]) };
    case "match": { const m = a as Record<string, string>; const ok = q.pairs.every(([l, r]) => m[l] === r); return { ok, why: ok ? undefined : "Beberapa pasangan belum cocok. Pasangan yang benar ditampilkan di bawah." }; }
    case "place": { const ok = Math.abs((a as number) - q.answer) <= (q.tolerance ?? (q.step ?? 1) / 2); return { ok, why: ok ? undefined : `Kamu meletakkannya di ${a}.` }; }
    case "build": { const ok = a === q.answer; return { ok, why: ok ? undefined : `Balokmu bernilai ${a}.` }; }
    case "shade": { const k = (a as boolean[]).filter(Boolean).length; const ok = k === q.answer; return { ok, why: ok ? undefined : `Kamu mengarsir ${k} bagian.` }; }
  }
}

function answerText(q: Question): string {
  switch (q.kind) {
    case "mcq": return q.options.filter((o) => o.correct).map((o) => o.text).join(" atau ");
    case "numeric": return `$${q.answer}$${q.unit ? " " + q.unit : ""}`;
    case "fill": return q.template.replace(/\{([^}]+)\}/g, (_, v: string) => `**${/^\d{5,}$/.test(v) ? v.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : v}**`);
    case "order": return q.items.join(", ");
    case "match": return q.pairs.map(([l, r]) => `${l} → ${r}`).join("; ");
    case "place": case "build": case "shade": return `$${q.answer}$`;
  }
}

function AnswerInput({ q, value, onChange, locked, onSubmit }: { q: Question; value: unknown; onChange: (v: unknown) => void; locked: boolean; onSubmit: () => void }) {
  // Shuffle once per question.
  const order = useMemo(() => q.kind === "mcq" && q.shuffle ? shuffle(q.options.map((_, k) => k)) : q.kind === "mcq" ? q.options.map((_, k) => k) : [], [q]);
  const bank = useMemo(() => q.kind === "order" ? shuffle(q.items) : q.kind === "match" ? shuffle(q.pairs.map((p) => p[1])) : [], [q]);
  const [sel, setSel] = useState<string | null>(null);
  const [shade, setShade] = useState<boolean[]>(() => q.kind === "shade" ? Array(q.parts).fill(false) : []);

  switch (q.kind) {
    case "mcq": {
      const chosen = value as number | null;
      return (
        <div className="grid gap-3">
          {order.map((oi, k) => {
            const o = q.options[oi]; const on = chosen === oi;
            const tone = locked
              ? (o.correct
                ? "border-ok bg-ok-soft text-ok-dark shadow-[0_3px_0_#86efac]"
                : on
                  ? "border-bad bg-bad-soft text-bad-dark shadow-[0_3px_0_#fca5a5]"
                  : "border-line bg-white text-muted opacity-60")
              : on
                ? "border-brand bg-brand-soft text-brand shadow-[0_3px_0_#93c5fd]"
                : "border-line hover:border-brand/50 hover:bg-soft/60 bg-white shadow-[0_3px_0_#e2e8f0]";
            const badge = locked
              ? (o.correct ? "bg-ok text-white" : on ? "bg-bad text-white" : "bg-soft text-muted")
              : on ? "bg-brand text-white" : "bg-soft text-muted";
            return (
              <button key={k} disabled={locked} onClick={() => onChange(oi)}
                className={"text-left flex items-center gap-4 rounded-2xl border-2 px-5 min-h-[62px] py-3 text-[17px] font-bold transition-all cursor-pointer active:translate-y-0.5 " + tone}>
                <span className={"shrink-0 size-8 rounded-xl text-[13px] font-extrabold grid place-items-center transition-colors " + badge}>{String.fromCharCode(65 + k)}</span>
                <span className="min-w-0"><RichInline text={o.text} /></span>
              </button>
            );
          })}
        </div>
      );
    }
    case "numeric":
      return (
        <div className="flex items-center gap-3">
          {/* Phone decimal keypads often have no minus key. */}
          <button type="button" disabled={locked} aria-label="Ubah tanda positif atau negatif"
            onClick={() => { const v = ((value as string) ?? "").trim(); onChange(/^[-−]/.test(v) ? v.replace(/^[-−]\s*/, "") : "−" + v); }}
            className="shrink-0 h-16 w-14 rounded-2xl border-2 border-line text-2xl font-semibold text-muted hover:border-ink hover:text-ink disabled:opacity-40">±</button>
          <input autoFocus inputMode="decimal" disabled={locked} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); onSubmit(); } }}
            aria-label="Jawabanmu" placeholder="Ketik jawabanmu"
            className="w-full h-16 rounded-2xl border-2 border-line focus:border-ink outline-none px-5 text-2xl font-semibold tabular-nums bg-white placeholder:text-[#C4C4C8] placeholder:font-normal" />
          {q.unit && <span className="text-xl text-muted">{q.unit}</span>}
        </div>
      );
    case "fill": {
      const parts = q.template.split(/(\{[^}]+\})/); const vals = (value as string[]) ?? []; let b = -1;
      return (
        <div className="text-2xl leading-loose flex flex-wrap items-center gap-x-2 gap-y-3">
          {parts.map((p, k) => {
            if (!p.startsWith("{")) return <span key={k}><RichInline text={p} /></span>;
            const idx = ++b;
            return <input key={k} inputMode="decimal" disabled={locked} aria-label={`Isian ${idx + 1}`} value={vals[idx] ?? ""} autoFocus={idx === 0}
              onChange={(e) => { const nv = [...vals]; nv[idx] = e.target.value; onChange(nv); }}
              className="w-28 h-12 rounded-xl border-2 border-line focus:border-ink outline-none px-3 text-xl font-semibold text-center tabular-nums" />;
          })}
        </div>
      );
    }
    case "order": {
      const picked = (value as string[]) ?? [];
      const left = [...bank]; picked.forEach((p) => left.splice(left.indexOf(p), 1));
      return (
        <div className="space-y-4">
          {q.label && <p className="text-sm text-muted">{q.label[0]} → {q.label[1]}</p>}
          <div className="min-h-16 rounded-2xl border-2 border-dashed border-line p-2 flex flex-wrap gap-2">
            {picked.map((p, k) => <button key={k} disabled={locked} onClick={() => onChange(picked.filter((_, j) => j !== k))} className="btn-ghost h-11 px-4"><RichInline text={p} /></button>)}
            {!picked.length && <span className="text-muted text-sm p-2">Ketuk item secara berurutan</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {left.map((p, k) => <button key={k} disabled={locked} onClick={() => onChange([...picked, p])} className="btn-ghost h-11 px-4"><RichInline text={p} /></button>)}
          </div>
        </div>
      );
    }
    case "match": {
      const m = (value as Record<string, string>) ?? {};
      const used = new Set(Object.values(m));
      return (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            {q.pairs.map(([l]) => (
              <button key={l} disabled={locked} onClick={() => setSel(l)}
                className={"w-full text-left rounded-2xl border-2 px-4 py-3 " + (sel === l ? "border-brand bg-brand-soft" : m[l] ? "border-ok/40 bg-ok-soft" : "border-line")}>
                <RichInline text={l} />{m[l] && <span className="block text-sm text-muted">→ <RichInline text={m[l]} /></span>}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {bank.map((r) => (
              <button key={r} disabled={locked || !sel} onClick={() => { if (!sel) return; const nm = { ...m }; for (const k of Object.keys(nm)) if (nm[k] === r) delete nm[k]; nm[sel] = r; onChange(nm); setSel(null); }}
                className={"w-full text-left rounded-2xl border-2 px-4 py-3 disabled:opacity-60 " + (used.has(r) ? "border-line bg-soft text-muted" : "border-line hover:bg-soft")}>
                <RichInline text={r} />
              </button>
            ))}
          </div>
          <p className="col-span-2 text-sm text-muted">Ketuk satu item di kiri, lalu pasangannya di kanan.</p>
        </div>
      );
    }
    case "place":
      return <div className="card p-4"><NumberLine min={q.min} max={q.max} step={q.step} labelEvery={q.labelEvery} value={(value as number) ?? null} start={q.min} onChange={locked ? undefined : (v) => onChange(v)} points={locked ? [q.answer] : []} /><p className="text-center text-sm text-muted mt-1">Geser di sepanjang garis, atau ketuk satu titik.</p></div>;
    case "build":
      return <div className="card p-4"><Blocks value={(value as number) ?? 0} onChange={locked ? undefined : (v) => onChange(v)} /></div>;
    case "shade":
      return <div className="card p-4"><FractionBar parts={q.parts} shaded={shade} onToggle={locked ? undefined : (k) => { const ns = [...shade]; ns[k] = !ns[k]; setShade(ns); onChange(ns); }} /></div>;
  }
}

/* ---------------- finish ---------------- */

function Finish({ title, mode, stats, next, exitHref, concepts }: { title: string; mode: Mode; stats: { right: number; total: number; xp: number }; next?: { href: string; title: string } | null; exitHref: string; concepts: string[] }) {
  const p = useProgress();
  const acc = stats.total ? Math.round((stats.right / stats.total) * 100) : 100;
  return (
    <main className="min-h-dvh bg-canvas grid place-items-center px-5 py-10">
      <div className="card w-full max-w-md p-7 sm:p-8 text-center space-y-6 animate-[rise_.4s_ease-out]">
        <div className="mx-auto size-24 rounded-3xl bg-ok grid place-items-center animate-[pop_.45s_ease-out] shadow-[0_6px_0_var(--color-ok-dark)]" aria-hidden>
          <Icon name="star" fill className="size-12 text-white" />
        </div>
        <div>
          <p className="text-[13px] font-extrabold text-ok-dark">{mode === "lesson" ? "Pelajaran selesai" : mode === "review" ? "Ulasan selesai" : "Latihan selesai"}</p>
          <h1 className="text-[32px] leading-tight mt-1 text-ink">{acc >= 90 ? "Luar biasa!" : acc >= 60 ? "Kerja bagus!" : "Usaha yang hebat!"}</h1>
          <p className="text-muted mt-1 font-medium"><RichInline text={title} /></p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          <Stat label="XP didapat" value={`+${stats.xp}`} bg="bg-gold-soft" border="border-gold/30" color="text-gold-dark" />
          <Stat label="Akurasi" value={`${acc}%`} bg="bg-brand-soft" border="border-brand/30" color="text-brand" />
          <Stat label="Beruntun" value={`${p.streak.count}`} bg="bg-ok-soft" border="border-ok/30" color="text-ok-dark" />
        </div>
        {concepts.length > 0 && (
          <div className="rounded-2xl bg-canvas border-2 border-line p-4 text-left space-y-3.5">
            <p className="text-[13px] font-extrabold text-ink">Kemampuan yang dilatih</p>
            {concepts.map((c) => {
              const s = p.concepts[c]; const pct = Math.round((s?.score ?? 0) * 100);
              return (
                <div key={c}>
                  <div className="flex justify-between text-[13px] font-bold"><span>{conceptName(c)}</span><span className={isMastered(s) ? "text-ok-dark" : "text-muted"}>{isMastered(s) ? "Dikuasai ✓" : `${pct}%`}</span></div>
                  <div className="h-2.5 rounded-full bg-soft mt-1.5 overflow-hidden"><div className="h-full rounded-full bg-ok transition-[width] duration-700" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
        )}
        <div className="flex flex-col gap-3">
          {next ? <Link href={next.href} className="btn-ok w-full">Berikutnya: <RichInline text={next.title} /></Link> : null}
          <Link href={exitHref} className={next ? "btn-ghost w-full" : "btn-ok w-full"}>Kembali ke jalur</Link>
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value, bg, border, color }: { label: string; value: string; bg: string; border: string; color: string }) {
  return (
    <div className={`rounded-2xl border-2 py-3.5 px-2 ${bg} ${border}`}>
      <div className={`font-display text-2xl font-extrabold tabular-nums ${color}`}>{value}</div>
      <div className="text-[11px] font-bold text-muted mt-0.5">{label}</div>
    </div>
  );
}
