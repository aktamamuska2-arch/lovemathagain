import type { Lesson, Module } from "@/lib/course/types";

// Fase 9: Kalkulus II — seluruh 38 pelajaran inti pada Unit 1–5.
// Urutan dan slug mempertahankan content/curriculum.json secara identik.
// Setiap pelajaran mengikuti alur Temukan → Pahami → Visualisasikan → Contoh Terbimbing → Latihan → Penerapan/Tantangan.

const L: Lesson[] = [
  /* ==================== UNIT 1: DASAR INTEGRASI (6 pelajaran) ==================== */
  {
    id: "antiderivatives",
    title: "Antiturunan",
    blurb: "Menjalankan diferensiasi secara mundur — dan mengapa + C selalu wajib.",
    concepts: ["integration"],
    skills: ["calc-definite-int"],
    cards: [
      { type: "discover", title: "Membalikkan gradien", body: "Jika $F'(x) = 2x$, maka $F(x)$ bisa berupa $x^2$, $x^2 + 7$, atau $x^2 - 100$. Menggeser grafik naik-turun tak pernah mengubah gradiennya, sehingga tak hingga banyak antiturunan berbeda oleh konstanta $C$." },
      { type: "explain", title: "Antiturunan umum", body: "Fungsi $F$ disebut **antiturunan** dari $f$ jika $F'(x) = f(x)$. Pada suatu selang, antiturunan paling umumnya adalah $F(x) + C$." },
      { type: "practice", skill: "calc-definite-int", count: 2, level: 1 },
    ],
  },
  {
    id: "indefinite-integrals-of-standard-functions",
    title: "Integral tak tentu fungsi standar",
    blurb: "Kumpulan rumus utama hasil membalik turunan dasar.",
    concepts: ["integration"],
    skills: ["calc-definite-int"],
    cards: [
      {
        type: "explain",
        title: "Rumus integral inti (radian)",
        body: "- $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$ ($n \\ne -1$)\n- $\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$\n- $\\int e^x\\,dx = e^x + C$\n- $\\int \\sin x\\,dx = -\\cos x + C$, $\\quad \\int \\cos x\\,dx = \\sin x + C$\n- $\\int \\sec^2 x\\,dx = \\tan x + C$, $\\quad \\int \\dfrac{1}{1+x^2}\\,dx = \\arctan x + C$",
      },
      { type: "practice", skill: "calc-definite-int", count: 3, level: 1 },
    ],
  },
  {
    id: "area-and-riemann-sums",
    title: "Luas dan jumlah Riemann",
    blurb: "Iris daerah lengkung menjadi persegi panjang tipis lalu biarkan n → ∞.",
    concepts: ["integration"],
    skills: ["calc-riemann"],
    cards: [
      {
        type: "explore",
        title: "Haluskan jumlah Riemann",
        body: "Naikkan $n$ dari $4$ ke $40$ dan bandingkan hampiran **Kiri**, **Tengah**, **Kanan**, dan **Trap** terhadap nilai integral eksaknya.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "integral-explorer",
            preset: "poly",
            initialN: 6,
            initialMethod: "left",
            guidedPrompt: "Bandingkan **Kiri** vs **Tengah** saat $n = 6$. Mana yang memberi galat lebih kecil pada kurva cekung $x^2 + 0.5$?",
          },
        },
      },
      { type: "practice", skill: "calc-riemann", count: 3, level: 1 },
    ],
  },
  {
    id: "definite-integrals",
    title: "Integral tentu",
    blurb: "Luas bersih bertanda dari x = a sampai x = b.",
    concepts: ["integration"],
    skills: ["calc-definite-int"],
    cards: [
      {
        type: "explore",
        title: "Luas bertanda vs luas geometris",
        body: "Daerah di bawah sumbu-$x$ memberi sumbangan **negatif** (merah) pada integral tentu $\\int_a^b f(x)\\,dx$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "integral-explorer",
            preset: "signed",
            initialN: 16,
            initialMethod: "mid",
            challenge: {
              question: "Untuk $f(x) = x - 1.5$ pada $[0, 3]$, berapakah integral tentu **bertanda** $\\int_0^3 (x - 1.5)\\,dx$?",
              options: [
                { text: "$0$", correct: true, why: "Segitiga negatif pada $[0, 1.5]$ tepat meniadakan segitiga positif pada $[1.5, 3]$!" },
                { text: "$2.25$", why: "Itu adalah luas geometris total $\\int |x - 1.5|\\,dx$." },
                { text: "$-1.5$", why: "Periksa simetri terhadap $x = 1.5$." },
              ],
              explain: "Integral tentu menghitung luas bersih bertanda; memecah di $x = 1.5$ memberi $-1.125 + 1.125 = 0$.",
            },
          },
        },
      },
      { type: "practice", skill: "calc-definite-int", count: 3, level: 2 },
    ],
  },
  {
    id: "fundamental-theorem-of-calculus",
    title: "Teorema dasar kalkulus",
    blurb: "Jembatan agung yang menyatukan gradien dan luas.",
    concepts: ["integration"],
    skills: ["calc-definite-int"],
    cards: [
      {
        type: "explain",
        title: "Kedua bagian Teorema Dasar Kalkulus",
        body: "**Bagian 1:** Jika $F(x) = \\int_a^x f(t)\\,dt$ (untuk $f$ kontinu), maka $F'(x) = f(x)$.\n\n**Bagian 2:** Jika $F'(x) = f(x)$, maka $\\int_a^b f(x)\\,dx = F(b) - F(a)$.",
      },
      {
        type: "explore",
        title: "Amati akumulasi F(x) = ∫₀ˣ (t² − 1) dt",
        body: "Geser batas atas $b$ dan lihat kurva akumulasi hijau $F(x)$ mencapai minimum lokal tepat ketika $f(x) = x^2 - 1$ melintasi negatif ke positif di $x = 1$!",
        widget: {
          kind: "calc-lab",
          lab: { type: "integral-explorer", preset: "ftc", initialN: 20, initialMethod: "mid" },
        },
      },
      { type: "practice", skill: "calc-definite-int", count: 3, level: 2 },
    ],
  },
  {
    id: "displacement-from-velocity",
    title: "Perpindahan dari kecepatan",
    blurb: "Perpindahan bersih adalah ∫ v dt; jarak total adalah ∫ |v| dt.",
    concepts: ["integration"],
    skills: ["calc-definite-int"],
    cards: [
      { type: "explain", title: "Integralkan kecepatan untuk mendapat perpindahan", body: "$$\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt, \\qquad \\text{Jarak} = \\int_{t_1}^{t_2} |v(t)|\\,dt.$$" },
      { type: "practice", skill: "calc-definite-int", count: 2, level: 2 },
    ],
  },

  /* ==================== UNIT 2: TEKNIK INTEGRASI (9 pelajaran) ==================== */
  {
    id: "substitution-i",
    title: "Substitusi I",
    blurb: "Membalik aturan rantai dengan pemisalan u = g(x).",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explore",
        title: "Pergantian variabel melestarikan luas",
        body: "Lihat bagaimana memilih $u = x^2$ menyederhanakan $\\int_0^2 2x e^{x^2}\\,dx$ menjadi $\\int_0^4 e^u\\,du$.",
        widget: { kind: "calc-lab", lab: { type: "technique-explorer", preset: "u-sub" } },
      },
      { type: "practice", skill: "calc-int-techniques", count: 3, level: 1 },
    ],
  },
  {
    id: "substitution-ii",
    title: "Substitusi II",
    blurb: "Mengubah batas dengan rapi serta menangani variasi aljabar.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      { type: "explain", title: "Selalu ubah batasnya sekalian", body: "Untuk integral tentu $\\int_a^b f(g(x))g'(x)\\,dx$, ubah batas menjadi $u(a)$ dan $u(b)$ agar tidak perlu mensubstitusi balik ke $x$." },
      { type: "practice", skill: "calc-int-techniques", count: 3, level: 2 },
    ],
  },
  {
    id: "integration-by-parts",
    title: "Integrasi parsial",
    blurb: "Membalik aturan perkalian: ∫ u dv = uv − ∫ v du.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explore",
        title: "Bukti persegi panjang geometris",
        body: "Luas biru $\\int u\\,dv$ dan luas oranye $\\int v\\,du$ tepat mengisi persegi panjang seluas $u\\cdot v$!",
        widget: { kind: "calc-lab", lab: { type: "technique-explorer", preset: "ibp" } },
      },
      { type: "explain", title: "Panduan LIATE untuk memilih u", body: "Pilih $u$ sesuai urutan prioritas: **L**ogaritma, **I**nvers trigonometri, **A**ljabar ($x^n$), **T**rigonometri, **E**ksponensial." },
      { type: "practice", skill: "calc-int-techniques", count: 3, level: 1 },
    ],
  },
  {
    id: "repeated-integration-by-parts",
    title: "Integrasi parsial berulang",
    blurb: "Metode tabel dan integral bumerang klasik ∫ eˣ sin x dx.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explain",
        title: "Saat integral kembali ke bentuk asal",
        body: "Menerapkan integrasi parsial dua kali pada $I = \\int e^x \\sin x\\,dx$ menghasilkan $I = e^x\\sin x - e^x\\cos x - I$. Tambahkan $I$ di kedua ruas:\n\n$$I = \\frac{1}{2}e^x(\\sin x - \\cos x) + C.$$",
      },
      { type: "practice", skill: "calc-int-techniques", count: 2, level: 2 },
    ],
  },
  {
    id: "trig-integrals",
    title: "Integral trigonometri",
    blurb: "Memakai identitas Pythagoras dan sudut paruh untuk pangkat sin, cos, tan, sec.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explain",
        title: "Pangkat ganjil vs genap",
        body: "- **Pangkat ganjil $\\sin$ atau $\\cos$:** sisihkan satu faktor untuk $du$ lalu ubah sisanya dengan $\\sin^2 x + \\cos^2 x = 1$.\n- **Pangkat genap:** gunakan $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ dan $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$.",
      },
      { type: "practice", skill: "calc-int-techniques", count: 2, level: 2 },
    ],
  },
  {
    id: "trig-substitution",
    title: "Substitusi trigonometri",
    blurb: "Hilangkan √(a² − x²), √(a² + x²), dan √(x² − a²) lewat segitiga siku-siku.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explore",
        title: "Segitiga bantu untuk √(a² − x²)",
        body: "Geser $x = 3\\sin\\theta$ dan lihat sisi samping $\\sqrt{9 - x^2} = 3\\cos\\theta$ ikut berubah langsung!",
        widget: { kind: "calc-lab", lab: { type: "technique-explorer", preset: "trig-sub" } },
      },
      { type: "practice", skill: "calc-int-techniques", count: 2, level: 2 },
    ],
  },
  {
    id: "partial-fractions-i",
    title: "Pecahan parsial I",
    blurb: "Pecah fungsi rasional berfaktor linear berbeda menjadi logaritma mudah.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explore",
        title: "Uraikan menjadi logaritma sederhana",
        body: "Memecah $\\frac{1}{x(x+1)}$ menjadi $\\frac{1}{x} - \\frac{1}{x+1}$ mengubah pecahan rumit jadi logaritma instan.",
        widget: { kind: "calc-lab", lab: { type: "technique-explorer", preset: "partial-fractions" } },
      },
      { type: "practice", skill: "calc-int-techniques", count: 2, level: 1 },
    ],
  },
  {
    id: "partial-fractions-ii",
    title: "Pecahan parsial II",
    blurb: "Faktor linear berulang dan kuadrat tak tereduksi.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explain",
        title: "Aturan dekomposisi umum",
        body: "- Faktor berulang $(x-a)^2$: sertakan $\\frac{A}{x-a} + \\frac{B}{(x-a)^2}$.\n- Kuadrat tak tereduksi $(x^2+k)$: sertakan $\\frac{Cx + D}{x^2 + k}$ (terpecah menjadi $\\ln$ dan $\\arctan$!).\n- Jika derajat atas $\\ge$ derajat bawah: lakukan pembagian panjang polinomial dulu.",
      },
      { type: "practice", skill: "calc-int-techniques", count: 2, level: 3 },
    ],
  },
  {
    id: "improper-integrals",
    title: "Integral tak wajar",
    blurb: "Selang tak hingga dan asimtot tegak yang dihitung lewat limit.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "explore",
        title: "Mengapa 1/x² konvergen sedangkan 1/x divergen",
        body: "Dorong batas $R$ menuju $20$ dan bandingkan $\\ln R$ terhadap $1 - 1/R$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "technique-explorer",
            preset: "improper",
            guidedPrompt: "Bandingkan kedua luas saat $R$ bergerak dari $2$ ke $20$. Lihat $1/x$ terus menanjak tanpa batas, sedangkan $1/x^2$ tertahan di bawah $1$.",
          },
        },
      },
      { type: "practice", skill: "calc-int-techniques", count: 3, level: 2 },
    ],
  },

  /* ==================== UNIT 3: PENGGUNAAN INTEGRAL (7 pelajaran) ==================== */
  {
    id: "area-between-curves",
    title: "Luas di antara dua kurva",
    blurb: "Integralkan kurva atas dikurangi kurva bawah (atau kanan dikurangi kiri).",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      { type: "explain", title: "Selalu atas dikurangi bawah", body: "$$A = \\int_a^b [f_{\\text{atas}}(x) - f_{\\text{bawah}}(x)]\\,dx.$$\nCari titik potongnya terlebih dahulu; pecah integral jika kedua kurva saling bersilangan!" },
      { type: "practice", skill: "calc-int-apps", count: 3, level: 1 },
    ],
  },
  {
    id: "volumes-of-revolution-discs",
    title: "Volume benda putar: cakram",
    blurb: "Tumpuk irisan lingkaran bervolume π[R(x)]² dx.",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      {
        type: "explore",
        title: "Putar y = √x menjadi paraboloid 3D",
        body: "Putar benda 3D-nya lalu geser irisan cakram emas sepanjang sumbu-$x$!",
        widget: { kind: "calc-lab", lab: { type: "solid-revolution-lab", preset: "disc" } },
      },
      { type: "practice", skill: "calc-int-apps", count: 2, level: 1 },
    ],
  },
  {
    id: "volumes-washers-and-shells",
    title: "Volume: cincin dan kulit tabung",
    blurb: "Daerah berongga dan metode kulit tabung V = ∫ 2π r h dx.",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      {
        type: "explore",
        title: "Bandingkan metode cincin dan kulit tabung",
        body: "Beralih antara **Cincin** $\\pi(R^2 - r^2)$ dan **Kulit tabung** $2\\pi r h$ sambil memutar model 3D-nya.",
        widget: { kind: "calc-lab", lab: { type: "solid-revolution-lab", preset: "washer" } },
      },
      { type: "practice", skill: "calc-int-apps", count: 2, level: 2 },
    ],
  },
  {
    id: "arc-length-integrals",
    title: "Panjang busur",
    blurb: "Teorema Pythagoras pada potongan kurva yang sangat kecil.",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      { type: "explain", title: "Rumus panjang busur", body: "Tiap segmen kecil memiliki panjang $ds = \\sqrt{dx^2 + dy^2} = \\sqrt{1 + [f'(x)]^2}\\,dx$, sehingga:\n\n$$L = \\int_a^b \\sqrt{1 + [f'(x)]^2}\\,dx.$$" },
      { type: "practice", skill: "calc-int-apps", count: 2, level: 2 },
    ],
  },
  {
    id: "work-done-by-a-variable-force",
    title: "Usaha oleh gaya berubah",
    blurb: "Pegas (hukum Hooke), gravitasi, dan pemompaan air.",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      { type: "explain", title: "Menjumlahkan usaha sangat kecil F(x) dx", body: "$$W = \\int_a^b F(x)\\,dx.$$\nUntuk pegas dengan $F(x) = kx$, diperoleh $W = \\frac{1}{2}kd^2$." },
      { type: "practice", skill: "calc-int-apps", count: 3, level: 1 },
    ],
  },
  {
    id: "centre-of-mass",
    title: "Pusat massa",
    blurb: "Menemukan titik keseimbangan tepat melalui momen.",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      { type: "explain", title: "Rumus titik keseimbangan", body: "Untuk batang 1D berkerapatan $\\rho(x)$ pada $[a,b]$:\n\n$$\\bar{x} = \\frac{\\int_a^b x\\,\\rho(x)\\,dx}{\\int_a^b \\rho(x)\\,dx}.$$" },
      { type: "practice", skill: "calc-int-apps", count: 2, level: 2 },
    ],
  },
  {
    id: "average-value-of-a-function",
    title: "Nilai rata-rata fungsi",
    blurb: "Tinggi rata-rata sebuah kurva kontinu pada [a, b].",
    concepts: ["int-apps"],
    skills: ["calc-int-apps"],
    cards: [
      { type: "explain", title: "Teorema Nilai Rata-Rata untuk Integral", body: "$$f_{\\text{rata-rata}} = \\frac{1}{b - a}\\int_a^b f(x)\\,dx.$$" },
      { type: "practice", skill: "calc-int-apps", count: 3, level: 1 },
    ],
  },

  /* ==================== UNIT 4: PERSAMAAN DIFERENSIAL (6 pelajaran) ==================== */
  {
    id: "what-a-differential-equation-is",
    title: "Apa itu persamaan diferensial",
    blurb: "Persamaan yang tidak diketahuinya adalah fungsi, bukan sekadar angka.",
    concepts: ["odes"],
    skills: ["calc-odes"],
    cards: [
      { type: "discover", title: "Alam menulis hukumnya lewat turunan", body: "Kopi yang mendingin, penerjun yang jatuh, populasi yang tumbuh, dan pegas berosilasi semuanya menjelaskan seberapa cepat suatu besaran berubah berdasarkan nilainya saat itu." },
      { type: "explore", title: "Visualisasikan keluarga solusi", body: "Ubah nilai awal $y(0)$ dan amati kurva solusi mengikuti panah-panah medan arah!", widget: { kind: "calc-lab", lab: { type: "ode-lab", preset: "growth" } } },
      { type: "practice", skill: "calc-odes", count: 2, level: 1 },
    ],
  },
  {
    id: "separable-equations",
    title: "Persamaan terpisah",
    blurb: "Kumpulkan semua y bersama dy, semua x bersama dx, lalu integralkan kedua ruas.",
    concepts: ["odes"],
    skills: ["calc-odes"],
    cards: [
      { type: "explain", title: "Pemisahan variabel", body: "Jika $\\dfrac{dy}{dx} = g(x)h(y)$, pisahkan menjadi $\\int \\dfrac{dy}{h(y)} = \\int g(x)\\,dx$, lalu gunakan kondisi awal untuk mencari $C$." },
      { type: "practice", skill: "calc-odes", count: 2, level: 1 },
    ],
  },
  {
    id: "growth-and-decay-models",
    title: "Model pertumbuhan dan peluruhan",
    blurb: "Dinamika populasi eksponensial dan logistik.",
    concepts: ["odes"],
    skills: ["calc-odes"],
    cards: [
      {
        type: "explore",
        title: "Daya dukung logistik & titik setimbang",
        body: "Atur nilai awal $y(0)$ di bawah maupun di atas kesetimbangan $y = 4$, lalu amati kestabilannya!",
        widget: { kind: "calc-lab", lab: { type: "ode-lab", preset: "logistic" } },
      },
      { type: "practice", skill: "calc-odes", count: 2, level: 2 },
    ],
  },
  {
    id: "newtons-law-of-cooling",
    title: "Hukum pendinginan Newton",
    blurb: "Benda mendingin sebanding dengan selisih suhunya terhadap lingkungan.",
    concepts: ["odes"],
    skills: ["calc-odes"],
    cards: [
      {
        type: "explore",
        title: "Mendekati suhu ruang secara asimtotik",
        body: "Geser suhu awal $T(0)$ di atas atau di bawah suhu ruang $T = 1$.",
        widget: { kind: "calc-lab", lab: { type: "ode-lab", preset: "cooling" } },
      },
      { type: "practice", skill: "calc-odes", count: 2, level: 1 },
    ],
  },
  {
    id: "first-order-linear-equations",
    title: "Persamaan linear orde satu",
    blurb: "Pecahkan dy/dx + P(x)y = Q(x) dengan faktor integrasi μ(x).",
    concepts: ["odes"],
    skills: ["calc-odes"],
    cards: [
      { type: "explain", title: "Trik faktor integrasi", body: "Kalikan dengan $\\mu(x) = e^{\\int P(x)\\,dx}$. Ruas kiri langsung menyatu menjadi $\\frac{d}{dx}[\\mu(x)y]$, sehingga tinggal integralkan sekali lalu bagi dengan $\\mu(x)$!" },
      { type: "practice", skill: "calc-odes", count: 2, level: 2 },
    ],
  },
  {
    id: "slope-fields-and-eulers-method",
    title: "Medan arah dan metode Euler",
    blurb: "Langkah numerik saat solusi aljabar eksak tidak tersedia.",
    concepts: ["odes"],
    skills: ["calc-odes"],
    cards: [
      {
        type: "explore",
        title: "Perkecil langkah Euler h untuk meningkatkan akurasi",
        body: "Turunkan $h$ dari $1.0$ ke $0.15$ dan lihat garis patah merah Euler semakin memeluk kurva solusi eksak hijau!",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "ode-lab",
            preset: "euler",
            guidedPrompt: "Bandingkan galat Euler saat $h = 1.0$, $h = 0.5$, dan $h = 0.2$. Memangkas $h$ setengahnya kira-kira membagi dua galatnya!",
          },
        },
      },
      { type: "practice", skill: "calc-odes", count: 3, level: 2 },
    ],
  },

  /* ==================== UNIT 5: DERET TAK HINGGA (10 pelajaran) ==================== */
  {
    id: "convergence-of-sequences",
    title: "Kekonvergenan barisan",
    blurb: "Apakah daftar diskrit a₁, a₂, a₃, … menetap pada satu limit?",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explore",
        title: "Amati aₙ = 1 + (−1)ⁿ/n menuju L = 1",
        body: "Naikkan $N$ dari $4$ ke $24$ dan lihat titik-titik berganti tanda semakin merapat ke garis $y = 1$.",
        widget: { kind: "calc-lab", lab: { type: "series-lab", preset: "sequence" } },
      },
      { type: "practice", skill: "calc-series", count: 2, level: 1 },
    ],
  },
  {
    id: "series-and-convergence",
    title: "Deret dan kekonvergenan",
    blurb: "Deret konvergen iff barisan jumlah parsialnya Sₙ konvergen.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explore",
        title: "Jumlah parsial Σ (1/2)ᵏ",
        body: "Lihat setiap langkah memangkas setengah dari sisa jarak menuju $1$!",
        widget: { kind: "calc-lab", lab: { type: "series-lab", preset: "partial-sums" } },
      },
      { type: "practice", skill: "calc-series", count: 3, level: 1 },
    ],
  },
  {
    id: "divergence-and-integral-tests",
    title: "Uji divergensi dan uji integral",
    blurb: "Membandingkan jumlah tak hingga dengan integral tak wajar.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explain",
        title: "Dua uji wajib",
        body: "- **Uji divergensi (suku ke-$n$):** Jika $\\lim a_n \\ne 0$, maka deret **divergen**. (Awas: $a_n \\to 0$ BELUM tentu konvergen!)\n- **Deret-$p$:** $\\sum \\frac{1}{n^p}$ konvergen iff $p > 1$.",
      },
      { type: "practice", skill: "calc-series", count: 3, level: 1 },
    ],
  },
  {
    id: "comparison-tests",
    title: "Uji perbandingan",
    blurb: "Perbandingan langsung dan limit terhadap deret-p serta deret geometri.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      { type: "explain", title: "Membatasi deret yang belum dikenal", body: "Untuk $0 \\le a_n \\le b_n$: jika $\\sum b_n$ konvergen maka $\\sum a_n$ konvergen; jika $\\sum a_n$ divergen maka $\\sum b_n$ divergen." },
      { type: "practice", skill: "calc-series", count: 2, level: 2 },
    ],
  },
  {
    id: "ratio-test",
    title: "Uji rasio",
    blurb: "Uji andalan untuk faktorial dan eksponensial.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      { type: "explain", title: "Menghitung L = lim |aₙ₊₁ / aₙ|", body: "- $L < 1$: **konvergen mutlak**\n- $L > 1$: **divergen**\n- $L = 1$: belum dapat disimpulkan (pakai uji lain!)" },
      { type: "practice", skill: "calc-series", count: 2, level: 2 },
    ],
  },
  {
    id: "alternating-series",
    title: "Deret bolak-balik",
    blurb: "Pergantian tanda bisa menyelamatkan kekonvergenan — bersyarat vs mutlak.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      { type: "explain", title: "Uji Deret Bolak-Balik Leibniz", body: "$\\sum (-1)^{n-1} b_n$ konvergen jika $b_n > 0$ **turun** dan $b_n \\to 0$. Deret harmonik bolak-balik $\\sum (-1)^{n-1}/n = \\ln 2$ konvergen bersyarat!" },
      { type: "practice", skill: "calc-series", count: 2, level: 2 },
    ],
  },
  {
    id: "power-series",
    title: "Deret pangkat",
    blurb: "Polinomial tak hingga beserta jari-jari kekonvergenannya R.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explore",
        title: "Amati Σ xᵏ menempel ke 1/(1 − x) pada |x| < 1",
        body: "Naikkan derajat $n$ dan lihat ketepatan meningkat pesat di dalam $(-1, 1)$ sementara gagal di luar!",
        widget: { kind: "calc-lab", lab: { type: "series-lab", preset: "taylor-geom" } },
      },
      { type: "practice", skill: "calc-series", count: 2, level: 2 },
    ],
  },
  {
    id: "taylor-and-maclaurin-series",
    title: "Deret Taylor dan Maclaurin",
    blurb: "Menyamakan semua turunan di satu titik untuk membangun ulang seluruh fungsi.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explain",
        title: "Rumus Taylor",
        body: "$$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x - a)^n.$$\nSaat $a = 0$, deret ini disebut **deret Maclaurin**.",
      },
      {
        type: "explore",
        title: "Telusuri hampiran ln(1 + x)",
        body: "Geser derajat $n$ dari $1$ ke $10$ dan uji titik di dalam maupun melewati $x = 1$.",
        widget: { kind: "calc-lab", lab: { type: "series-lab", preset: "taylor-ln" } },
      },
      { type: "practice", skill: "calc-series", count: 3, level: 2 },
    ],
  },
  {
    id: "series-for-e-x-sin-x-cos-x",
    title: "Deret untuk e^x, sin x, cos x",
    blurb: "Tiga deret permata yang menyatukan kalkulus dan rumus Euler.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explore",
        title: "Amati Pₙ(x) memeluk eˣ dan sin(x)",
        body: "Beralih antara **eˣ**, **sin x**, dan **cos x** lalu naikkan derajat $n$ untuk melihat galatnya anjlok!",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "series-lab",
            preset: "taylor-exp",
            guidedPrompt: "Atur derajat $n = 5$ pada **sin x**. Perhatikan betapa rapi polinomial itu mengikuti seluruh gelombang dari $-\\pi$ sampai $+\\pi$!",
          },
        },
      },
      { type: "practice", skill: "calc-series", count: 3, level: 2 },
    ],
  },
  {
    id: "small-angle-approximations",
    title: "Hampiran sudut kecil",
    blurb: "Mengapa fisika menyederhanakan sin θ ≈ θ dan cos θ ≈ 1 − θ²/2 (dalam radian).",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "explore",
        title: "Seberapa dekat sin(x) dengan x di sekitar 0?",
        body: "Geser titik uji $x$ mendekati $0$ pada lab Maclaurin **sin x** untuk membuktikan betapa kecil galatnya!",
        widget: { kind: "calc-lab", lab: { type: "series-lab", preset: "taylor-sin" } },
      },
      { type: "practice", skill: "calc-series", count: 2, level: 1 },
    ],
  },
];

export const p9: Module = {
  id: "calculus-ii",
  title: "Kalkulus II: integral & deret",
  description: "Seluruh 38 pelajaran inti mencakup integrasi, teknik integral, volume 3D, persamaan diferensial, dan deret tak hingga.",
  colour: "#C026D3",
  soft: "#FDF4FF",
  glyph: "∫",
  lessons: L,
};
