import type { Lesson, Module } from "@/lib/course/types";
import { numbers } from "./01-numbers";
import { arithmetic } from "./02-arithmetic";
import { fractions } from "./03-fractions";
import { reasoning } from "./04-reasoning";
import { algebra } from "./05-algebra";
import { negatives } from "./06-negatives";
import { powers } from "./07-powers";
import { ratio } from "./08-ratio";
import { expressions } from "./09-expressions";
import { graphs } from "./10-graphs";
import { shape } from "./11-shape";
import { simultaneous } from "./12-simultaneous";
import { quadratics } from "./13-quadratics";
import { angles } from "./14-angles";
import { pythagoras } from "./15-pythagoras";
import { trigonometry } from "./16-trigonometry";
import { functions } from "./17-functions";
import { exponentials } from "./18-exponentials";
import { p1 } from "./p1-foundations";
import { p2 } from "./p2-prealgebra";
import { p3 } from "./p3-algebra";
import { p4 } from "./p4-geometry";
import { p5 } from "./p5-functions";
import { p6 } from "./p6-trigonometry";
import { p7 } from "./p7-precalculus";
import { p8 } from "./p8-calculus-i";
import { p8Enrich } from "./p8-enrichment";
import { p9 } from "./p9-calculus-ii";
import { p9Enrich } from "./p9-enrichment";
import { SKILLS } from "@/lib/course/skills";
import curriculum from "@/content/curriculum.json";
import written from "./written.json";
import { PLACEMENT, PHASE_STYLE } from "./placement";

/** Where lessons were first written, grouped loosely by topic. The path itself follows the curriculum. */
const SOURCES: Module[] = [numbers, arithmetic, fractions, reasoning, algebra, negatives, powers, ratio, expressions, graphs, shape, simultaneous, quadratics, angles, pythagoras, trigonometry, functions, exponentials, p1, p2, p3, p4, p5, p6, p7, p8, p8Enrich, p9, p9Enrich];
const BY_ID = new Map(SOURCES.flatMap((m) => m.lessons).map((l) => [l.id, l] as const));
const WRITTEN = new Set<string>(written as string[]);

/** One stop on a unit's path: an interactive lesson, or a curriculum lesson with written notes/study guide. */
export type Stop =
  | { kind: "lesson"; lesson: Lesson; notes?: string; written?: boolean }
  | { kind: "soon"; title: string; notes: string; written: boolean };
export interface Unit extends Module { phase: number; phaseSlug: string; unitSlug: string; notesHref: string; stops: Stop[]; total: number }
export interface Phase { n: number; slug: string; name: string; short: string; colour: string; soft: string; glyph: string; units: Unit[] }

/** The whole curriculum as a path: phases → units → lessons, in order. */
export const PHASES: Phase[] = curriculum.phases.map((p, pi) => {
  const st = PHASE_STYLE[pi];
  const units: Unit[] = p.units.map((u) => {
    const unitPath = `${p.slug}/${u.slug}`;
    const placed = (slug?: string) => [...BY_ID.values()].filter((l) => PLACEMENT[l.id] === (slug ? `${unitPath}/${slug}` : unitPath));
    const stops: Stop[] = u.lessons.flatMap((cl): Stop[] => {
      const built = placed(cl.slug);
      const isWr = WRITTEN.has(`${unitPath}/${cl.slug}`);
      const notes = `/notes/${unitPath}/${cl.slug}/`;
      return built.length
        ? built.map((lesson) => ({ kind: "lesson" as const, lesson: { ...lesson, notes: lesson.notes ?? notes }, notes, written: isWr }))
        : [{ kind: "soon" as const, title: cl.title, notes, written: isWr }];
    }).concat(placed().map((lesson) => ({ kind: "lesson" as const, lesson, notes: lesson.notes, written: true })));
    const lessons = stops.flatMap((s) => (s.kind === "lesson" ? [s.lesson] : []));
    return {
      id: u.slug.replace(/^\d+-/, ""), title: u.name, phase: pi + 1, phaseSlug: p.slug, unitSlug: u.slug, notesHref: `/notes/${unitPath}/`, stops, lessons, total: u.lessons.length,
      description: `${u.name}, bagian dari ${p.name}: ${u.lessons.slice(0, 4).map((l) => l.title.toLowerCase()).join(", ")}${u.lessons.length > 4 ? " dan lainnya" : ""}.`,
      colour: st.colour, soft: st.soft, glyph: st.glyph,
    };
  });
  return { n: pi + 1, slug: p.slug, name: p.name, short: p.short, ...st, units };
});
export const UNITS: Unit[] = PHASES.flatMap((p) => p.units);

