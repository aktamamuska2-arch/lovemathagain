// The whole curriculum as a knowledge map: levels → subjects, with prerequisite links.
// "live" subjects have lessons in the app; the rest are planned.

export interface Subject { id: string; name: string; level: number; prereqs: string[]; live?: string; notes?: string; topics: string[] }
export interface Level { n: number; name: string; blurb: string }

export const LEVELS: Level[] = [
  { n: 1, name: "Dasar", blurb: "Bilangan dan cara kerjanya." },
  { n: 2, name: "Pra-aljabar & aljabar", blurb: "Huruf, persamaan, dan fungsi." },
  { n: 3, name: "Geometri & trigonometri", blurb: "Bentuk, ruang, dan sudut." },
  { n: 4, name: "Prakalkulus", blurb: "Fungsi, vektor, dan matriks." },
  { n: 5, name: "Matematika inti universitas", blurb: "Kalkulus, aljabar linear, dan peluang." },
  { n: 6, name: "Matematika lanjutan", blurb: "Matematika berbasis pembuktian." },
  { n: 7, name: "Garda depan riset", blurb: "Tempat penelitian modern berlangsung." },
];

export const SUBJECTS: Subject[] = [
  { id: "numbers", name: "Memahami bilangan", level: 1, prereqs: [], live: "counting-place-value", notes: "/notes/01-number-foundations/01-counting-place-value/", topics: ["Berhitung", "Nilai tempat", "Membandingkan", "Pembulatan", "Garis bilangan"] },
  { id: "arithmetic", name: "Aritmatika", level: 1, prereqs: ["numbers"], live: "addition-subtraction", notes: "/notes/01-number-foundations/02-addition-subtraction/", topics: ["Penjumlahan", "Pengurangan", "Perkalian", "Pembagian", "Urutan operasi"] },
  { id: "fractions", name: "Pecahan, desimal & %", level: 1, prereqs: ["arithmetic"], live: "fractions", notes: "/notes/02-fractions-decimals-integers/01-fractions/", topics: ["Pecahan", "Pecahan senilai", "Desimal", "Persentase"] },
  { id: "reasoning", name: "Penalaran matematika", level: 1, prereqs: ["arithmetic"], live: "factors-primes", notes: "/notes/01-number-foundations/06-factors-primes/", topics: ["Faktor", "Bilangan prima", "FPB & KPK", "Pembuktian awal"] },
  { id: "integers", name: "Bilangan negatif", level: 1, prereqs: ["arithmetic"], live: "negative-numbers", notes: "/notes/02-fractions-decimals-integers/05-negative-numbers/", topics: ["Garis bilangan", "Penjumlahan & pengurangan", "Perkalian & pembagian"] },
  { id: "ratio", name: "Rasio & proporsi", level: 1, prereqs: ["fractions"], live: "ratio-proportion", notes: "/notes/02-fractions-decimals-integers/04-ratio-proportion/", topics: ["Rasio", "Membagi dalam rasio", "Proporsi", "Perubahan persen", "Kecepatan"] },
  { id: "measurement", name: "Pengukuran & estimasi", level: 1, prereqs: ["arithmetic"], live: "measurement-units", notes: "/notes/02-fractions-decimals-integers/07-measurement-units/", topics: ["Satuan", "Keliling", "Luas", "Estimasi"] },
  { id: "intro-algebra", name: "Pengantar aljabar", level: 2, prereqs: ["arithmetic", "reasoning"], live: "expressions", notes: "/notes/03-algebra-i/01-expressions/", topics: ["Variabel", "Ekspresi", "Persamaan"] },
  { id: "linear", name: "Persamaan & pertidaksamaan linear", level: 2, prereqs: ["intro-algebra", "fractions"], live: "linear-equations", notes: "/notes/03-algebra-i/02-linear-equations/", topics: ["Persamaan linear", "Pertidaksamaan", "SPLDV"] },
  { id: "functions", name: "Fungsi & grafik", level: 2, prereqs: ["linear"], live: "coordinates-straight-lines", notes: "/notes/03-algebra-i/04-coordinates-straight-lines/", topics: ["Koordinat", "Gradien", "Notasi fungsi"] },
  { id: "polynomials", name: "Polinomial & kuadrat", level: 2, prereqs: ["linear"], live: "polynomials-factorising", notes: "/notes/03-algebra-i/06-polynomials-factorising/", topics: ["Faktorisasi", "Rumus kuadrat", "Parabola"] },
  { id: "exponents", name: "Pangkat, akar & logaritma", level: 2, prereqs: ["intro-algebra"], live: "powers-roots", notes: "/notes/02-fractions-decimals-integers/06-powers-roots/", topics: ["Sifat eksponen", "Bentuk akar", "Logaritma"] },
  { id: "geometry", name: "Geometri", level: 3, prereqs: ["measurement", "reasoning"], live: "lines-angles", notes: "/notes/04-geometry/01-lines-angles/", topics: ["Sudut", "Segitiga", "Lingkaran", "Kongruensi", "Pythagoras"] },
  { id: "trig", name: "Trigonometri", level: 3, prereqs: ["geometry", "functions"], live: "right-angled-trigonometry", notes: "/notes/06-trigonometry/01-right-angled-trigonometry/", topics: ["Sinus, kosinus, tangen", "Lingkaran satuan", "Identitas"] },
  { id: "coord-geometry", name: "Geometri koordinat & 3D", level: 3, prereqs: ["geometry", "functions"], notes: "/notes/04-geometry/07-vectors-in-2d/", topics: ["Jarak", "Garis", "Bangun ruang"] },
  { id: "advanced-functions", name: "Fungsi lanjutan", level: 4, prereqs: ["functions", "polynomials", "exponents"], live: "functions-in-depth", notes: "/notes/05-algebra-ii-functions/01-functions-in-depth/", topics: ["Fungsi rasional", "Transformasi", "Fungsi invers"] },
  { id: "sequences-series", name: "Barisan & deret", level: 4, prereqs: ["exponents"], notes: "/notes/05-algebra-ii-functions/04-sequences-series/", topics: ["Aritmatika", "Geometri", "Notasi sigma"] },
  { id: "complex", name: "Bilangan kompleks", level: 4, prereqs: ["polynomials", "trig"], notes: "/notes/05-algebra-ii-functions/05-complex-numbers/", topics: ["i", "Diagram Argand", "Bentuk polar"] },
  { id: "vectors-matrices", name: "Vektor & matriks", level: 4, prereqs: ["coord-geometry"], notes: "/notes/07-vectors-matrices-precalculus/02-matrices/", topics: ["Vektor", "Perkalian titik", "Matriks"] },
  { id: "calculus", name: "Kalkulus", level: 5, prereqs: ["advanced-functions", "trig", "sequences-series"], live: "limits", notes: "/notes/08-calculus-i-limits-derivatives/", topics: ["Limit", "Turunan", "Integral"] },
  { id: "multivariable", name: "Kalkulus multivariabel", level: 5, prereqs: ["calculus", "vectors-matrices"], notes: "/notes/10-university-maths-for-physics/01-multivariable-calculus/", topics: ["Turunan parsial", "Integral lipat", "Kalkulus vektor"] },
  { id: "linear-algebra", name: "Aljabar linear", level: 5, prereqs: ["vectors-matrices"], notes: "/notes/10-university-maths-for-physics/03-linear-algebra/", topics: ["Ruang vektor", "Nilai eigen", "Transformasi"] },
  { id: "probability", name: "Peluang & statistika", level: 5, prereqs: ["fractions", "sequences-series"], notes: "/notes/07-vectors-matrices-precalculus/05-statistics-probability/", topics: ["Peluang", "Distribusi", "Inferensi"] },
  { id: "discrete", name: "Matematika diskrit & logika", level: 5, prereqs: ["reasoning", "intro-algebra"], notes: "/notes/04-geometry/06-proof-reasoning/", topics: ["Logika", "Himpunan", "Kaidah pencacahan", "Graf"] },
  { id: "diff-eq", name: "Persamaan diferensial", level: 5, prereqs: ["calculus", "linear-algebra"], live: "differential-equations-first-look", notes: "/notes/09-calculus-ii-integrals-series/04-differential-equations-first-look/", topics: ["Orde pertama", "Orde kedua", "Sistem"] },
  { id: "proofs", name: "Pembuktian", level: 6, prereqs: ["discrete"], notes: "/notes/04-geometry/06-proof-reasoning/", topics: ["Induksi", "Kontradiksi", "Himpunan dan fungsi"] },
  { id: "real-analysis", name: "Analisis real", level: 6, prereqs: ["proofs", "calculus"], notes: "/notes/08-calculus-i-limits-derivatives/01-limits/", topics: ["Barisan", "Kekontinuan", "Integrasi"] },
  { id: "complex-analysis", name: "Analisis kompleks", level: 6, prereqs: ["real-analysis", "complex"], notes: "/notes/05-algebra-ii-functions/05-complex-numbers/", topics: ["Fungsi analitik", "Integral kontur"] },
  { id: "abstract-algebra", name: "Aljabar abstrak", level: 6, prereqs: ["proofs", "linear-algebra"], notes: "/notes/05-algebra-ii-functions/02-polynomials-ii/", topics: ["Grup", "Ring", "Lapangan"] },
  { id: "number-theory", name: "Teori bilangan", level: 6, prereqs: ["proofs"], notes: "/notes/01-number-foundations/06-factors-primes/", topics: ["Keterbagian", "Kongruensi", "Bilangan prima"] },
  { id: "combinatorics", name: "Kombinatorika & teori graf", level: 6, prereqs: ["discrete"], notes: "/notes/07-vectors-matrices-precalculus/05-statistics-probability/", topics: ["Pencacahan", "Graf", "Jaringan"] },
  { id: "numerical", name: "Analisis numerik & optimasi", level: 6, prereqs: ["calculus", "linear-algebra"], notes: "/notes/09-calculus-ii-integrals-series/05-infinite-series/", topics: ["Aproksimasi", "Optimasi"] },
  { id: "pde", name: "Persamaan diferensial parsial", level: 6, prereqs: ["diff-eq", "multivariable"], notes: "/notes/10-university-maths-for-physics/04-second-order-odes/", topics: ["Panas", "Gelombang", "Laplace"] },
  { id: "topology", name: "Topologi", level: 7, prereqs: ["real-analysis"], notes: "/notes/10-university-maths-for-physics/", topics: ["Himpunan terbuka", "Kekontinuan", "Kekompakan"] },
  { id: "measure", name: "Teori ukuran & peluang", level: 7, prereqs: ["real-analysis", "probability"], notes: "/notes/10-university-maths-for-physics/05-probability-for-physics/", topics: ["Ukuran", "Integrasi"] },
  { id: "functional", name: "Analisis fungsional", level: 7, prereqs: ["real-analysis", "linear-algebra"], notes: "/notes/10-university-maths-for-physics/03-linear-algebra/", topics: ["Ruang Banach", "Ruang Hilbert"] },
  { id: "diff-geometry", name: "Geometri diferensial", level: 7, prereqs: ["multivariable", "topology"], notes: "/notes/10-university-maths-for-physics/02-vector-calculus/", topics: ["Kurva", "Permukaan", "Manifold"] },
  { id: "algebraic-geometry", name: "Geometri aljabar", level: 7, prereqs: ["abstract-algebra"], notes: "/notes/07-vectors-matrices-precalculus/03-conic-sections/", topics: ["Varietas", "Skema"] },
  { id: "category", name: "Teori kategori & himpunan", level: 7, prereqs: ["abstract-algebra", "proofs"], notes: "/notes/04-geometry/06-proof-reasoning/", topics: ["Kategori", "Aksioma himpunan"] },
  { id: "math-physics", name: "Fisika matematika", level: 7, prereqs: ["pde", "linear-algebra"], notes: "/notes/10-university-maths-for-physics/", topics: ["Mekanika", "Medan", "Kuantum"] },
  { id: "information", name: "Teori informasi", level: 7, prereqs: ["probability"], notes: "/notes/10-university-maths-for-physics/05-probability-for-physics/", topics: ["Entropi", "Pengodean"] },
];

export const PATHWAYS = [
  { id: "pure", name: "Matematika murni", subjects: ["proofs", "real-analysis", "abstract-algebra", "number-theory", "topology"] },
  { id: "applied", name: "Matematika terapan", subjects: ["calculus", "diff-eq", "numerical", "pde"] },
  { id: "stats", name: "Peluang & statistika", subjects: ["probability", "measure", "information"] },
  { id: "discrete", name: "Matematika diskrit", subjects: ["discrete", "combinatorics", "number-theory"] },
  { id: "finance", name: "Matematika keuangan", subjects: ["probability", "calculus", "numerical"] },
  { id: "physics", name: "Fisika matematika", subjects: ["calculus", "linear-algebra", "diff-eq", "multivariable", "math-physics"] },
];
