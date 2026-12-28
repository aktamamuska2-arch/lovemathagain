"use client";
import Link from "next/link";
import { useState } from "react";
import { LESSONS, conceptName } from "@/content/course";
import { isMastered, replaceProgress, resetProgress, setGoal, useHydrated, useProgress, fresh, type Progress } from "@/lib/progress";
import { signIn, signOut } from "@/lib/sync";
import { useSession } from "@/components/SyncProvider";

const GOALS = [
  { xp: 15, label: "Santai", note: "~1 pelajaran", color: "#0284C7", soft: "#F0F9FF" },
  { xp: 30, label: "Rutin", note: "~2 pelajaran", color: "#16A34A", soft: "#ECFDF5" },
  { xp: 50, label: "Serius", note: "~3 pelajaran", color: "#F97316", soft: "#FFF7ED" },
  { xp: 80, label: "Intens", note: "~5 pelajaran", color: "#7C3AED", soft: "#F5F3FF" },
];

export default function ProfilePage() {
  const p = useProgress(); const ready = useHydrated(); const { session, enabled } = useSession();
  const [email, setEmail] = useState(""); const [sent, setSent] = useState<string | null>(null);
  const [io, setIo] = useState(""); const [msg, setMsg] = useState(""); const [confirm, setConfirm] = useState(false);
  const done = LESSONS.filter((l) => p.lessons[l.lesson.id]?.done).length;
  const concepts = Object.entries(p.concepts).sort((a, b) => b[1].score - a[1].score);

  const stats = [
    { label: "Hari beruntun", value: ready ? p.streak.count : 0, bg: "bg-gold-soft", border: "border-gold/30", color: "text-gold-dark" },
    { label: "Rekor terbaik", value: ready ? p.streak.best : 0, bg: "bg-amber-soft", border: "border-amber/30", color: "text-amber-dark" },
    { label: "Total XP", value: ready ? p.xp : 0, bg: "bg-brand-soft", border: "border-brand/30", color: "text-brand" },
    { label: "Pelajaran", value: `${ready ? done : 0}/${LESSONS.length}`, bg: "bg-ok-soft", border: "border-ok/30", color: "text-ok-dark" },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-6 lg:py-9 space-y-6 animate-[rise_.45s_ease-out]">
      <div
        className="rounded-[28px] border-2 border-[#fecdd3] p-6 sm:p-7 flex items-center gap-5 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #fff5f7 0%, #fff7ed 55%, #eef6ff 100%)",
          boxShadow: "0 6px 0 #ffe4e6, 0 18px 34px -22px rgba(225,29,72,0.28)",
        }}
      >
        <div className="size-16 sm:size-20 rounded-2xl overflow-hidden border-2 border-white shrink-0 shadow-[0_4px_0_rgba(249,115,22,0.25)]">
          <img
            src="/images/streak-trophy.jpg"
            alt="Lencana pencapaian belajar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-[12px] font-extrabold text-rose tracking-wide">Perjalanan belajarmu</p>
          <h1 className="text-[30px] sm:text-[40px] leading-tight text-ink mt-0.5">Profilmu</h1>
          <p className="text-[14px] text-ink/70 mt-1">Atur target harian dan pantau setiap konsep yang sudah kamu kuasai.</p>
        </div>
      </div>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-center">
        {stats.map((st, idx) => {
          const lips = ["#fed7aa", "#fde68a", "#bfdbfe", "#bbf7d0"];
          return (
            <div
              key={st.label}
              className={`rounded-3xl border-2 p-5 ${st.bg} ${st.border}`}
              style={{ boxShadow: `0 5px 0 ${lips[idx % lips.length]}` }}
            >
              <p className={`font-display text-3xl font-extrabold tabular-nums ${st.color}`}>{st.value}</p>
              <p className="text-[12px] font-bold text-ink/65 mt-1">{st.label}</p>
            </div>
          );
        })}
      </section>

      <section className="card p-6">
        <h2 className="text-xl font-bold text-ink">Target harian</h2>
        <p className="text-[14px] text-muted mt-1 mb-4">Pilih yang terasa nyaman dijalani. Tidak ada hukuman jika terlewat sehari.</p>
        <div className="grid sm:grid-cols-4 gap-3">
          {GOALS.map((g) => {
            const on = p.goal === g.xp;
            return (
              <button
                key={g.xp}
                onClick={() => setGoal(g.xp)}
                aria-pressed={on}
                className="rounded-2xl border-2 p-4 text-left transition-all cursor-pointer active:translate-y-0.5"
                style={on ? {
                  background: g.soft,
                  borderColor: g.color,
                  boxShadow: `0 4px 0 color-mix(in srgb, ${g.color} 35%, white)`,
                } : {
                  background: "#fff",
                  borderColor: "#E2E8F0",
                  boxShadow: "0 2px 0 #E2E8F0",
                }}
              >
                <p className="font-display font-bold text-[17px]" style={{ color: on ? g.color : "var(--color-ink)" }}>{g.label}</p>
                <p className="text-[13px] font-bold text-ink/80 mt-0.5 tabular-nums">{g.xp} XP / hari</p>
                <p className="text-[12px] text-muted">{g.note}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="card p-6">
        <h2 className="text-xl font-bold text-ink">Penguasaan materi</h2>
        {concepts.length ? (
          <ul className="mt-4 space-y-4">
            {concepts.map(([id, c]) => {
              const mastered = isMastered(c);
              const pct = Math.round(c.score * 100);
              return (
                <li key={id}>
                  <div className="flex justify-between text-[14px] font-bold">
                    <span className="text-ink">{conceptName(id)}</span>
                    <span className={mastered ? "text-ok-dark" : "text-muted"}>{mastered ? "Dikuasai ✓" : `${pct}%`} · berikutnya {c.due}</span>
                  </div>
                  <div className="h-3 rounded-full bg-soft mt-1.5 overflow-hidden">
                    <div className={"h-full rounded-full transition-[width] duration-700 " + (mastered ? "bg-ok" : "bg-brand")} style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p className="text-[14px] text-muted mt-2">Penguasaan materimu akan muncul di sini begitu kamu mulai menjawab soal.</p>}
      </section>

      <section className="card p-6 space-y-3">
        <h2 className="text-xl font-bold text-ink">Akun</h2>
        {!enabled ? (
          <p className="text-[14px] text-muted">Progresmu disimpan dengan aman di browser ini. Kamu bisa mengekspor atau memuat kode progres kapan saja di bawah.</p>
        ) : session ? (
          <div className="flex flex-wrap items-center gap-3"><p className="text-[14px]">Masuk sebagai <b>{session.user.email}</b>. Progresmu tersinkron otomatis.</p><button className="btn-ghost h-10 px-4 text-sm" onClick={() => signOut()}>Keluar</button></div>
        ) : (
          <form className="flex flex-col sm:flex-row gap-2.5" onSubmit={async (e) => { e.preventDefault(); const { error } = await signIn(email); setSent(error ? error.message : `Periksa ${email} untuk tautan masuk.`); }}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="kamu@contoh.com" aria-label="Email"
              className="flex-1 h-12 rounded-2xl border-2 border-line focus:border-brand outline-none px-4 font-medium" />
            <button className="btn-primary h-12 px-5">Kirim tautan masuk</button>
            {sent && <p className="text-sm text-muted sm:basis-full">{sent}</p>}
          </form>
        )}
      </section>

      <section className="card p-6 space-y-3">
        <h2 className="text-xl font-bold text-ink">Pindahkan progres</h2>
        <p className="text-[14px] text-muted">Salin kode progresmu, lalu tempel di perangkat lain.</p>
        <textarea value={io} onChange={(e) => setIo(e.target.value)} rows={3} aria-label="Kode progres" placeholder="Kode progresmu akan muncul di sini, atau tempel kode di sini"
          className="w-full rounded-2xl border-2 border-line focus:border-brand outline-none p-3.5 text-xs font-mono bg-canvas" />
        <div className="flex flex-wrap gap-2.5">
          <button className="btn-ghost h-11 px-4 text-sm" onClick={async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(p)))); setIo(code); try { await navigator.clipboard.writeText(code); setMsg("Disalin."); } catch { setMsg("Pilih kode lalu salin secara manual."); } }}>Salin progresku</button>
          <button className="btn-ghost h-11 px-4 text-sm" disabled={!io.trim()} onClick={() => { try { const data = JSON.parse(decodeURIComponent(escape(atob(io.trim())))) as Progress; if (data.version !== 2) throw 0; replaceProgress({ ...fresh(), ...data }); setMsg("Progres berhasil dimuat."); } catch { setMsg("Kode tidak valid. Pastikan seluruh kode tersalin."); } }}>Muat kode</button>
          {msg && <span className="text-sm font-bold text-ok-dark self-center">{msg}</span>}
        </div>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-bold text-ink">Sumber lainnya</h2>
        <div className="flex flex-wrap gap-4 text-[14px] font-bold">
          <Link className="text-brand hover:underline underline-offset-4" href="/notes/">Catatan pelajaran</Link>
          <Link className="text-brand hover:underline underline-offset-4" href="/plan/">Rencana 730 hari</Link>
          <Link className="text-brand hover:underline underline-offset-4" href="/glossary/">Glosarium</Link>
          <a className="text-brand hover:underline underline-offset-4" href="https://github.com/donkorBN/lovemathagain">Kode sumber di GitHub</a>
        </div>
        {!confirm ? <button className="text-sm text-bad font-bold hover:underline cursor-pointer" onClick={() => setConfirm(true)}>Atur ulang semua progres</button> : (
          <div className="rounded-2xl bg-bad-soft border-2 border-bad/25 p-4 flex flex-wrap items-center gap-3">
            <p className="text-sm font-medium text-bad-dark flex-1">Ini akan menghapus rentetan hari, XP, dan semua pelajaran di browser ini. Tindakan ini tidak dapat dibatalkan.</p>
            <button className="btn-bad h-10 px-4 text-sm" onClick={() => { resetProgress(); setConfirm(false); }}>Atur ulang</button>
            <button className="btn-ghost h-10 px-4 text-sm" onClick={() => setConfirm(false)}>Batal</button>
          </div>
        )}
      </section>
    </div>
  );
}
