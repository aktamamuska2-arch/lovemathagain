"use client";
import Link from "next/link";
import { LESSONS, PHASES, conceptName, playHref, skillsForConcept } from "@/content/course";
import { currentLesson, lessonsDone } from "@/lib/course/status";
import { dueConcepts, isMastered, lastNDays, todayXp, useHydrated, useProgress } from "@/lib/progress";
import { DISCOVERIES } from "@/content/discover";
import Icon from "./Icon";

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam";
}

function Ring({ value, goal, size = 70 }: { value: number; goal: number; size?: number }) {
  const r = size / 2 - 7;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, value / Math.max(1, goal));
  const done = pct >= 1;
  return (
    <div className="relative shrink-0 grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} dari ${goal} XP hari ini`}>
        <defs>
          <linearGradient id="goal-ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={done ? "#22c55e" : "#3b82f6"} />
            <stop offset="100%" stopColor={done ? "#059669" : "#7c3aed"} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e6ecf5" strokeWidth={8} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#goal-ring-grad)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset .7s ease" }}
        />
      </svg>
      <span className="absolute text-[14px] font-extrabold text-ink tabular-nums">{Math.round(pct * 100)}%</span>
    </div>
  );
}

export default function Dashboard() {
  const p = useProgress();
  const ready = useHydrated();
  const cur = currentLesson(p);
  const due = ready ? dueConcepts(p) : [];
  const done = lessonsDone(p);
  const xp = ready ? todayXp(p) : 0;
  const week = lastNDays(p, 7);
  const firstVisit = !ready || p.answered === 0;
  const resuming = ready && cur && p.resume?.lesson === cur.lesson.id;
  const revisit = Object.entries(p.concepts)
    .filter(([id, c]) => c.attempts >= 2 && c.score < 0.6 && skillsForConcept(id).length > 0)
    .sort((a, b) => a[1].score - b[1].score)
    .slice(0, 2)
    .map(([id]) => id);
  const mastered = Object.values(p.concepts).filter(isMastered).length;
  const disc = DISCOVERIES[(done + new Date().getDate()) % DISCOVERIES.length];
  const curPct = cur ? Math.round((cur.index / cur.module.lessons.length) * 100) : 100;
  const toGoal = Math.max(0, p.goal - xp);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 lg:py-9 grid lg:grid-cols-[minmax(0,1fr)_344px] gap-8 items-start">
      <div className="min-w-0 space-y-8 animate-[rise_.45s_ease-out]">
        {/* Expressive Greeting */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-[13px] font-bold text-brand">
              {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}
            </p>
            <h1 className="text-[32px] sm:text-[42px] mt-1 leading-[1.06] text-ink">
              {firstVisit ? "Yuk belajar matematika lagi." : `${greeting()}!`}
            </h1>
            <p className="text-muted mt-1.5 text-[15px] sm:text-[16px]">
              {firstVisit
                ? "Petualangan visual singkat, umpan balik instan, dan bebas loncat ke topik mana saja."
                : toGoal > 0
                  ? `${toGoal} XP lagi untuk mencapai target hari ini.`
                  : "Target harian tercapai! Semua XP berikutnya jadi bonus."}
            </p>
          </div>
        </div>

        {/* Showstopping Full-Bleed Hero Continue Card */}
        {cur ? (
          <section
            className="relative rounded-[28px] overflow-hidden border-2 border-[#bfdbfe]"
            style={{
              background: "#fffdf8",
              boxShadow: "0 7px 0 #dbeafe, 0 22px 46px -22px rgba(37, 99, 235, 0.35)",
            }}
            aria-label="Lanjut belajar"
          >
            {/* Mobile Artwork Banner */}
            <div className="md:hidden aspect-[16/9] w-full overflow-hidden bg-[#fff9ec] relative">
              <img
                src="/images/hero-adventure.jpg"
                alt="Dunia petualangan geometri matematika berwarna-warni"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#fffdf8] to-transparent" />
            </div>

            {/* Desktop Full-Bleed Artwork Layer */}
            <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
              <img
                src="/images/hero-adventure.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right scale-[1.02]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(96deg, #fffdf8 0%, #fffdf8 38%, rgba(255,253,248,0.92) 52%, rgba(255,253,248,0.28) 72%, rgba(255,253,248,0.02) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 p-6 sm:p-8 md:p-9 md:max-w-[58%] flex flex-col justify-between gap-6">
              <div>
                <p className="text-[13px] font-extrabold flex items-center gap-2 flex-wrap">
                  <span style={{ color: cur.module.colour }}>{cur.module.title}</span>
                  <span className="text-muted" aria-hidden>·</span>
                  <span className="text-ink/65">Pelajaran {cur.index + 1} dari {cur.module.lessons.length}</span>
                </p>
                <h2 className="text-[28px] sm:text-[34px] mt-2 leading-[1.08] text-ink">{cur.lesson.title}</h2>
                <p className="text-ink/75 mt-2.5 text-[15px] leading-relaxed">{cur.lesson.blurb}</p>
              </div>

              <div className="space-y-4">
                <div className="max-w-sm">
                  <div className="flex items-center justify-between text-[12px] font-bold mb-1.5">
                    <span className="text-ink/65">Progres unit</span>
                    <span className="tabular-nums font-extrabold" style={{ color: cur.module.colour }}>{curPct}%</span>
                  </div>
                  <div className="h-3.5 rounded-full bg-white border border-line/80 overflow-hidden p-0.5 shadow-inner">
                    <div
                      className="h-full rounded-full transition-[width] duration-700"
                      style={{
                        width: `${Math.max(firstVisit ? 8 : 0, curPct)}%`,
                        background: `linear-gradient(90deg, ${cur.module.colour}, color-mix(in srgb, ${cur.module.colour} 72%, white))`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={playHref(cur.lesson)} className="btn-ok w-full sm:w-auto sm:px-8 h-[52px] text-[15.5px]">
                    {resuming ? "Lanjutkan pelajaran" : firstVisit ? "Mulai belajar" : "Lanjut belajar"}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
                  </Link>
                  <Link href="/learn/" className="btn-ghost w-full sm:w-auto px-5 h-[52px]">
                    Lihat jalur
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="rounded-[28px] bg-gradient-to-br from-ok-soft to-[#d1fae5] border-2 border-ok/40 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 shadow-[0_6px_0_#a7f3d0]">
            <span className="size-16 rounded-2xl bg-ok text-white grid place-items-center shrink-0 shadow-[0_4px_0_var(--color-ok-dark)]">
              <Icon name="star" fill className="size-8" />
            </span>
            <div className="flex-1">
              <h2 className="text-2xl text-ok-dark">Semua pelajaran selesai!</h2>
              <p className="text-ink/75 mt-1">Luar biasa! Pertahankan ketajamanmu lewat sesi ulasan cepat harian.</p>
            </div>
            <Link href="/review/" className="btn-ok">Mulai ulasan</Link>
          </section>
        )}

        {/* Mobile Daily Goal + Week strip */}
        <section className="lg:hidden card p-5 flex items-center gap-4" aria-label="Target harian">
          <Ring value={xp} goal={p.goal} size={60} />
          <div className="flex-1 min-w-0">
            <p className="font-display font-extrabold text-[17px] tabular-nums">{xp} dari {p.goal} XP</p>
            <p className="text-[13px] font-semibold text-muted">Target harian</p>
          </div>
          <div className="flex gap-1.5" aria-label={`Belajar ${week.filter((d) => d.xp > 0).length} dari 7 hari terakhir`}>
            {week.map((d, i) => (
              <span
                key={d.day}
                className="w-2.5 h-8 rounded-full transition-colors"
                style={{ background: d.xp > 0 ? "var(--color-ok)" : i === 6 ? "var(--color-brand)" : "#e2e8f0" }}
              />
            ))}
          </div>
        </section>

        {/* For you — Colorful Visual Action Cards */}
        <section aria-labelledby="for-you-h">
          <h2 id="for-you-h" className="text-[22px] font-bold text-ink mb-3.5">Rekomendasi untukmu</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <ActionCard
              href={due.length ? "/review/" : "/learn/"}
              gradient={due.length ? "linear-gradient(145deg, #fff5eb 0%, #ffe4cc 100%)" : "linear-gradient(145deg, #eef6ff 0%, #dbeafe 100%)"}
              border={due.length ? "#fdba74" : "#93c5fd"}
              lip={due.length ? "#fed7aa" : "#bfdbfe"}
              iconBg={due.length ? "#f97316" : "#2563eb"}
              icon="review"
              kicker={due.length ? `${due.length} materi siap diulas` : "Pengulangan terjadwal"}
              title={due.length ? "Ulasan kilat 3 menit" : "Mulai antrean ulasan"}
              sub={due.length ? "Segarkan ingatan agar konsep tetap menempel jangka panjang." : "Selesaikan satu pelajaran interaktif agar otomatis masuk ke sini."}
            />
            {revisit[0] ? (
              <ActionCard
                href={`/practice/${revisit[0]}/`}
                gradient="linear-gradient(145deg, #fff1f2 0%, #ffe0e6 100%)"
                border="#fda4af"
                lip="#fecdd3"
                iconBg="#e11d48"
                icon="bolt"
                kicker="Latihan fokus"
                title={`Latih ${conceptName(revisit[0]).toLowerCase()}`}
                sub="Sedikit latihan tambahan biar makin percaya diri."
              />
            ) : (
              <Link
                href={`/discover/${disc.slug}/`}
                className="relative rounded-[26px] overflow-hidden min-h-[196px] flex flex-col justify-end p-5 border-2 border-[#312e81]/25 group card-lift"
                style={{ boxShadow: "0 5px 0 rgba(49, 46, 129, 0.25), 0 18px 34px -20px rgba(30, 27, 75, 0.55)" }}
              >
                <img
                  src="/images/discover-spotlight.jpg"
                  alt={disc.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(15,23,42,0.12) 0%, rgba(15,23,42,0.78) 65%, rgba(15,23,42,0.92) 100%)" }}
                />
                <div className="relative z-10 text-white">
                  <p className="text-[12px] font-bold text-[#fbbf24]">Temukan · {disc.minutes} menit baca</p>
                  <p className="font-display font-bold text-[19px] mt-1 leading-snug">{disc.title}</p>
                  <p className="text-[13px] text-white/80 mt-1 line-clamp-2">{disc.teaser}</p>
                </div>
              </Link>
            )}
          </div>
        </section>

        {/* Course Phase Grid — 10 Vibrant Mini-Worlds */}
        <section aria-labelledby="course-h">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h2 id="course-h" className="text-[22px] font-bold text-ink">Jelajahi kursus</h2>
              <p className="text-[13px] text-muted mt-0.5">Bebas lompat ke tahap mana pun tanpa harus urut.</p>
            </div>
            <Link href="/learn/" className="text-[14px] font-bold text-brand hover:underline underline-offset-4 whitespace-nowrap shrink-0">
              Lihat jalur →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
            {PHASES.map((ph) => {
              const ls = ph.units.flatMap((u) => u.lessons);
              const total = ph.units.reduce((a, u) => a + u.total, 0);
              const d = ready ? ls.filter((l) => p.lessons[l.id]?.done).length : 0;
              const pct = Math.round((d / Math.max(1, total)) * 100);
              return (
                <Link
                  key={ph.n}
                  href={`/learn/#phase-${ph.n}`}
                  className="relative overflow-hidden rounded-[24px] border-2 p-4 flex flex-col justify-between card-lift group"
                  style={{
                    background: `linear-gradient(155deg, ${ph.soft} 0%, #ffffff 74%)`,
                    borderColor: `color-mix(in srgb, ${ph.colour} 32%, #dce3ee)`,
                    boxShadow: `0 5px 0 color-mix(in srgb, ${ph.colour} 22%, #dce3ee)`,
                  }}
                >
                  {/* Decorative math glyph watermark */}
                  <span
                    className="absolute -right-2 -top-3 font-display font-extrabold text-[62px] leading-none select-none pointer-events-none transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    style={{ color: ph.colour, opacity: 0.1 }}
                    aria-hidden
                  >
                    {ph.glyph}
                  </span>

                  <div className="relative z-10">
                    <div
                      className="size-11 rounded-2xl grid place-items-center font-display font-extrabold text-[15px] text-white transition-transform group-hover:-translate-y-0.5"
                      style={{
                        background: `linear-gradient(145deg, ${ph.colour}, color-mix(in srgb, ${ph.colour} 78%, black))`,
                        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.35), 0 3px 0 color-mix(in srgb, ${ph.colour} 68%, black)`,
                      }}
                      aria-hidden
                    >
                      {ph.glyph}
                    </div>
                    <p className="text-[11px] font-extrabold mt-4" style={{ color: ph.colour }}>Tahap {ph.n}</p>
                    <p className="font-display font-bold text-[15px] mt-0.5 leading-snug text-ink">{ph.short}</p>
                  </div>
                  <div className="relative z-10 mt-4">
                    <div className="h-2.5 rounded-full overflow-hidden bg-white/90 border border-black/5">
                      <div
                        className="h-full rounded-full transition-[width] duration-700"
                        style={{ width: `${Math.max(pct, d > 0 ? 8 : 0)}%`, background: ph.colour }}
                      />
                    </div>
                    <p className="text-[11px] font-bold text-ink/60 mt-2 tabular-nums">
                      {ls.length ? `${d} / ${total} selesai` : `${total} materi catatan`}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Desktop Right Rail */}
      <aside className="hidden lg:flex flex-col gap-4 lg:sticky lg:top-8">
        <section
          className="card p-6 space-y-5 relative overflow-hidden"
          aria-label="Target harian"
        >
          <div className="flex items-center gap-4">
            <Ring value={xp} goal={p.goal} size={70} />
            <div>
              <p className="font-display text-[21px] font-extrabold text-ink tabular-nums leading-tight">{xp} dari {p.goal} XP</p>
              <p className="text-[13px] font-semibold text-muted mt-0.5">
                Target harian · <Link href="/profile/" className="text-brand font-bold hover:underline underline-offset-4">Ubah</Link>
              </p>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {week.map((d, i) => {
              const active = d.xp > 0;
              const isToday = i === 6;
              return (
                <div key={d.day} className="flex flex-col items-center gap-1.5">
                  <div
                    className={"w-full aspect-square rounded-xl grid place-items-center transition-transform " +
                      (active
                        ? "bg-ok text-white shadow-[0_3px_0_var(--color-ok-dark)]"
                        : isToday
                          ? "bg-brand-soft border-2 border-brand text-brand shadow-[0_3px_0_#bfdbfe]"
                          : "bg-soft text-muted")}
                  >
                    {active ? <Icon name="check" className="size-3.5" /> : <span className="size-1.5 rounded-full bg-current opacity-35" />}
                  </div>
                  <span className={"text-[11px] font-extrabold " + (isToday ? "text-brand" : "text-muted")}>
                    {new Date(d.day + "T12:00").toLocaleDateString("id-ID", { weekday: "narrow" })}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Celebratory Streak Banner Card */}
        <section
          className="rounded-[24px] border-2 border-[#fdba74] overflow-hidden"
          style={{
            background: "linear-gradient(150deg, #fff8f0 0%, #ffedd5 100%)",
            boxShadow: "0 5px 0 #fed7aa, 0 14px 28px -18px rgba(249,115,22,0.45)",
          }}
          aria-label="Runtunan hari"
        >
          <div className="p-5 flex items-center gap-4">
            <div className="size-16 rounded-2xl overflow-hidden border-2 border-white shrink-0 shadow-[0_4px_0_rgba(249,115,22,0.22)]">
              <img
                src="/images/streak-trophy.jpg"
                alt="Api runtunan hari"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-display text-[22px] font-extrabold text-ink tabular-nums leading-tight">
                {ready ? p.streak.count : 0} hari beruntun
              </p>
              <p className="text-[13px] font-semibold text-gold-dark mt-0.5 leading-snug">
                {ready && p.streak.freezes
                  ? `${p.streak.freezes} pembeku tersimpan.`
                  : "Ayo belajar hari ini biar apimu tetap menyala!"}
              </p>
            </div>
          </div>
        </section>

        {/* Colorful Mini Stat Tiles */}
        <section className="grid grid-cols-3 gap-2.5 text-center" aria-label="Ringkasan progres">
          <div className="rounded-2xl border-2 border-[#bfdbfe] bg-gradient-to-b from-[#eff6ff] to-white py-3.5 px-2 shadow-[0_4px_0_#dbeafe]">
            <p className="font-display text-[24px] font-extrabold text-brand tabular-nums leading-none">{ready ? done : 0}</p>
            <p className="text-[11px] font-bold text-ink/65 mt-1.5">Pelajaran</p>
          </div>
          <div className="rounded-2xl border-2 border-[#bbf7d0] bg-gradient-to-b from-[#ecfdf5] to-white py-3.5 px-2 shadow-[0_4px_0_#dcfce7]">
            <p className="font-display text-[24px] font-extrabold text-ok-dark tabular-nums leading-none">{ready ? mastered : 0}</p>
            <p className="text-[11px] font-bold text-ink/65 mt-1.5">Dikuasai</p>
          </div>
          <div className="rounded-2xl border-2 border-[#fed7aa] bg-gradient-to-b from-[#fff7ed] to-white py-3.5 px-2 shadow-[0_4px_0_#ffedd5]">
            <p className="font-display text-[24px] font-extrabold text-gold-dark tabular-nums leading-none">{ready ? p.xp : 0}</p>
            <p className="text-[11px] font-bold text-ink/65 mt-1.5">Total XP</p>
          </div>
        </section>

        {ready && p.bookmarks.length > 0 && (
          <section className="card p-5">
            <p className="text-[14px] font-extrabold text-ink mb-2.5 flex items-center gap-2">
              <Icon name="bookmark" fill className="size-4 text-brand" /> Pelajaran tersimpan
            </p>
            <ul className="space-y-2 text-[14px]">
              {p.bookmarks.map((b) => {
                const r = LESSONS.find((l) => l.lesson.id === b);
                return r ? (
                  <li key={b}>
                    <Link className="font-bold text-brand hover:underline underline-offset-4" href={playHref(r.lesson)}>
                      {r.lesson.title}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
        )}
      </aside>
    </div>
  );
}

function ActionCard({
  href, gradient, border, lip, iconBg, icon, kicker, title, sub,
}: {
  href: string;
  gradient: string;
  border: string;
  lip: string;
  iconBg: string;
  icon: string;
  kicker: string;
  title: string;
  sub: string;
}) {
  return (
    <Link
      href={href}
      className="relative overflow-hidden rounded-[26px] border-2 p-5 min-h-[196px] flex flex-col justify-between gap-4 card-lift group"
      style={{ background: gradient, borderColor: border, boxShadow: `0 5px 0 ${lip}` }}
    >
      {/* Subtle geometric accent arc */}
      <svg className="absolute -right-6 -bottom-6 size-32 opacity-[0.14] pointer-events-none transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="40" fill="none" stroke={iconBg} strokeWidth="10" />
        <circle cx="50" cy="50" r="18" fill={iconBg} />
      </svg>

      <div className="flex items-start justify-between gap-3 relative z-10">
        <span
          className="size-12 rounded-2xl text-white grid place-items-center shrink-0 transition-transform group-hover:-translate-y-0.5"
          style={{
            background: `linear-gradient(145deg, ${iconBg}, color-mix(in srgb, ${iconBg} 78%, black))`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.32), 0 4px 0 color-mix(in srgb, ${iconBg} 68%, black)`,
          }}
        >
          <Icon name={icon} className="size-6" />
        </span>
        <span className="size-9 rounded-full bg-white/80 grid place-items-center text-ink font-extrabold transition-transform group-hover:translate-x-1" aria-hidden>
          →
        </span>
      </div>
      <div className="relative z-10">
        <p className="text-[12px] font-extrabold" style={{ color: iconBg }}>{kicker}</p>
        <p className="font-display font-bold text-[19px] text-ink mt-0.5 leading-snug">{title}</p>
        <p className="text-[13.5px] text-ink/70 mt-1 leading-relaxed">{sub}</p>
      </div>
    </Link>
  );
}
