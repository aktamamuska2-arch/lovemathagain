"use client";
import Link from "next/link";
import { useMemo } from "react";
import type { Card } from "@/lib/course/types";
import { skillsForConcept } from "@/content/course";
import { dueConcepts, getProgress, useHydrated, useProgress } from "@/lib/progress";
import LessonPlayer from "@/components/LessonPlayer";

export default function ReviewPage() {
  const ready = useHydrated(); useProgress();
  const plan = useMemo(() => {
    if (!ready) return null;
    const pr = getProgress();
    let concepts = dueConcepts(pr);
    let early = false;
    if (!concepts.length) { // Nothing due: offer an early review of the weakest skills learned so far.
      concepts = Object.entries(pr.concepts).sort((a, b) => a[1].score - b[1].score).map(([id]) => id).slice(0, 4); early = true;
    }
    concepts = concepts.filter((c) => skillsForConcept(c).length).slice(0, 6);
    const cards: Card[] = concepts.flatMap((c) => { const s = skillsForConcept(c); return [{ type: "practice", skill: s[0], count: 2, level: 2 } as Card, ...(s[1] ? [{ type: "practice", skill: s[1], count: 1, level: 2 } as Card] : [])]; });
    return { concepts, cards: shuffleCards(cards), early };
    // Plan once per visit.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  if (!ready || !plan) return <div className="min-h-dvh bg-canvas" />;
  if (!plan.cards.length) {
    return (
      <div className="min-h-dvh bg-canvas grid place-items-center px-6 text-center">
        <div className="card p-8 max-w-sm space-y-5">
          <div className="mx-auto size-16 rounded-2xl bg-ok-soft border-2 border-ok/30 text-ok grid place-items-center" aria-hidden>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5V3m0 9a8 8 0 0 1-13.7 5.7L4 15.5V21" /></svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink">Belum ada yang perlu diulas</h1>
            <p className="text-muted text-[15px] mt-1.5">Selesaikan satu pelajaran dulu agar kemampuannya muncul kembali di sini pada waktu yang tepat.</p>
          </div>
          <Link href="/" className="btn-ok w-full">Kembali ke beranda</Link>
        </div>
      </div>
    );
  }
  return <LessonPlayer id="review" mode="review" title={plan.early ? "Ulasan lebih awal" : "Ulasan"} cards={plan.cards} concepts={plan.concepts} exitHref="/" next={null} />;
}

function shuffleCards(cs: Card[]) { return cs.map((c) => [Math.random(), c] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]); }
