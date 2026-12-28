import type { Lesson, Module } from "@/lib/course/types";

// Fase 8: Kalkulus I — seluruh 35 pelajaran inti pada Unit 1–4.
// Urutan dan slug mempertahankan content/curriculum.json secara identik.
// Setiap pelajaran mengikuti alur Temukan → Pahami → Visualisasikan → Contoh Terbimbing → Latihan → Penerapan/Tantangan.
// Seluruh kalkulus trigonometri menggunakan satuan radian.

const L: Lesson[] = [
  /* ==================== UNIT 1: LIMIT (7 pelajaran) ==================== */
  {
    id: "idea-of-a-limit",
    title: "Gagasan limit",
    blurb: "Nilai yang didekati sebuah fungsi tetap penting meskipun titiknya sendiri berlubang.",
    concepts: ["limits"],
    skills: ["calc-limit-poly"],
    cards: [
      {
        type: "discover",
        title: "Lubang kecil di jalan",
        body: "Perhatikan $f(x) = \\dfrac{x^2 - 1}{x - 1}$. Saat $x = 1$ kita memperoleh $\\frac{0}{0}$ yang tak terdefinisi — sebuah lubang kecil pada kurva.\n\nNamun untuk $x = 0.99$, $f(x) = 1.99$; untuk $x = 1.001$, $f(x) = 2.001$. Kalkulus bertanya: **nilai berapa yang didekati $f(x)$ saat $x$ semakin dekat ke $1$?**",
      },
      {
        type: "explain",
        title: "Mendekati, bukan harus tiba",
        body: "Kita menulis $\\lim_{x \\to a} f(x) = L$ bila $f(x)$ dapat dibuat sedekat mungkin ke $L$ cukup dengan menjaga $x$ cukup dekat ke $a$ — dengan syarat $x \\ne a$.\n\n- Nilai $f(a)$ sendiri boleh **berbeda** dari $L$, atau bahkan **tak terdefinisi**.\n- Yang menentukan adalah *lingkungan sekitar* $a$ dari kedua arah.",
      },
      {
        type: "explore",
        title: "Dekati lubang yang dapat dihapus",
        body: "Geser $x$ semakin dekat ke $1$ dari kiri dan kanan, lalu amati bagaimana $f(x)$ mengunci ke $2$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "limit-explorer",
            preset: "hole",
            title: "Diskontinuitas terhapuskan di x = 1",
            guidedPrompt: "Geser $x$ ke $0.9$, $0.98$, dan $1.02$. Perhatikan bahwa $f(1)$ tak terdefinisi, namun limit kiri dan kanan sama-sama mendekati $L = 2$.",
            challenge: {
              question: "Di sekitar $x = 1$, berapakah $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$?",
              options: [
                { text: "Tidak ada (tak terdefinisi)", why: "Limit mengabaikan apa yang terjadi tepat *di* $x = 1$; limit hanya mengamati nilai di sekitarnya." },
                { text: "$0$", why: "Bentuk $0/0$ adalah bentuk tak tentu, bukan otomatis bernilai $0$." },
                { text: "$2$", correct: true, why: "Untuk $x \\ne 1$, $(x^2 - 1)/(x - 1) = x + 1 \\to 2$." },
                { text: "$1$", why: "Faktorkan pembilang menjadi $(x - 1)(x + 1)$ lalu substitusikan $x = 1$." },
              ],
              explain: "Mencoret faktor $(x - 1)$ sah untuk semua $x \\ne 1$, sehingga tersisa $x + 1 \\to 2$.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Mencoret faktor penyebab lubang",
        problem: "Hitung $\\lim_{x \\to 3} \\dfrac{x^2 - 9}{x - 3}$.",
        steps: [
          "Uji substitusi langsung: $\\dfrac{3^2 - 9}{3 - 3} = \\dfrac{0}{0}$ (bentuk tak tentu).",
          "Faktorkan pembilang: $x^2 - 9 = (x - 3)(x + 3)$.",
          "Untuk $x \\ne 3$, coret $(x - 3)$ sehingga tersisa $x + 3$.",
          "Substitusikan $x = 3$: $\\lim_{x \\to 3} (x + 3) = 6$.",
        ],
      },
      { type: "practice", skill: "calc-limit-poly", count: 3, level: 2 },
      {
        type: "apply",
        title: "Tantangan kompetisi",
        body: "Terkadang lubang tersembunyi di balik bentuk akar, bukan sekadar kuadrat.",
        q: {
          kind: "numeric",
          concept: "limits",
          answer: 0.25,
          prompt: "Hitung $\\lim_{x \\to 4} \\dfrac{\\sqrt{x} - 2}{x - 4}$.",
          hint: "Faktorkan penyebut menjadi $(\\sqrt{x} - 2)(\\sqrt{x} + 2)$, atau kalikan pembilang dan penyebut dengan $\\sqrt{x} + 2$.",
          mistakes: [{ value: 0, why: "Bentuknya $0/0$, jadi sederhanakan secara aljabar terlebih dahulu sebelum memasukkan $x = 4$." }],
          explain: "Karena $x - 4 = (\\sqrt{x} - 2)(\\sqrt{x} + 2)$, untuk $x \\ne 4$ pecahannya menjadi $\\frac{1}{\\sqrt{x} + 2} \\to \\frac{1}{2 + 2} = 0.25$.",
        },
      },
    ],
  },
  {
    id: "limits-from-graphs-and-tables",
    title: "Limit dari grafik dan tabel",
    blurb: "Baca perilaku limit secara numerik dan visual — sekaligus kenali jebakannya.",
    concepts: ["limits"],
    skills: ["calc-limit-poly"],
    cards: [
      {
        type: "discover",
        title: "Memperbesar tren nilai",
        body: "Saat manipulasi aljabar belum tampak jelas, tabel nilai di sekitar $a$ (seperti $a \\pm 0.1,\\; a \\pm 0.01,\\; a \\pm 0.001$) serta grafik yang jernih menunjukkan apakah $f(x)$ menuju satu nilai atau justru terpecah.",
      },
      {
        type: "explain",
        title: "Tiga cara sebuah limit dapat gagal",
        body: "- **Loncatan:** Sisi kiri dan kanan mendekati angka yang berbeda.\n- **Meledak tak terbatas:** Nilai melesat ke $+\\infty$ atau $-\\infty$ (asimtot tegak).\n- **Osilasi liar:** Seperti $\\sin(1/x)$ di dekat $0$, nilai berayun tanpa henti dan tak pernah tenang.",
      },
      {
        type: "explore",
        title: "Bandingkan lubang, loncatan, dan asimtot",
        body: "Ganti tab preset untuk melihat tiga perilaku grafik klasik di sekitar $x = 1$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "limit-explorer",
            preset: "jump",
            guidedPrompt: "Bandingkan tab **Lubang**, **Loncat**, dan **Asimtot**. Pada tab mana $L^-$ dan $L^+$ sepakat pada satu bilangan berhingga?",
          },
        },
      },
      {
        type: "example",
        title: "Membaca tabel numerik",
        problem: "Misalkan $g(1.9) = 3.61$, $g(1.99) = 3.9601$, $g(2.01) = 4.0401$, dan $g(2.1) = 4.41$. Perkirakan $\\lim_{x \\to 2} g(x)$.",
        steps: [
          "Dari kiri ($x \\to 2^-$), nilai menanjak mendekati $4$.",
          "Dari kanan ($x \\to 2^+$), nilai turun mendekati $4$.",
          "Kedua sisi konvergen ke angka yang sama, maka $\\lim_{x \\to 2} g(x) = 4$ (dan memang $g(x) = x^2$).",
        ],
      },
      { type: "practice", skill: "calc-limit-poly", count: 2, level: 1 },
      {
        type: "apply",
        title: "Mengapa tabel bisa menipu",
        body: "Tabel numerik membangun intuisi, tetapi pembuktian tetap membutuhkan aljabar.",
        q: {
          kind: "mcq",
          concept: "limits",
          prompt: "Mengapa menghitung $\\sin(\\pi/x)$ pada $x = 1, 0.1, 0.01, 0.001$ bisa menyesatkan seolah limitnya $0$?",
          options: [
            { text: "Karena $\\sin(\\pi \\cdot 10^k) = 0$ tepat di titik-titik sampel itu sehingga osilasi di antaranya tersembunyi", correct: true, why: "Tepat sekali! Sampel pada kelipatan bulat hanya mengenai titik nolnya." },
            { text: "Karena sinus tak terdefinisi di dekat $0$", why: "$\\sin(\\pi/x)$ terdefinisi untuk semua $x \\ne 0$." },
            { text: "Karena limit sebenarnya adalah $1$", why: "Fungsi berosilasi antara $-1$ dan $+1$ tak hingga kali sehingga limitnya tidak ada." },
          ],
          explain: "Tabel hanya mengambil berhingga banyak titik; $\\sin(\\pi/x)$ terus berayun antara $-1$ dan $1$ saat $x \\to 0$.",
        },
      },
    ],
  },
  {
    id: "limit-laws",
    title: "Hukum-hukum limit",
    blurb: "Aturan aljabar untuk memecah limit rumit menjadi bagian sederhana.",
    concepts: ["limits"],
    skills: ["calc-limit-poly"],
    cards: [
      {
        type: "discover",
        title: "Saat limit akur dengan aritmetika",
        body: "Jika $\\lim_{x \\to a} f(x) = L$ dan $\\lim_{x \\to a} g(x) = M$ sama-sama ada dan berhingga, maka limit langsung masuk melewati penjumlahan, pengurangan, perkalian, pangkat, dan pembagian (asalkan $M \\ne 0$).",
      },
      {
        type: "explain",
        title: "Hukum utama beserta syaratnya",
        body: "- **Jumlah / Selisih:** $\\lim(f \\pm g) = L \\pm M$\n- **Kelipatan konstanta:** $\\lim(c f) = cL$\n- **Hasil kali:** $\\lim(fg) = LM$\n- **Hasil bagi:** $\\lim(f/g) = L/M$, **asalkan $M \\ne 0$**\n- **Pangkat:** $\\lim [f(x)]^n = L^n$\n\nSelalu pastikan limit masing-masing bagian memang *ada* sebelum memecahnya!",
      },
      {
        type: "example",
        title: "Menggabungkan limit yang diketahui",
        problem: "Diketahui $\\lim_{x \\to 2} f(x) = 3$ dan $\\lim_{x \\to 2} g(x) = -1$. Hitung $\\lim_{x \\to 2} \\dfrac{f(x)^2 + 2g(x)}{f(x) - g(x)}$.",
        steps: [
          "Cek limit penyebut: $3 - (-1) = 4 \\ne 0$, jadi hukum hasil bagi berlaku.",
          "Limit pembilang: $3^2 + 2(-1) = 9 - 2 = 7$.",
          "Hasil bagi: $\\dfrac{7}{4}$.",
        ],
      },
      { type: "practice", skill: "calc-limit-poly", count: 3, level: 2 },
      {
        type: "apply",
        title: "Temukan pemecahan yang keliru",
        body: "Hukum limit gagal ketika salah satu komponennya divergen.",
        q: {
          kind: "mcq",
          concept: "limits",
          prompt: "Mengapa penulisan $\\lim_{x \\to 0} \\left(x \\cdot \\frac{1}{x}\\right) = \\left(\\lim_{x \\to 0} x\\right)\\left(\\lim_{x \\to 0} \\frac{1}{x}\\right) = 0 \\cdot \\infty = 0$ salah?",
          options: [
            { text: "Karena $\\lim_{x \\to 0} \\frac{1}{x}$ tidak ada sehingga hukum perkalian tidak boleh dipakai", correct: true, why: "Benar! Menyederhanakan lebih dulu memberi $\\lim 1 = 1$." },
            { text: "Karena $\\lim_{x \\to 0} x$ tidak ada", why: "$\\lim_{x \\to 0} x = 0$ jelas ada." },
            { text: "Karena $0 \\cdot \\infty$ selalu sama dengan $1$", why: "$0 \\cdot \\infty$ adalah bentuk tak tentu; nilainya bergantung pada fungsinya." },
          ],
          explain: "Hukum hasil kali mensyaratkan kedua limit bernilai berhingga. Menyederhanakan $x \\cdot (1/x) = 1$ untuk $x \\ne 0$ menghasilkan limit $1$.",
        },
      },
    ],
  },
  {
    id: "limits-at-infinity",
    title: "Limit di tak hingga",
    blurb: "Perilaku ujung grafik, asimtot datar, dan suku dominan.",
    concepts: ["limits"],
    skills: ["calc-limit-inf"],
    cards: [
      {
        type: "discover",
        title: "Siapa yang menang saat x membesar ekstrem?",
        body: "Ketika $x = 1{,}000$, $2x^2 + 5x + 1$ didominasi oleh $2x^2$: suku $5x + 1$ kurang dari $0.3\\%$ dari totalnya. Perilaku ujung adalah adu cepat antar suku berpangkat tertinggi.",
      },
      {
        type: "explain",
        title: "Fungsi rasional saat x → ±∞",
        body: "Bagi pembilang dan penyebut dengan pangkat $x$ tertinggi pada penyebut:\n\n- **Derajat atas < Derajat bawah:** limitnya $0$.\n- **Derajat sama:** limitnya rasio koefisien pangkat tertinggi.\n- **Derajat atas > Derajat bawah:** divergen ke $\\pm\\infty$.\n\nLimit berhingga $L$ membentuk asimtot datar $y = L$.",
      },
      {
        type: "explore",
        title: "Amati kurva mendatar ke y = 2",
        body: "Geser $x$ ke kanan menuju $\\infty$ dan lihat bagaimana $\\frac{2x^2+1}{x^2+2}$ menempel ke asimtot datarnya.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "limit-explorer",
            preset: "infinity",
            guidedPrompt: "Dorong $x$ melewati $12$. Seberapa dekat nilai $f(x)$ dengan $2$?",
          },
        },
      },
      {
        type: "example",
        title: "Metode suku dominan",
        problem: "Hitung $\\lim_{x \\to \\infty} \\dfrac{6x^2 - 3x + 4}{2x^2 + 7}$.",
        steps: [
          "Bagi pembilang dan penyebut dengan $x^2$: $\\dfrac{6 - 3/x + 4/x^2}{2 + 7/x^2}$.",
          "Saat $x \\to \\infty$, setiap suku $1/x$ dan $1/x^2$ lenyap menuju $0$.",
          "Tersisa $\\dfrac{6}{2} = 3$.",
        ],
      },
      { type: "practice", skill: "calc-limit-inf", count: 3, level: 2 },
      {
        type: "apply",
        title: "Hati-hati tanda di −∞",
        body: "Ingat bahwa $\\sqrt{x^2} = |x| = -x$ saat $x < 0$!",
        q: {
          kind: "numeric",
          concept: "limits",
          answer: -3,
          prompt: "Hitung $\\lim_{x \\to -\\infty} \\dfrac{3x}{\\sqrt{x^2 + 1}}$.",
          hint: "Untuk $x < 0$, $\\sqrt{x^2} = -x$.",
          mistakes: [{ value: 3, why: "Saat $x \\to -\\infty$, pembilang bernilai negatif sedangkan akar kuadrat selalu positif." }],
          explain: "Bagi atas dan bawah dengan $|x| = -x$: $\\dfrac{3x}{-x \\sqrt{1 + 1/x^2}} = \\dfrac{-3}{\\sqrt{1 + 1/x^2}} \\to -3$.",
        },
      },
    ],
  },
  {
    id: "one-sided-limits",
    title: "Limit sepihak",
    blurb: "Mendekati dari kiri (x → a⁻) dan dari kanan (x → a⁺).",
    concepts: ["limits"],
    skills: ["calc-continuity"],
    cards: [
      {
        type: "discover",
        title: "Dua arah untuk tiba",
        body: "Pada fungsi sepotong-sepotong atau grafik tangga, berjalan dari kiri bisa mendarat di ketinggian yang berbeda sama sekali dibanding berjalan dari kanan.",
      },
      {
        type: "explain",
        title: "Syarat keberadaan limit dua arah",
        body: "$$\\lim_{x \\to a} f(x) = L \\iff \\lim_{x \\to a^-} f(x) = L \\text{ dan } \\lim_{x \\to a^+} f(x) = L.$$\n\nJika limit kiri dan limit kanan berbeda, maka limit dua arahnya **tidak ada**.",
      },
      {
        type: "explore",
        title: "Periksa diskontinuitas loncatan",
        body: "Geser $x$ melewati $x = 1$ untuk melihat limit kiri ($1.5$) dan limit kanan ($3$) tidak cocok.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "limit-explorer",
            preset: "jump",
            challenge: {
              question: "Di loncatan $x = 1$, pernyataan mana yang benar tentang limitnya?",
              options: [
                { text: "Kedua limit sepihak ada, tetapi limit dua arah tidak ada", correct: true, why: "Kiri memberi $1.5$, kanan memberi $3$; karena $1.5 \\ne 3$, limit dua arah gagal." },
                { text: "Limit dua arahnya adalah rata-rata $2.25$", why: "Limit tidak pernah merata-ratakan nilai kiri dan kanan." },
                { text: "Kedua limit sepihak sama-sama tidak ada", why: "Masing-masing sisi mendekati satu bilangan berhingga secara terpisah." },
              ],
              explain: "Keberadaan $\\lim_{x \\to a} f(x)$ secara ketat menuntut kedua limit sepihak ada dan bernilai sama.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Hasil bagi nilai mutlak",
        problem: "Cari $\\lim_{x \\to 0^-} \\dfrac{|x|}{x}$ dan $\\lim_{x \\to 0^+} \\dfrac{|x|}{x}$.",
        steps: [
          "Untuk $x < 0$, $|x| = -x$, sehingga $\\frac{|x|}{x} = -1 \\implies$ limit kiri adalah $-1$.",
          "Untuk $x > 0$, $|x| = x$, sehingga $\\frac{|x|}{x} = 1 \\implies$ limit kanan adalah $+1$.",
          "Karena $-1 \\ne 1$, $\\lim_{x \\to 0} \\frac{|x|}{x}$ tidak ada.",
        ],
      },
      { type: "practice", skill: "calc-continuity", count: 2, level: 1 },
    ],
  },
  {
    id: "continuity",
    title: "Kekontinuan",
    blurb: "Tanpa lubang, tanpa loncatan, tanpa putus — tiga syarat ketat.",
    concepts: ["limits"],
    skills: ["calc-continuity"],
    cards: [
      {
        type: "discover",
        title: "Menggambar tanpa mengangkat pena",
        body: "Gambaran geometris itu menangkap intuisi kekontinuan. Kalkulus mengubahnya menjadi uji tiga bagian yang tajam di setiap titik $x = a$.",
      },
      {
        type: "explain",
        title: "Tiga syarat kontinu di x = a",
        body: "Fungsi $f$ dikatakan **kontinu di $x = a$** jika dan hanya jika:\n\n1. $f(a)$ **terdefinisi**,\n2. $\\lim_{x \\to a} f(x)$ **ada**, dan\n3. $\\lim_{x \\to a} f(x) = f(a)$.\n\nPolinomial, $\\sin$, $\\cos$, dan $e^x$ kontinu di seluruh $\\mathbb{R}$. Fungsi rasional kontinu di mana pun penyebutnya tidak nol.",
      },
      {
        type: "example",
        title: "Menyambung cabang fungsi sepotong",
        problem: "Tentukan $k$ agar $f(x) = 3x + 1$ untuk $x < 2$ dan $x^2 + k$ untuk $x \\ge 2$ kontinu di $x = 2$.",
        steps: [
          "Limit kiri: $\\lim_{x \\to 2^-} (3x + 1) = 7$.",
          "Limit kanan dan nilai fungsi: $f(2) = 2^2 + k = 4 + k$.",
          "Samakan keduanya: $4 + k = 7 \\implies k = 3$.",
        ],
      },
      { type: "practice", skill: "calc-continuity", count: 3, level: 2 },
      {
        type: "apply",
        title: "Teorema Nilai Antara (IVT)",
        body: "Jika $f$ kontinu pada $[a,b]$ dan berganti tanda ($f(a) < 0 < f(b)$), kurvanya pasti memotong $0$ di suatu titik dalam $(a,b)$.",
        q: {
          kind: "mcq",
          concept: "limits",
          prompt: "Apakah $f(x) = x^3 + x - 1$ pasti memiliki akar di dalam $(0, 1)$?",
          options: [
            { text: "Ya: $f(0) = -1 < 0$, $f(1) = 1 > 0$, dan $f$ kontinu", correct: true, why: "Berdasarkan IVT, kurva kontinu dari $-1$ ke $+1$ wajib melewati $0$." },
            { text: "Tidak: fungsi kubik bisa melompati sumbu-$x$", why: "Polinomial kontinu di mana-mana sehingga tidak pernah melompat." },
          ],
          explain: "IVT menjamin keberadaan minimal satu $c \\in (0, 1)$ sehingga $f(c) = 0$.",
        },
      },
    ],
  },
  {
    id: "squeeze-theorem-and-sin-x-x",
    title: "Teorema apit dan sin(x)/x",
    blurb: "Jepit fungsi yang rumit di antara dua batas yang ramah.",
    concepts: ["limits"],
    skills: ["calc-limit-trig"],
    cards: [
      {
        type: "discover",
        title: "Strategi penjepitan",
        body: "Di dekat $x = 0$, $\\frac{\\sin x}{x}$ memberi $\\frac{0}{0}$ — dan tak ada trik pemfaktoran yang mempan! Sebagai gantinya, geometri menjepitnya antara $\\cos x$ dan $1$ (dalam **radian**).",
      },
      {
        type: "explain",
        title: "Teorema Apit & limit trigonometri mendasar",
        body: "Jika $g(x) \\le f(x) \\le h(x)$ di dekat $a$ dan $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$, maka $\\lim_{x \\to a} f(x) = L$.\n\nPada lingkaran satuan (untuk $0 < |x| < \\pi/2$ dalam **radian**), perbandingan luas segitiga dan juring memberi $\\cos x \\le \\frac{\\sin x}{x} \\le 1$. Karena $\\cos x \\to 1$,\n\n$$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1.$$",
      },
      {
        type: "explore",
        title: "Lihat cos(x) menjepit sin(x)/x ke 1",
        body: "Geser $x$ mendekati $0$ dan saksikan kurva nila terjepit antara $1$ (hijau) dan $\\cos x$ (oranye).",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "limit-explorer",
            preset: "squeeze",
            guidedPrompt: "Geser $x$ dari $1.5$ turun menuju $0.05$. Kedua batas putus-putus bertemu di tinggi $1$, memaksa $\\sin(x)/x \\to 1$.",
          },
        },
      },
      {
        type: "example",
        title: "Menyesuaikan koefisien sudut",
        problem: "Hitung $\\lim_{x \\to 0} \\dfrac{\\sin(5x)}{3x}$ (dalam radian).",
        steps: [
          "Samakan penyebut dengan sudut $5x$: $\\dfrac{5}{3} \\cdot \\dfrac{\\sin(5x)}{5x}$.",
          "Misalkan $\\theta = 5x$; saat $x \\to 0$, $\\theta \\to 0$, sehingga $\\frac{\\sin\\theta}{\\theta} \\to 1$.",
          "Hasilnya: $\\dfrac{5}{3} \\cdot 1 = \\dfrac{5}{3}$.",
        ],
      },
      { type: "practice", skill: "calc-limit-trig", count: 3, level: 2 },
      {
        type: "apply",
        title: "Jepitan klasik kompetisi",
        body: "Gunakan $-1 \\le \\sin(1/x) \\le 1$ untuk menjinakkan osilasi liar.",
        q: {
          kind: "numeric",
          concept: "limits",
          answer: 0,
          prompt: "Hitung $\\lim_{x \\to 0} x^2 \\sin\\!\\left(\\dfrac{1}{x}\\right)$.",
          explain: "Karena $-1 \\le \\sin(1/x) \\le 1$, kalikan dengan $x^2 \\ge 0$ menjadi $-x^2 \\le x^2\\sin(1/x) \\le x^2$. Kedua batas luar menuju $0$, jadi limitnya $0$.",
        },
      },
    ],
  },

  /* ==================== UNIT 2: TURUNAN (8 pelajaran) ==================== */
  {
    id: "average-rate-of-change",
    title: "Laju perubahan rata-rata",
    blurb: "Gradien garis sekan pada suatu interval.",
    concepts: ["derivatives"],
    skills: ["calc-avg-roc"],
    cards: [
      {
        type: "discover",
        title: "Satu rata-rata menyembunyikan seluruh cerita",
        body: "Menempuh $120\\text{ km}$ dalam $2$ jam menghasilkan kelajuan rata-rata $60\\text{ km/jam}$ — meski kamu sempat berhenti di lampu merah lalu sesekali menyentuh $100\\text{ km/jam}$.",
      },
      {
        type: "explain",
        title: "Hasil bagi selisih",
        body: "Antara $x = a$ dan $x = b$, **laju perubahan rata-rata** adalah gradien garis sekan yang menghubungkan $(a, f(a))$ dan $(b, f(b))$:\n\n$$\\frac{\\Delta y}{\\Delta x} = \\frac{f(b) - f(a)}{b - a} = \\frac{f(a+h) - f(a)}{h}.$$",
      },
      {
        type: "explore",
        title: "Kecilkan interval sekan h",
        body: "Turunkan $h$ dari $1.6$ mendekati $0$ dan saksikan garis sekan oranye berputar menempel ke garis singgung merah.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "derivative-explorer",
            preset: "quadratic",
            initialX: 1,
            guidedPrompt: "Dengan $x_0 = 1$ pada $f(x) = \\frac{1}{2}x^2$, kecilkan $h$ dari $1.6$ ke $0.05$. Amati gradien sekan menuju $f'(1) = 1$.",
          },
        },
      },
      {
        type: "example",
        title: "Gradien sekan pada parabola",
        problem: "Cari laju perubahan rata-rata $f(x) = x^2 + 3x$ pada $[1, 4]$.",
        steps: [
          "$f(1) = 1 + 3 = 4$ dan $f(4) = 16 + 12 = 28$.",
          "Hitung $\\dfrac{f(4) - f(1)}{4 - 1} = \\dfrac{28 - 4}{3} = 8$.",
        ],
      },
      { type: "practice", skill: "calc-avg-roc", count: 3, level: 2 },
    ],
  },
  {
    id: "derivative-from-first-principles",
    title: "Turunan dari definisi awal",
    blurb: "Mengambil limit gradien garis sekan saat h → 0.",
    concepts: ["derivatives"],
    skills: ["calc-power-rule"],
    cards: [
      {
        type: "discover",
        title: "Dari rata-rata menuju sesaat",
        body: "Kecilkan lebar interval $h$ mendekati $0$. Kita tidak bisa langsung mengisi $h = 0$ (pembagian nol!), jadi kita ambil **limit saat $h \\to 0$** — kelahiran kalkulus diferensial.",
      },
      {
        type: "explain",
        title: "Definisi formal turunan",
        body: "$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}.$$\n\nBila limit ini ada, $f$ dikatakan **terdiferensialkan** di $x$. Sifat terdiferensialkan selalu menjamin kekontinuan — namun sudut tajam seperti $|x|$ di $0$ kontinu tanpa terdiferensialkan.",
      },
      {
        type: "example",
        title: "Membuktikan d/dx(x²) = 2x",
        problem: "Gunakan definisi awal untuk menurunkan $f(x) = x^2$.",
        steps: [
          "Tulis $\\dfrac{(x+h)^2 - x^2}{h} = \\dfrac{x^2 + 2xh + h^2 - x^2}{h}$.",
          "Sederhanakan pembilang: $\\dfrac{2xh + h^2}{h}$.",
          "Untuk $h \\ne 0$, coret $h$ menjadi $2x + h$.",
          "Biarkan $h \\to 0$: $f'(x) = 2x$.",
        ],
      },
      { type: "practice", skill: "calc-power-rule", count: 2, level: 1 },
      {
        type: "apply",
        title: "Terdiferensialkan vs kontinu",
        body: "Apakah kekontinuan selalu menjamin ada garis singgung?",
        q: {
          kind: "mcq",
          concept: "derivatives",
          prompt: "Di titik $x = 0$, fungsi $f(x) = |x|$ bersifat...",
          options: [
            { text: "Kontinu, tetapi TIDAK terdiferensialkan", correct: true, why: "Gradien kiri $-1$, gradien kanan $+1$; keduanya tidak cocok di sudut tajam." },
            { text: "Kontinu sekaligus terdiferensialkan", why: "Sudut V tajam tidak punya satu garis singgung tunggal." },
            { text: "Tidak kontinu maupun terdiferensialkan", why: "$\\lim_{x \\to 0} |x| = 0 = f(0)$, jadi fungsinya kontinu." },
          ],
          explain: "Hasil bagi selisih menghasilkan $-1$ dari kiri dan $+1$ dari kanan, sehingga $f'(0)$ tidak ada.",
        },
      },
    ],
  },
  {
    id: "derivative-as-slope-and-as-velocity",
    title: "Turunan sebagai gradien dan kecepatan",
    blurb: "Satu limit matematis, dua makna fisis.",
    concepts: ["derivatives"],
    skills: ["calc-avg-roc"],
    cards: [
      {
        type: "discover",
        title: "Geometri bertemu fisika",
        body: "Secara geometris, $f'(x)$ adalah gradien garis singgung. Secara fisis, jika $s(t)$ menyatakan posisi, maka $s'(t) = v(t)$ adalah **kecepatan sesaat** — angka pada spidometer tepat saat ini.",
      },
      {
        type: "explore",
        title: "Lempar bola dan amati v(t)",
        body: "Tekan **Putar gerak** untuk melihat $s(t) = 20t - 5t^2$ mencapai puncak tepat saat $v(t) = 0$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "motion-lab",
            preset: "throw",
            challenge: {
              question: "Pada titik tertinggi lintasan bola ($s(t) = 20t - 5t^2$), berapakah kecepatannya $v(t)$?",
              options: [
                { text: "$0\\text{ m/s}$", correct: true, why: "Di titik balik, garis singgung $s(t)$ mendatar: $20 - 10t = 0 \\implies t = 2$." },
                { text: "$-10\\text{ m/s}$", why: "$-10\\text{ m/s}^2$ adalah percepatan gravitasi konstan, bukan kecepatan." },
                { text: "$20\\text{ m/s}$", why: "Itu adalah kecepatan awal peluncuran saat $t = 0$." },
              ],
              explain: "Menyelesaikan $v(t) = s'(t) = 20 - 10t = 0$ memberi puncak di $t = 2\\text{ s}$ dengan $s(2) = 20\\text{ m}$.",
            },
          },
        },
      },
      { type: "practice", skill: "calc-avg-roc", count: 2, level: 2 },
    ],
  },
  {
    id: "the-power-rule",
    title: "Aturan pangkat",
    blurb: "Kalikan dengan pangkatnya, lalu turunkan pangkatnya satu.",
    concepts: ["derivatives"],
    skills: ["calc-power-rule"],
    cards: [
      {
        type: "discover",
        title: "Satu pola untuk semua pangkat",
        body: "Definisi awal memberi $(x^2)' = 2x$ dan $(x^3)' = 3x^2$. Teorema binomial membuktikan pola ini berlaku untuk **setiap pangkat real $n$** — positif, negatif, maupun pecahan.",
      },
      {
        type: "explain",
        title: "Aturan pangkat",
        body: "$$\\frac{d}{dx}(x^n) = nx^{n-1}.$$\n\nSelalu ubah bentuk akar dan pecahan ke pangkat terlebih dahulu:\n- $\\sqrt{x} = x^{1/2} \\implies \\frac{1}{2}x^{-1/2} = \\frac{1}{2\\sqrt{x}}$\n- $\\frac{1}{x^2} = x^{-2} \\implies -2x^{-3} = -\\frac{2}{x^3}$",
      },
      {
        type: "example",
        title: "Pangkat pecahan",
        problem: "Turunkan $f(x) = \\sqrt{x^3}$.",
        steps: [
          "Tulis ulang sebagai pangkat: $f(x) = x^{3/2}$.",
          "Terapkan aturan pangkat: $f'(x) = \\frac{3}{2}x^{3/2 - 1} = \\frac{3}{2}x^{1/2} = \\frac{3}{2}\\sqrt{x}$.",
        ],
      },
      { type: "practice", skill: "calc-power-rule", count: 3, level: 2 },
    ],
  },
  {
    id: "sum-and-constant-multiple-rules",
    title: "Aturan jumlah dan kelipatan konstanta",
    blurb: "Linearitas memungkinkan kita menurunkan polinomial suku demi suku.",
    concepts: ["derivatives"],
    skills: ["calc-power-rule"],
    cards: [
      {
        type: "explain",
        title: "Linearitas diferensiasi",
        body: "- $\\dfrac{d}{dx}[c\\,f(x)] = c\\,f'(x)$\n- $\\dfrac{d}{dx}[f(x) \\pm g(x)] = f'(x) \\pm g'(x)$\n- $\\dfrac{d}{dx}[c] = 0$\n\nPeringatan: Linearitas **tidak** berlaku untuk perkalian maupun pembagian!",
      },
      {
        type: "example",
        title: "Polinomial suku demi suku",
        problem: "Turunkan $g(x) = 4x^3 - 5x^2 + 7x - 9$.",
        steps: [
          "Turunkan tiap suku: $12x^2 - 10x + 7 - 0$.",
          "Konstanta $-9$ lenyap karena menggeser grafik naik-turun tidak pernah mengubah gradiennya.",
        ],
      },
      { type: "practice", skill: "calc-power-rule", count: 4, level: 3 },
    ],
  },
  {
    id: "derivatives-of-sin-and-cos",
    title: "Turunan sin dan cos",
    blurb: "Gelombang harmonik berubah menjadi gelombang bergeser fase — dalam radian.",
    concepts: ["derivatives"],
    skills: ["calc-trig-exp-deriv"],
    cards: [
      {
        type: "discover",
        title: "Mengapa radian wajib digunakan",
        body: "Memakai $\\lim_{h\\to 0}\\frac{\\sin h}{h} = 1$ (hanya berlaku dalam **radian**!) dan $\\lim_{h\\to 0}\\frac{\\cos h - 1}{h} = 0$, rumus penjumlahan sudut menghasilkan dua turunan yang sangat rapi.",
      },
      {
        type: "explain",
        title: "Turunan trigonometri (dalam radian)",
        body: "$$\\frac{d}{dx}(\\sin x) = \\cos x, \\qquad \\frac{d}{dx}(\\cos x) = -\\sin x.$$\n\nPerhatikan siklus 4 langkahnya: $\\sin x \\to \\cos x \\to -\\sin x \\to -\\cos x \\to \\sin x$.",
      },
      {
        type: "explore",
        title: "Bandingkan sin(x) dan gradiennya cos(x)",
        body: "Geser $x_0$ sepanjang $\\sin x$ dan saksikan gradien garis singgung merah persis mengikuti kurva hijau putus-putus $\\cos x$!",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "derivative-explorer",
            preset: "sine",
            initialX: 0,
            guidedPrompt: "Periksa $x_0 = 0$, $\\pi/2 \\approx 1.57$, dan $\\pi \\approx 3.14$. Gradien garis singgungnya berturut-turut $1$, $0$, dan $-1$.",
          },
        },
      },
      { type: "practice", skill: "calc-trig-exp-deriv", count: 3, level: 1 },
    ],
  },
  {
    id: "derivatives-of-e-x-and-ln-x",
    title: "Turunan e^x dan ln x",
    blurb: "Fungsi unik yang sama dengan turunannya sendiri, serta inversnya.",
    concepts: ["derivatives"],
    skills: ["calc-trig-exp-deriv"],
    cards: [
      {
        type: "discover",
        title: "Konstanta alami e",
        body: "Bilangan $e \\approx 2.71828\\dots$ didefinisikan sedemikian hingga gradien garis singgung $y = e^x$ di $x = 0$ tepat **$1$**. Hal itu membuat $e^x$ menjadi turunannya sendiri di mana-mana!",
      },
      {
        type: "explain",
        title: "Eksponensial dan logaritma natural",
        body: "$$\\frac{d}{dx}(e^x) = e^x, \\qquad \\frac{d}{dx}(\\ln x) = \\frac{1}{x} \\quad (x > 0).$$\n\nUntuk basis umum: $\\frac{d}{dx}(a^x) = a^x \\ln a$.",
      },
      {
        type: "explore",
        title: "Buktikan eˣ berimpit dengan turunannya",
        body: "Lihat kurva nila utuh $e^x$ dan kurva hijau putus-putus $f'(x)$ berada tepat saling bertumpuk.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "derivative-explorer",
            preset: "exp",
            initialX: 0.5,
          },
        },
      },
      { type: "practice", skill: "calc-trig-exp-deriv", count: 3, level: 2 },
    ],
  },
  {
    id: "second-derivatives-and-acceleration",
    title: "Turunan kedua dan percepatan",
    blurb: "Laju perubahan dari laju perubahan.",
    concepts: ["derivatives"],
    skills: ["calc-second-deriv"],
    cards: [
      {
        type: "explain",
        title: "Menurunkan dua kali",
        body: "Turunan kedua $f''(x) = \\frac{d^2y}{dx^2}$ mengukur seberapa cepat *gradiennya* berubah:\n\n- **Geometri:** $f'' > 0$ melengkung ke atas (cekung atas); $f'' < 0$ melengkung ke bawah (cekung bawah).\n- **Fisika:** $a(t) = v'(t) = s''(t)$ adalah percepatan.",
      },
      {
        type: "example",
        title: "Dari posisi ke percepatan",
        problem: "Jika $s(t) = 2t^3 - 9t^2 + 12t$, hitung $a(2)$.",
        steps: [
          "$v(t) = s'(t) = 6t^2 - 18t + 12$.",
          "$a(t) = v'(t) = 12t - 18$.",
          "$a(2) = 24 - 18 = 6$.",
        ],
      },
      { type: "practice", skill: "calc-second-deriv", count: 3, level: 2 },
    ],
  },

  /* ==================== UNIT 3: ATURAN DIFERENSIASI (8 pelajaran) ==================== */
  {
    id: "product-rule",
    title: "Aturan perkalian",
    blurb: "Mengapa (uv)' = u'v + uv', bukan u'v'.",
    concepts: ["diff-rules"],
    skills: ["calc-diff-rules"],
    cards: [
      {
        type: "discover",
        title: "Luas persegi panjang yang membesar",
        body: "Bila lebar $u$ bertambah $\\Delta u$ dan tinggi $v$ bertambah $\\Delta v$, tambahan luasnya berupa **dua pita** ($v\\,\\Delta u + u\\,\\Delta v$) ditambah pojok mungil $\\Delta u\\,\\Delta v$ yang lenyap saat limit!",
      },
      {
        type: "explain",
        title: "Aturan perkalian",
        body: "$$\\frac{d}{dx}(u\\,v) = u'v + uv'.$$",
      },
      {
        type: "example",
        title: "Menurunkan x² sin x",
        problem: "Hitung $\\dfrac{d}{dx}(x^2 \\sin x)$.",
        steps: [
          "Misalkan $u = x^2 \\implies u' = 2x$, dan $v = \\sin x \\implies v' = \\cos x$.",
          "Terapkan $u'v + uv'$: $2x\\sin x + x^2\\cos x$.",
        ],
      },
      { type: "practice", skill: "calc-diff-rules", count: 3, level: 1 },
    ],
  },
  {
    id: "quotient-rule",
    title: "Aturan hasil bagi",
    blurb: "Menurunkan bentuk pecahan secara aman tanpa salah tanda.",
    concepts: ["diff-rules"],
    skills: ["calc-diff-rules"],
    cards: [
      {
        type: "explain",
        title: "Penyebut kali turunan pembilang dikurangi kebalikannya",
        body: "$$\\frac{d}{dx}\\!\\left(\\frac{u}{v}\\right) = \\frac{u'v - uv'}{v^2}.$$\n\nUrutan sangat penting! Tanda minus berarti suku $u'v$ **wajib** di depan.",
      },
      {
        type: "example",
        title: "Aturan hasil bagi dalam praktik",
        problem: "Turunkan $f(x) = \\dfrac{x}{x + 1}$.",
        steps: [
          "$u = x,\\; u' = 1$; $v = x + 1,\\; v' = 1$.",
          "$f'(x) = \\dfrac{1(x+1) - x(1)}{(x+1)^2} = \\dfrac{1}{(x+1)^2}$.",
        ],
      },
      { type: "practice", skill: "calc-diff-rules", count: 3, level: 2 },
    ],
  },
  {
    id: "chain-rule-i",
    title: "Aturan rantai I",
    blurb: "Laju perubahan saling mengalikan ketika fungsi dikomposisikan.",
    concepts: ["diff-rules"],
    skills: ["calc-diff-rules"],
    cards: [
      {
        type: "discover",
        title: "Roda gigi yang saling terkait",
        body: "Jika roda gigi $y$ berputar $3$ kali tiap putaran $u$, dan $u$ berputar $2$ kali tiap putaran $x$, maka $y$ berputar $3 \\times 2 = 6$ kali tiap putaran $x$. Turunan fungsi komposisi saling mengalikan!",
      },
      {
        type: "explain",
        title: "Aturan rantai",
        body: "$$\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x), \\qquad \\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}.$$",
      },
      {
        type: "example",
        title: "Pangkat dari bentuk linear",
        problem: "Turunkan $(3x + 2)^5$.",
        steps: [
          "Turunan luar: $5(3x + 2)^4$.",
          "Turunan dalam: $\\frac{d}{dx}(3x + 2) = 3$.",
          "Kalikan: $15(3x + 2)^4$.",
        ],
      },
      { type: "practice", skill: "calc-diff-rules", count: 3, level: 2 },
    ],
  },
  {
    id: "chain-rule-ii",
    title: "Aturan rantai II",
    blurb: "Lapisan bersarang serta gabungan aturan perkalian dan rantai.",
    concepts: ["diff-rules"],
    skills: ["calc-diff-rules"],
    cards: [
      {
        type: "explain",
        title: "Kupas dari luar ke dalam",
        body: "Untuk tiga lapisan $f(g(h(x)))$, turunkan lapisan terluar sambil membiarkan isinya utuh, lalu kalikan dengan turunan lapisan berikutnya hingga ke inti:\n\n$$\\frac{d}{dx}\\sin^3(2x) = 3\\sin^2(2x) \\cdot \\cos(2x) \\cdot 2 = 6\\sin^2(2x)\\cos(2x).$$",
      },
      { type: "practice", skill: "calc-diff-rules", count: 3, level: 3 },
      {
        type: "apply",
        title: "Tantangan kompetisi",
        body: "Aturan rantai diterapkan pada fungsi yang hanya diketahui lewat nilai tabel.",
        q: {
          kind: "numeric",
          concept: "diff-rules",
          answer: 12,
          prompt: "Jika $g(1) = 3$, $g'(1) = 4$, dan $f'(3) = 3$, tentukan $(f \\circ g)'(1)$.",
          explain: "$(f \\circ g)'(1) = f'(g(1)) \\cdot g'(1) = f'(3) \\cdot 4 = 3 \\cdot 4 = 12$.",
        },
      },
    ],
  },
  {
    id: "derivatives-of-tan-sec-cosec-cot",
    title: "Turunan tan, sec, csc, cot",
    blurb: "Keempat turunan trigonometri lainnya langsung dari aturan hasil bagi.",
    concepts: ["diff-rules"],
    skills: ["calc-implicit-trig"],
    cards: [
      {
        type: "explain",
        title: "Turunkan sekali, kenali selamanya",
        body: "- $(\\tan x)' = \\sec^2 x$ (dari $\\sin x / \\cos x$)\n- $(\\sec x)' = \\sec x\\tan x$ (dari $(\\cos x)^{-1}$)\n- $(\\cot x)' = -\\csc^2 x$\n- $(\\csc x)' = -\\csc x\\cot x$\n\nPerhatikan setiap fungsi berawalan **ko-** selalu membawa tanda negatif!",
      },
      { type: "practice", skill: "calc-implicit-trig", count: 3, level: 1 },
    ],
  },
  {
    id: "implicit-differentiation",
    title: "Diferensiasi implisit",
    blurb: "Cari gradien garis singgung meski persamaan sulit dipecahkan untuk y.",
    concepts: ["diff-rules"],
    skills: ["calc-implicit-trig"],
    cards: [
      {
        type: "discover",
        title: "Kurva yang melingkar kembali",
        body: "Lingkaran seperti $x^2 + y^2 = 25$ gagal pada uji garis tegak sehingga tak bisa ditulis sebagai satu rumus tunggal $y = f(x)$. Diferensiasi implisit memperlakukan $y$ sebagai fungsi lokal dari $x$ lalu memakai aturan rantai.",
      },
      {
        type: "explain",
        title: "Sertakan dy/dx setiap menurunkan suku y",
        body: "$$\\frac{d}{dx}(y^2) = 2y\\frac{dy}{dx}.$$\n\nUntuk $x^2 + y^2 = 25$: $2x + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$.",
      },
      { type: "practice", skill: "calc-implicit-trig", count: 3, level: 2 },
    ],
  },
  {
    id: "derivatives-of-inverse-trig-functions",
    title: "Turunan fungsi invers trigonometri",
    blurb: "Mengapa invers trigonometri menghasilkan pecahan aljabar.",
    concepts: ["diff-rules"],
    skills: ["calc-implicit-trig"],
    cards: [
      {
        type: "explain",
        title: "Diturunkan lewat diferensiasi implisit",
        body: "Misalkan $y = \\arcsin x \\iff \\sin y = x$. Turunkan: $\\cos y\\cdot y' = 1 \\implies y' = \\frac{1}{\\sqrt{1-x^2}}$.\n\n- $(\\arcsin x)' = \\dfrac{1}{\\sqrt{1 - x^2}}$\n- $(\\arccos x)' = -\\dfrac{1}{\\sqrt{1 - x^2}}$\n- $(\\arctan x)' = \\dfrac{1}{1 + x^2}$",
      },
      { type: "practice", skill: "calc-implicit-trig", count: 3, level: 2 },
    ],
  },
  {
    id: "logarithmic-differentiation",
    title: "Diferensiasi logaritmik",
    blurb: "Ubah pangkat menjulang seperti xˣ menjadi perkalian sederhana memakai ln.",
    concepts: ["diff-rules"],
    skills: ["calc-implicit-trig"],
    cards: [
      {
        type: "explain",
        title: "Ambil ln di kedua ruas lebih dulu",
        body: "Aturan pangkat maupun eksponensial tidak mempan untuk $y = x^x$ karena basis dan pangkatnya sama-sama berubah! Ambil $\\ln$:\n\n$$\\ln y = x\\ln x \\implies \\frac{y'}{y} = \\ln x + 1 \\implies y' = x^x(\\ln x + 1).$$",
      },
      { type: "practice", skill: "calc-implicit-trig", count: 2, level: 3 },
      {
        type: "apply",
        title: "Hitung gradien kurva xˣ",
        body: "Gunakan $y' = x^x(\\ln x + 1)$.",
        q: {
          kind: "numeric",
          concept: "diff-rules",
          answer: 1,
          prompt: "Berapakah gradien garis singgung $y = x^x$ di $x = 1$?",
          explain: "Saat $x = 1$, $\\ln 1 = 0$ dan $1^1 = 1$, sehingga $y'(1) = 1(0 + 1) = 1$.",
        },
      },
    ],
  },

  /* ==================== UNIT 4: PENGGUNAAN TURUNAN (12 pelajaran) ==================== */
  {
    id: "tangents-and-normals",
    title: "Garis singgung dan normal",
    blurb: "Garis lokal yang menyentuh kurva atau berdiri tegak lurus terhadapnya.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explain",
        title: "Persamaan garis singgung dan normal",
        body: "Di $(x_0, y_0)$ dengan $m = f'(x_0)$:\n- **Garis singgung:** $y - y_0 = m(x - x_0)$\n- **Garis normal** (tegak lurus, $m \\ne 0$): $y - y_0 = -\\frac{1}{m}(x - x_0)$",
      },
      { type: "practice", skill: "calc-applications", count: 3, level: 1 },
    ],
  },
  {
    id: "increasing-decreasing-and-stationary-points",
    title: "Fungsi naik, turun, dan titik stasioner",
    blurb: "Membaca diagram tanda dari f'(x).",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explain",
        title: "Uji turunan pertama",
        body: "- $f'(x) > 0$: $f$ **naik**.\n- $f'(x) < 0$: $f$ **turun**.\n- $f'(x) = 0$: **titik stasioner** (maks lokal bila tanda berubah $+ \\to -$, min lokal bila $- \\to +$).",
      },
      { type: "practice", skill: "calc-applications", count: 3, level: 1 },
    ],
  },
  {
    id: "second-derivative-and-concavity",
    title: "Turunan kedua dan kecekungan",
    blurb: "Kelengkungan kurva dan titik belok.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explore",
        title: "Amati maks lokal, min lokal, dan titik belok",
        body: "Lihat titik peralihan $f''(x) < 0$ (cekung bawah, ungu) menjadi $f''(x) > 0$ (cekung atas, hijau) tepat di titik belok $(0, 0)$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "optimization-lab",
            preset: "extrema",
          },
        },
      },
      {
        type: "explain",
        title: "Uji turunan kedua",
        body: "Pada titik stasioner $f'(c) = 0$:\n- $f''(c) > 0 \\implies$ **minimum lokal**.\n- $f''(c) < 0 \\implies$ **maksimum lokal**.\n- $f''(c) = 0 \\implies$ belum dapat disimpulkan (periksa perubahan tanda untuk titik belok).",
      },
      { type: "practice", skill: "calc-applications", count: 2, level: 2 },
    ],
  },
  {
    id: "curve-sketching",
    title: "Menggambar sketsa kurva",
    blurb: "Padukan titik potong, asimtot, f', dan f'' menjadi satu gambar utuh.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explain",
        title: "5 langkah sistematis membuat sketsa",
        body: "1. Domain & simetri (genap/ganjil)\n2. Titik potong sumbu\n3. Asimtot datar & tegak\n4. Titik kritis & selang naik/turun dari $f'$\n5. Kecekungan & titik belok dari $f''$",
      },
      { type: "practice", skill: "calc-applications", count: 2, level: 2 },
    ],
  },
  {
    id: "optimisation-i",
    title: "Optimasi I",
    blurb: "Mengubah kendala nyata menjadi soal nilai maksimum atau minimum.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explore",
        title: "Maksimalkan volume kotak tanpa tutup",
        body: "Potong persegi bersisi $x$ di tiap sudut lembaran $10 \\times 10$ lalu lipat sisi-sisinya. Geser $x$ untuk menemukan volume terbesar!",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "optimization-lab",
            preset: "box",
            guidedPrompt: "Bandingkan volume di $x = 1$, $x = 1.67$, dan $x = 2.5$. Pastikan puncaknya tepat di $x = 5/3$.",
          },
        },
      },
      { type: "practice", skill: "calc-applications", count: 3, level: 2 },
    ],
  },
  {
    id: "optimisation-ii",
    title: "Optimasi II",
    blurb: "Memeriksa ujung selang, batas domain, dan ekstrem global.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explain",
        title: "Teorema Nilai Ekstrem",
        body: "Fungsi kontinu pada selang tertutup $[a, b]$ selalu mencapai **maksimum global** sekaligus **minimum global** — baik di titik kritis dalam $(a,b)$ maupun di salah satu titik ujung $a$ atau $b$.",
      },
      { type: "practice", skill: "calc-applications", count: 3, level: 3 },
    ],
  },
  {
    id: "related-rates-i",
    title: "Laju yang terkait I",
    blurb: "Menghubungkan kecepatan dua besaran yang berubah lewat aturan rantai.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "explain",
        title: "Turunkan persamaan kendala terhadap waktu t",
        body: "Ketika jari-jari lingkaran yang memuai bertambah sebesar $\\frac{dr}{dt}$, luasnya $A = \\pi r^2$ bertambah dengan laju:\n\n$$\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}.$$\n\nSelalu substitusikan angka yang diketahui **setelah** menurunkan, jangan sebelumnya!",
      },
      { type: "practice", skill: "calc-applications", count: 2, level: 2 },
    ],
  },
  {
    id: "related-rates-ii",
    title: "Laju yang terkait II",
    blurb: "Kerucut, tangga meluncur, dan kendala segitiga siku-siku.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "example",
        title: "Tangga yang meluncur",
        problem: "Sebuah tangga sepanjang $5\\text{ m}$ bersandar pada dinding. Bagian bawahnya bergeser menjauh $1.5\\text{ m/s}$. Seberapa cepat ujung atas turun saat $x = 3\\text{ m}$?",
        steps: [
          "Kendala: $x^2 + y^2 = 25$. Saat $x = 3$, diperoleh $y = 4$.",
          "Turunkan terhadap $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
          "Selesaikan: $\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt} = -\\frac{3}{4}(1.5) = -1.125\\text{ m/s}$.",
        ],
      },
      { type: "practice", skill: "calc-applications", count: 2, level: 3 },
    ],
  },
  {
    id: "linear-approximation-and-differentials",
    title: "Aproksimasi linear dan diferensial",
    blurb: "Setiap kurva mulus tampak lurus bila diperbesar cukup dekat.",
    concepts: ["diff-apps"],
    skills: ["calc-lhopital-newton"],
    cards: [
      {
        type: "explore",
        title: "Aproksimasi garis singgung √x di dekat a = 1",
        body: "Bandingkan $\\sqrt{x}$ dengan garis singgungnya $L(x) = 1 + \\frac{1}{2}(x - 1)$ di sekitar $x = 1$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "derivative-explorer",
            preset: "linear-approx",
            initialX: 1,
          },
        },
      },
      { type: "practice", skill: "calc-lhopital-newton", count: 3, level: 1 },
    ],
  },
  {
    id: "kinematics-with-calculus",
    title: "Kinematika dengan kalkulus",
    blurb: "Menyatukan posisi, kecepatan, kelajuan, dan percepatan.",
    concepts: ["diff-apps"],
    skills: ["calc-second-deriv"],
    cards: [
      {
        type: "explore",
        title: "Telusuri gerak kubik",
        body: "Geser waktu $t$ pada $s(t) = t^3 - 6t^2 + 9t$. Perhatikan saat partikel berhenti lalu berbalik arah.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "motion-lab",
            preset: "cubic",
          },
        },
      },
      { type: "practice", skill: "calc-second-deriv", count: 3, level: 2 },
    ],
  },
  {
    id: "lh-pitals-rule",
    title: "Aturan L'Hôpital",
    blurb: "Tuntaskan bentuk tak tentu 0/0 dan ∞/∞ dengan membandingkan gradien.",
    concepts: ["diff-apps"],
    skills: ["calc-lhopital-newton"],
    cards: [
      {
        type: "explain",
        title: "Syarat dulu, aturan belakangan",
        body: "Jika $\\lim_{x\\to a}\\frac{f(x)}{g(x)}$ menghasilkan $\\frac{0}{0}$ atau $\\frac{\\pm\\infty}{\\pm\\infty}$, maka:\n\n$$\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f'(x)}{g'(x)}$$\n\n(asalkan limit di ruas kanan ada). Turunkan pembilang dan penyebut secara **terpisah** — jangan memakai aturan hasil bagi!",
      },
      { type: "practice", skill: "calc-lhopital-newton", count: 3, level: 2 },
    ],
  },
  {
    id: "newtons-method",
    title: "Metode Newton",
    blurb: "Berburu akar persamaan dengan cepat menggunakan garis singgung menuju sumbu-x.",
    concepts: ["diff-apps"],
    skills: ["calc-lhopital-newton"],
    cards: [
      {
        type: "explore",
        title: "Amati Metode Newton mengunci √2",
        body: "Naikkan jumlah iterasi dari $1$ ke $4$ dan lihat galatnya menyusut secara kuadratik!",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "optimization-lab",
            preset: "newton",
            initialX: 2.2,
            guidedPrompt: "Mulai dari $x_0 = 2.2$ lalu naikkan iterasi ke $4$. Lihat seberapa cepat nilainya mendekati $1.414214$!",
          },
        },
      },
      { type: "practice", skill: "calc-lhopital-newton", count: 3, level: 2 },
    ],
  },
];

export const p8: Module = {
  id: "calculus-i",
  title: "Kalkulus I: limit & turunan",
  description: "Seluruh 35 pelajaran inti yang mencakup limit, turunan, aturan diferensiasi, dan penerapannya.",
  colour: "#4F46E5",
  soft: "#EEF2FF",
  glyph: "d/dx",
  lessons: L,
};
