import type { Metadata } from "next";
import { abs } from "@/lib/site";
import Tracker from "@/components/Tracker";
import { curriculum } from "@/lib/curriculum";
import { steps } from "@/lib/plan";

export const metadata: Metadata = { title: "Rencana belajar matematika 730 hari: satu topik sehari", description: "Rencana harian gratis dari berhitung hingga matematika universitas untuk fisika: 30 menit setiap pagi, ulasan setiap Minggu, dan pelacak rentetan belajar.", alternates: { canonical: abs("/plan/") } };

export default function Home() {
  return (
    <Tracker
      seq={steps(curriculum)}
      phases={curriculum.phases.map((p) => ({ name: p.name, short: p.short }))}
      defaultStart={curriculum.start}
      total={curriculum.totalDays}
    />
  );
}
