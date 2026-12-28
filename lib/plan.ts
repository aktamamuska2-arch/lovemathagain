// Pure plan logic, shared by the site and scripts. No imports, so Node can run it directly.

export interface Lesson { slug: string; title: string }
export interface Unit { slug: string; name: string; lessons: Lesson[] }
export interface Link { label: string; url: string }
export interface Phase {
  slug: string; name: string; short: string;
  watch: Link[]; read: Link | null; units: Unit[];
}
export interface Curriculum {
  start: string; totalDays: number; twoDayFromPhase: number;
  capstone: string[]; phases: Phase[];
}

export type Kind = "lesson" | "learn" | "practice" | "unit" | "test" | "review" | "capstone";

/** One study session, before it is placed on a date. */
export interface Step { phase: number; unit: string; kind: Kind; title: string; href: string }
export interface Day extends Step { n: number; date: string }

export const KIND_LABEL: Record<Kind, string> = {
  lesson: "Pelajaran", learn: "Belajar", practice: "Latihan", unit: "Latihan unit",
  test: "Evaluasi", review: "Ulasan", capstone: "Soal fisika",
};

export const TASKS: Record<Kind, string> = {
  lesson: "Pelajari (15 menit): baca pelajaran dan salin contoh soal ke buku catatanmu. Latihan (10 menit): kerjakan soal latihan lalu periksa langsung.",
  learn: "Hari belajar: baca pelajaran, salin semua contoh soal, lalu coba 5 soal latihan pertama. Catat bagian yang masih terasa ragu.",
  practice: "Hari latihan: kerjakan semua soal latihan dari pelajaran kemarin, dari mudah ke sulit. Periksa dan ulangi setiap kesalahan hingga benar.",
  unit: "Latihan unit: kerjakan soal campuran di halaman unit tanpa melihat catatan. Di bawah 80%? Baca ulang pelajaran itu di hari Minggu.",
  test: "Tes evaluasi: kerjakan soal berbatas waktu di halaman tahap, 30 menit tanpa catatan. Di bawah 75%? Luangkan dua Minggu berikutnya untuk unit terlemahmu.",
  review: "Ulangi dulu hari yang terlewat minggu ini. Lalu pilih 10 soal tersulit atau yang salah minggu ini dan kerjakan lagi di kertas kosong tanpa catatan.",
  capstone: "Cari 5 soal tentang topik ini di buku teks fisika tingkat dasar. Untuk setiap soal, tulis konsep matematika yang digunakan sebelum menyelesaikannya.",
};

export const lessonHref = (p: Phase, u: Unit, l: Lesson) => `/notes/${p.slug}/${u.slug}/${l.slug}/`;
export const unitHref = (p: Phase, u: Unit) => `/notes/${p.slug}/${u.slug}/`;
export const phaseHref = (p: Phase) => `/notes/${p.slug}/`;

/** Every non-Sunday session in order. */
export function steps(c: Curriculum): Step[] {
  const out: Step[] = [];
  c.phases.forEach((p, pi) => {
    const twoDay = pi + 1 >= c.twoDayFromPhase;
    for (const u of p.units) {
      for (const l of u.lessons) {
        const href = lessonHref(p, u, l);
        if (twoDay) {
          out.push({ phase: pi, unit: u.name, kind: "learn", title: l.title, href });
          out.push({ phase: pi, unit: u.name, kind: "practice", title: l.title, href });
        } else {
          out.push({ phase: pi, unit: u.name, kind: "lesson", title: l.title, href });
        }
      }
      out.push({ phase: pi, unit: u.name, kind: "unit", title: "Latihan unit: " + u.name, href: unitHref(p, u) });
    }
    out.push({ phase: pi, unit: p.name, kind: "test", title: "Tes evaluasi: " + p.name, href: phaseHref(p) });
  });
  const last = c.phases.length - 1;
  for (const t of c.capstone) out.push({ phase: last, unit: "Capstone", kind: "capstone", title: "Soal fisika: " + t, href: "" });
  return out;
}

const pad = (n: number) => String(n).padStart(2, "0");
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseDate = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };

/** Put the sessions on dates from `start`. Every Sunday is review and catch-up. */
export function layout(seq: Step[], start: string, total: number): Day[] {
  const s = parseDate(start), out: Day[] = [];
  let i = 0;
  for (let n = 0; n < total; n++) {
    const d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + n);
    const date = isoDate(d);
    if (d.getDay() === 0) {
      const prev = out.length ? out[out.length - 1].phase : 0;
      out.push({ n: n + 1, date, phase: prev, unit: "Ulasan mingguan", kind: "review", title: "Ulasan mingguan & kejar materi", href: "" });
    } else {
      const st = seq[Math.min(i++, seq.length - 1)];
      out.push({ n: n + 1, date, ...st });
    }
  }
  return out;
}