// Each lesson's closing card says what really comes next in the course, so it stays right as lessons are added.
{
  const order = UNITS.flatMap((u) => u.stops.map((stop) => ({ stop, u })));
  order.forEach(({ stop, u }, k) => {
    if (stop.kind !== "lesson") return;
    const after = order[k + 1], nextBuilt = order.slice(k + 1).find((o) => o.stop.kind === "lesson");
    let body: string;
    if (!after) body = "Ini adalah akhir dari kursus interaktif saat ini. Pelajaran baru akan terus ditambahkan.";
    else if (after.stop.kind === "lesson") body = after.u === u ? `Berikutnya: **${after.stop.lesson.title}**.` : `Ini pelajaran terakhir di *${u.title}*. Unit berikutnya: **${after.u.title}**, dimulai dengan ${after.stop.lesson.title}.`;
    else body = `Berikutnya dalam kursus: **${after.stop.title}**. Pelajaran interaktifnya belum tersedia${after.stop.written ? ", namun catatan tertulisnya sudah siap" : ", namun panduan belajarnya sudah siap"}.${nextBuilt && nextBuilt.stop.kind === "lesson" ? ` Pelajaran interaktif berikutnya adalah ${nextBuilt.stop.lesson.title}.` : ""}`;
    stop.lesson.cards = [...stop.lesson.cards.filter((c) => c.type !== "continue"), { type: "continue", body }];
  });
}
/** Units with at least one interactive lesson. These get their own pages. */
export const MODULES: Unit[] = UNITS.filter((u) => u.lessons.length > 0);
export const phaseOf = (m: Module) => PHASES[((m as Unit).phase ?? 1) - 1];

export interface LessonRef { lesson: Lesson; module: Module; index: number; global: number }
export const LESSONS: LessonRef[] = MODULES.flatMap((m) => m.lessons.map((lesson, index) => ({ lesson, module: m as Module, index, global: 0 })))
  .map((r, g) => ({ ...r, global: g }));

export const findLesson = (id: string) => LESSONS.find((r) => r.lesson.id === id) ?? null;
export const nextLesson = (id: string) => { const r = findLesson(id); return r ? LESSONS[r.global + 1] ?? null : null; };

