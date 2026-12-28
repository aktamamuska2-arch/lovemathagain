"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useProgress, todayXp, useHydrated, dueConcepts } from "@/lib/progress";

const ITEMS = [
  { href: "/", label: "Hari Ini", icon: "home", activeBg: "bg-brand-soft", activeText: "text-brand", activeBorder: "border-brand/35", activeLip: "#bfdbfe", iconColor: "text-brand", iconBg: "bg-brand" },
  { href: "/learn/", label: "Belajar", icon: "learn", activeBg: "bg-ok-soft", activeText: "text-ok-dark", activeBorder: "border-ok/35", activeLip: "#bbf7d0", iconColor: "text-ok", iconBg: "bg-ok" },
  { href: "/explore/", label: "Jelajah", icon: "explore", activeBg: "bg-sky-soft", activeText: "text-sky", activeBorder: "border-sky/35", activeLip: "#bae6fd", iconColor: "text-sky", iconBg: "bg-sky" },
  { href: "/discover/", label: "Temukan", icon: "discover", activeBg: "bg-violet-soft", activeText: "text-violet", activeBorder: "border-violet/35", activeLip: "#ddd6fe", iconColor: "text-violet", iconBg: "bg-violet", desktopOnly: true },
  { href: "/glossary/", label: "Glosarium", icon: "book", activeBg: "bg-amber-soft", activeText: "text-amber-dark", activeBorder: "border-amber/35", activeLip: "#fde68a", iconColor: "text-amber", iconBg: "bg-amber", desktopOnly: true },
  { href: "/profile/", label: "Profil", icon: "user", activeBg: "bg-rose-soft", activeText: "text-rose", activeBorder: "border-rose/35", activeLip: "#fecdd3", iconColor: "text-rose", iconBg: "bg-rose" },
];

export default function AppNav() {
  const path = usePathname() || "/";
  const p = useProgress(); const ready = useHydrated();
  const due = ready ? dueConcepts(p).length : 0;
  const xp = ready ? todayXp(p) : 0;
  const goalPct = Math.min(100, Math.round((xp / Math.max(1, p.goal)) * 100));
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h.replace(/\/$/, "")));

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-[268px] flex-col border-r-2 border-line bg-white/95 backdrop-blur-sm px-4 py-6 z-30 shadow-[6px_0_28px_-22px_rgba(18,32,59,0.2)]">
        <Link href="/" className="flex items-center gap-3 px-2 mb-7 group whitespace-nowrap shrink-0">
          <span
            className="size-11 rounded-2xl text-white grid place-items-center shrink-0 group-hover:-translate-y-0.5 transition-transform"
            style={{
              background: "linear-gradient(145deg, #3b82f6 0%, #2563eb 55%, #1d4ed8 100%)",
              boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.35), 0 4px 0 #1e40af, 0 8px 18px -8px rgba(37,99,235,0.55)",
            }}
          >
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 7.5h14M9 7.5l-1.2 10.5M15.2 7.5v8.2c0 1.4.8 2.3 2 2.3.7 0 1.3-.2 1.8-.6" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="font-display text-[20px] font-extrabold tracking-tight text-ink block">Love Math</span>
            <span className="text-[11px] font-bold text-muted block">Belajar visual interaktif</span>
          </span>
        </Link>

        <nav className="flex flex-col gap-1.5" aria-label="Navigasi utama">
          {ITEMS.map((it) => {
            const on = active(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={"flex items-center gap-3.5 rounded-2xl px-3 h-12 text-[15px] font-bold border-2 transition-all whitespace-nowrap group " +
                  (on
                    ? `${it.activeBg} ${it.activeText} ${it.activeBorder}`
                    : "border-transparent text-muted hover:text-ink hover:bg-soft/80")}
                style={on ? { boxShadow: `0 3px 0 ${it.activeLip}` } : undefined}
              >
                <span
                  className={"size-8 rounded-xl grid place-items-center shrink-0 transition-transform group-hover:scale-105 " +
                    (on ? `${it.iconBg} text-white shadow-xs` : "bg-soft text-muted group-hover:text-ink")}
                >
                  <Icon name={it.icon} className="size-[18px]" />
                </span>
                <span>{it.label}</span>
              </Link>
            );
          })}
          <Link
            href="/review/"
            aria-current={active("/review/") ? "page" : undefined}
            className={"flex items-center gap-3.5 rounded-2xl px-3 h-12 text-[15px] font-bold border-2 transition-all whitespace-nowrap group " +
              (active("/review/")
                ? "bg-gold-soft text-gold-dark border-gold/35"
                : "border-transparent text-muted hover:text-ink hover:bg-soft/80")}
            style={active("/review/") ? { boxShadow: "0 3px 0 #fed7aa" } : undefined}
          >
            <span
              className={"size-8 rounded-xl grid place-items-center shrink-0 transition-transform group-hover:scale-105 " +
                (active("/review/") ? "bg-gold text-white shadow-xs" : "bg-soft text-muted group-hover:text-ink")}
            >
              <Icon name="review" className="size-[18px]" />
            </span>
            <span>Ulasan</span>
            {due > 0 && (
              <span className="ml-auto min-w-6 h-6 px-2 rounded-full bg-gold text-white text-xs font-extrabold tabular-nums grid place-items-center shadow-[0_2px_0_var(--color-gold-dark)]">
                {due}
              </span>
            )}
          </Link>
        </nav>

        <div className="mt-auto space-y-4">
          <div
            className="rounded-3xl border-2 border-[#fdba74] p-4 space-y-3 overflow-hidden relative"
            style={{
              background: "linear-gradient(155deg, #fff8f1 0%, #ffedd5 100%)",
              boxShadow: "0 4px 0 #fed7aa",
            }}
          >
            <div className="flex items-center gap-3 relative z-10">
              <div className="size-12 rounded-2xl overflow-hidden border-2 border-white shrink-0 shadow-[0_3px_0_rgba(249,115,22,0.22)] bg-amber-soft">
                <img
                  src="/images/streak-trophy.jpg"
                  alt="Ikon runtunan api belajar"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[17px] font-extrabold text-ink leading-tight tabular-nums">
                  {ready ? p.streak.count : 0} hari beruntun
                </p>
                <p className="text-[12px] font-bold text-gold-dark tabular-nums mt-0.5">
                  {xp} / {p.goal} XP hari ini
                </p>
              </div>
            </div>
            <div className="h-3 rounded-full bg-white/90 border border-orange-200/80 overflow-hidden p-0.5">
              <div
                className="h-full rounded-full transition-[width] duration-700"
                style={{
                  width: `${Math.max(xp > 0 ? 8 : 0, goalPct)}%`,
                  background: goalPct >= 100
                    ? "linear-gradient(90deg, #16a34a, #22c55e)"
                    : "linear-gradient(90deg, #f97316, #fbbf24)",
                }}
              />
            </div>
          </div>

          <div className="px-2 text-[13px] font-semibold text-muted flex flex-col gap-2">
            <Link href="/notes/" className="flex items-center gap-2 hover:text-brand transition-colors">
              <Icon name="book" className="size-4 opacity-70" /> Catatan pelajaran
            </Link>
            <Link href="/plan/" className="flex items-center gap-2 hover:text-brand transition-colors">
              <Icon name="calendar" className="size-4 opacity-70" /> Rencana 730 hari
            </Link>
            <Link href="/how-it-works/" className="flex items-center gap-2 hover:text-brand transition-colors">
              <Icon name="explore" className="size-4 opacity-70" /> Cara kerjanya
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-line">
        <div className="h-14 px-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span
              className="size-8 rounded-xl text-white grid place-items-center shrink-0"
              style={{
                background: "linear-gradient(145deg, #3b82f6 0%, #1d4ed8 100%)",
                boxShadow: "0 2px 0 #1e40af",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 7.5h14M9 7.5l-1.2 10.5M15.2 7.5v8.2c0 1.4.8 2.3 2 2.3.7 0 1.3-.2 1.8-.6" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-display text-[18px] font-extrabold tracking-tight text-ink">Love Math</span>
          </Link>
          <div className="flex items-center gap-3 text-[14px] font-extrabold shrink-0">
            <span className="inline-flex items-center gap-1 text-gold-dark tabular-nums" aria-label={`${ready ? p.streak.count : 0} hari beruntun`}>
              <Icon name="flame" fill className="size-[18px] text-gold" />{ready ? p.streak.count : 0}
            </span>
            <Link href="/review/" aria-label="Ulas kemampuan" className="inline-flex items-center gap-1 text-brand tabular-nums">
              <Icon name="bolt" fill className="size-[17px] text-amber" />{xp}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t-2 border-line pb-[env(safe-area-inset-bottom)]" aria-label="Navigasi utama">
        <div className="grid grid-cols-4 px-1">
          {ITEMS.filter((i) => !i.desktopOnly).map((it) => {
            const on = active(it.href);
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={"flex flex-col items-center justify-center gap-1 h-[62px] text-[11px] font-bold transition-colors " + (on ? it.activeText : "text-muted")}
              >
                <span className={"px-3.5 py-1 rounded-xl transition-all " + (on ? `${it.activeBg} shadow-xs` : "")}>
                  <Icon name={it.icon} className="size-[20px]" />
                </span>
                <span>{it.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