export const CONCEPT_NAMES: Record<string, string> = {
  counting: "Angka dan berhitung", "place-value": "Nilai tempat", compare: "Membandingkan bilangan", rounding: "Pembulatan",
  "number-line": "Garis bilangan", "even-odd": "Genap dan ganjil", sequences: "Pola dan barisan",
  addition: "Penjumlahan", subtraction: "Pengurangan", "times-tables": "Tabel perkalian", multiplication: "Perkalian",
  division: "Pembagian", "order-of-operations": "Urutan operasi", fractions: "Pecahan",
  "equivalent-fractions": "Pecahan senilai", "compare-fractions": "Membandingkan pecahan",
  "fraction-of-amount": "Pecahan dari suatu jumlah", decimals: "Desimal", percentages: "Persentase",
  factors: "Faktor dan kelipatan", primes: "Bilangan prima", "hcf-lcm": "FPB dan KPK", reasoning: "Pembuktian dan penalaran",
  expressions: "Variabel dan ekspresi", equations: "Menyelesaikan persamaan",
  integers: "Bilangan negatif", "integer-add": "Penjumlahan & pengurangan negatif", "integer-multiply": "Perkalian & pembagian negatif",
  powers: "Pangkat", roots: "Akar kuadrat dan kubik", "index-laws": "Sifat-sifat eksponen", "standard-form": "Notasi ilmiah",
  ratio: "Rasio", proportion: "Proporsi dan laju", "percent-change": "Perubahan persentase", speed: "Kecepatan, jarak, dan waktu",
  "like-terms": "Suku sejenis", brackets: "Menguraikan tanda kurung", inequalities: "Pertidaksamaan",
  coordinates: "Koordinat", gradient: "Gradien", "straight-lines": "Grafik garis lurus",
  units: "Satuan dan konversi", area: "Luas", circles: "Lingkaran", volume: "Volume",
  simultaneous: "Sistem persamaan linear", factorising: "Pemfaktoran", quadratics: "Persamaan kuadrat",
  angles: "Sifat-sifat sudut", "parallel-lines": "Sudut pada garis sejajar", triangles: "Sudut pada segitiga", polygons: "Sudut pada poligon",
  pythagoras: "Teorema Pythagoras", polynomials: "Polinomial", surds: "Bentuk akar", transformations: "Transformasi", vectors: "Vektor", series: "Deret dan penjumlahan", complex: "Bilangan kompleks", "trig-graphs": "Fungsi & grafik trigonometri", "trig-identities": "Identitas trigonometri", polar: "Koordinat kutub", "vectors-3d": "Vektor 3D", matrices: "Matriks", conics: "Irisan kerucut", parametric: "Persamaan parametrik", statistics: "Statistika", probability: "Peluang",
  "trig-ratios": "Sin, cos, dan tan", "trig-sides": "Mencari sisi dengan trigonometri", "trig-angles": "Mencari sudut dengan trigonometri", "exact-trig": "Nilai eksak trigonometri",
  functions: "Notasi fungsi", "inverse-functions": "Fungsi invers", "composite-functions": "Fungsi komposisi", "function-graphs": "Bentuk grafik",
  exponentials: "Pertumbuhan & peluruhan eksponensial", logarithms: "Logaritma", "log-laws": "Sifat-sifat logaritma",
  limits: "Limit dan kekontinuan", derivatives: "Turunan dan laju perubahan", "diff-rules": "Aturan diferensiasi", "diff-apps": "Aplikasi turunan",
  integration: "Dasar integral & FTC", "int-techniques": "Teknik integrasi", "int-apps": "Aplikasi integral", odes: "Persamaan diferensial", "infinite-series": "Deret tak hingga & Taylor",
};
export const conceptName = (id: string) => CONCEPT_NAMES[id] ?? id.replace(/-/g, " ");

/** Skills that can generate review questions for a concept. */
export const skillsForConcept = (concept: string) => {
  const direct = Object.values(SKILLS).filter((s) => s.concept === concept).map((s) => s.id);
  if (direct.length) return direct;
  return [...new Set(LESSONS.filter((r) => r.lesson.concepts.includes(concept)).flatMap((r) => r.lesson.skills))].filter((id) => id in SKILLS);
};
/** The lesson that teaches a concept first. */
export const lessonForConcept = (concept: string) => LESSONS.find((r) => r.lesson.concepts.includes(concept)) ?? null;

export const moduleHref = (m: Module) => `/learn/${m.id}/`;
export const lessonPageHref = (m: Module, l: Lesson) => `/learn/${m.id}/${l.id}/`;
export const playHref = (l: Lesson) => `/lesson/${l.id}/`;
/** First plain-language sentence of a lesson, for descriptions. */
export const lessonIntro = (l: Lesson) => {
  const c = l.cards.find((x) => x.type === "discover" || x.type === "explain");
  return c && "body" in c ? c.body : l.blurb;
};
