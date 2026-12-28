import type { Lesson, Module } from "@/lib/course/types";

// Pelajaran Pengayaan & Pembuktian Opsional untuk Fase 8 (Kalkulus I).
// Ditempatkan di akhir masing-masing unit melalui kunci "phase/unit" di placement.ts
// sehingga 35 pelajaran inti kurikulum tetap utuh dan tidak terganggu.

const L: Lesson[] = [
  {
    id: "epsilon-delta-definition",
    title: "Pengayaan: Definisi ε–δ untuk limit",
    blurb: "Ubah intuisi 'sedekat mungkin' menjadi jaminan pembuktian matematis yang ketat.",
    concepts: ["limits"],
    skills: ["calc-limit-poly"],
    cards: [
      {
        type: "discover",
        title: "Memenangkan permainan kedekatan",
        body: "Seseorang menantangmu: *'Jaga agar $f(x)$ berada dalam jarak $\\varepsilon$ dari $L$!'* Kamu menang jika bisa memilih jarak $\\delta > 0$ sehingga setiap kali $0 < |x - a| < \\delta$, otomatis berlaku $|f(x) - L| < \\varepsilon$.\n\nPelajaran pengayaan opsional ini memperkenalkan fondasi formal di balik seluruh Kalkulus I dan Analisis Real.",
      },
      {
        type: "explain",
        title: "Definisi formal",
        body: "Kita menulis $\\lim_{x \\to a} f(x) = L$ jika dan hanya jika:\n\n$$\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 \\text{ sehingga } 0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon.$$\n\nPerhatikan urutan kuantornya: **kamu diberi $\\varepsilon$ terlebih dahulu**, lalu $\\delta$ boleh bergantung pada $\\varepsilon$ (dan pada $a$).",
      },
      {
        type: "explore",
        title: "Penjelajah pita ε–δ interaktif",
        body: "Persempit $\\varepsilon$ dan cari $\\delta$ yang cukup sempit agar seluruh kurva di dalam jalur vertikal $\\delta$ tetap berada di dalam pita horizontal $\\varepsilon$.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "limit-explorer",
            preset: "epsilon-delta",
            title: "Menyesuaikan δ dengan ε",
            guidedPrompt: "Bagi dua nilai $\\varepsilon$ dan amati bagaimana $\\delta$ juga harus mengecil agar kurva tidak keluar dari batas atas maupun bawah pita $\\varepsilon$.",
            challenge: {
              question: "Untuk $f(x) = 3x - 2$ dan $\\lim_{x \\to 2} f(x) = 4$, pilihan $\\delta$ mana yang menjamin $|f(x) - 4| < \\varepsilon$?",
              options: [
                { text: "$\\delta = 3\\varepsilon$", why: "Itu membuat $|f(x)-4| < 9\\varepsilon$, terlalu lebar." },
                { text: "$\\delta = \\varepsilon / 3$", correct: true, why: "$|3x - 2 - 4| = 3|x - 2| < 3(\\varepsilon/3) = \\varepsilon$." },
                { text: "$\\delta = \\varepsilon / 2$", why: "Jika $|x - 2| < \\varepsilon/2$, maka $3|x - 2| < 1.5\\varepsilon$, masih bisa melampaui $\\varepsilon$." },
                { text: "$\\delta = \\varepsilon - 3$", why: "Nilainya negatif ketika $\\varepsilon < 3$, padahal $\\delta$ wajib positif." },
              ],
              explain: "Karena $|f(x) - 4| = 3|x - 2|$, memilih $\\delta = \\varepsilon/3$ memaksa $|f(x) - 4| < \\varepsilon$.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Membuktikan limit linear",
        problem: "Buktikan secara ketat bahwa $\\lim_{x \\to 1} (5x + 2) = 7$.",
        steps: [
          "Ambil sebarang $\\varepsilon > 0$.",
          "Tinjau pertidaksamaan tujuan: $|(5x + 2) - 7| = |5x - 5| = 5|x - 1|$.",
          "Kita ingin $5|x - 1| < \\varepsilon$, setara dengan $|x - 1| < \\varepsilon/5$.",
          "Pilih $\\delta = \\varepsilon/5 > 0$. Maka $0 < |x - 1| < \\delta \\implies |(5x+2) - 7| = 5|x-1| < 5(\\varepsilon/5) = \\varepsilon$. $\\square$",
        ],
      },
      {
        type: "question",
        q: {
          kind: "mcq",
          prompt: "Dalam bukti $\\varepsilon$–$\\delta$ untuk $\\lim_{x \\to 4} (2x + 1) = 9$, jika $\\varepsilon = 0.04$, berapa nilai $\\delta$ **terbesar** yang valid?",
          concept: "limits",
          options: [
            { text: "$0.02$", correct: true, why: "$|2x + 1 - 9| = 2|x - 4| < 0.04 \\iff |x - 4| < 0.02$." },
            { text: "$0.08$", why: "Itu membolehkan $|f(x) - 9|$ mencapai $0.16$." },
            { text: "$0.04$", why: "Karena kemiringannya $2$, $|f(x)-9|$ berubah dua kali lebih cepat daripada $|x-4|$." },
            { text: "$0.01$", why: "Meski $0.01$ juga benar, soal menanyakan $\\delta$ yang *terbesar*." },
          ],
          explain: "Karena gradiennya $2$, radius maksimum yang cocok adalah $\\delta = \\varepsilon / 2 = 0.02$.",
        },
      },
      {
        type: "apply",
        title: "Strategi bukti untuk fungsi kuadrat",
        body: "Untuk limit nonlinear seperti $\\lim_{x \\to 2} x^2 = 4$, faktorkan $|x^2 - 4| = |x - 2|\\,|x + 2|$. Batasi dulu $\\delta \\le 1$ agar $|x - 2| < 1 \\implies 1 < x < 3 \\implies |x + 2| < 5$. Lalu pilih $\\delta = \\min(1, \\varepsilon / 5)$!",
        q: {
          kind: "mcq",
          prompt: "Jika kamu mengasumsikan $\\delta \\le 1$ di dekat $x = 2$, batas atas mana yang berlaku untuk $|x + 2|$?",
          concept: "limits",
          options: [
            { text: "$3$", why: "Saat $x = 2.9$, $|x+2| = 4.9 > 3$." },
            { text: "$4$", why: "Di $x = 2$, $|x+2| = 4$, jadi di $x = 2.5$ nilainya sudah $4.5$." },
            { text: "$5$", correct: true, why: "$|x - 2| < 1 \\implies 1 < x < 3 \\implies 3 < x + 2 < 5$." },
            { text: "$6$", why: "$6$ memang valid, tetapi $5$ adalah batas tajam dari $1 < x < 3$." },
          ],
          explain: "Dari $1 < x < 3$, tambahkan $2$ untuk memperoleh $3 < x + 2 < 5$, sehingga $|x+2| < 5$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
  {
    id: "ivt-mvt-rolle",
    title: "Pengayaan: TVN, Teorema Rolle & TVR",
    blurb: "Tiga teorema eksistensi utama yang menghubungkan kekontinuan dengan turunan.",
    concepts: ["derivatives"],
    skills: ["calc-avg-roc"],
    cards: [
      {
        type: "discover",
        title: "Tilang kecepatan yang pasti benar",
        body: "Misalkan gerbang tol mencatat masuk pukul 00:00 dan keluar 120 km kemudian pukul 01:00. Kecepatan rata-ratamu $120\\text{ km/jam}$.\n\nBahkan tanpa kamera radar, **Teorema Nilai Rata-Rata (TVR)** menjamin pasti ada *setidaknya satu detik* saat speedometer menunjukkan tepat $120\\text{ km/jam}$.",
      },
      {
        type: "explain",
        title: "Tiga teorema eksistensi",
        body: "- **TVN (Teorema Nilai Antara):** Jika $f$ kontinu pada $[a,b]$ dan $k$ berada di antara $f(a)$ dan $f(b)$, maka $f(c) = k$ untuk suatu $c \\in (a,b)$.\n- **Teorema Rolle:** Jika $f$ kontinu pada $[a,b]$, terdiferensialkan pada $(a,b)$, dan $f(a) = f(b)$, maka $f'(c) = 0$ untuk suatu $c \\in (a,b)$.\n- **TVR (Teorema Nilai Rata-Rata):** Dengan syarat yang sama (tanpa perlu $f(a)=f(b)$), terdapat $c \\in (a,b)$ sehingga:\n\n$$f'(c) = \\frac{f(b) - f(a)}{b - a}.$$",
      },
      {
        type: "explore",
        title: "Bandingkan gradien sekan dan singgung",
        body: "Geser titik sepanjang kurva dan cari posisi ketika garis singgung sejajar dengan garis sekan pada selang.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "derivative-explorer",
            preset: "cubic",
            initialX: 0,
            title: "Intuisi garis singgung sejajar (TVR)",
            guidedPrompt: "Periksa kemiringan sesaat $f'(x)$ di beberapa titik. Pada busur yang mulus, selalu ada garis singgung yang kemiringannya sama dengan rata-rata seluruh selang.",
            challenge: {
              question: "Untuk $f(x) = x^2$ pada $[1, 3]$, nilai $c \\in (1, 3)$ mana yang memenuhi TVR?",
              options: [
                { text: "$c = 1.5$", why: "Di $x=1.5$, $f'(1.5) = 3$, sedangkan kemiringan rata-rata adalah $(9-1)/(3-1) = 4$." },
                { text: "$c = 2$", correct: true, why: "$f'(c) = 2c = \\frac{9-1}{3-1} = 4 \\implies c = 2$." },
                { text: "$c = 2.5$", why: "Di $x=2.5$, $f'(2.5) = 5 \\ne 4$." },
                { text: "$c = 4$", why: "$4$ adalah nilai gradien $f'(c)$, bukan titik $c$." },
              ],
              explain: "Menyelesaikan $f'(c) = 2c = 4$ memberi $c = 2$ (selalu titik tengah untuk fungsi kuadrat!).",
            },
          },
        },
      },
      {
        type: "example",
        title: "Membuktikan polinomial punya tepat satu akar",
        problem: "Tunjukkan bahwa $f(x) = x^3 + 3x - 1$ memiliki **tepat satu** akar real.",
        steps: [
          "Keberadaan (TVN): $f$ kontinu di mana-mana. $f(0) = -1 < 0$ dan $f(1) = 3 > 0$, sehingga menurut TVN ada minimal satu akar di $(0, 1)$.",
          "Ketunggalan (Rolle): Andaikan untuk kontradiksi terdapat dua akar berbeda $r_1 < r_2$.",
          "Maka $f(r_1) = f(r_2) = 0$, jadi menurut Teorema Rolle harus ada $c \\in (r_1, r_2)$ dengan $f'(c) = 0$.",
          "Tetapi $f'(x) = 3x^2 + 3 \\ge 3 > 0$ untuk semua $x$ real — kontradiksi! Jadi akarnya tepat satu. $\\square$",
        ],
      },
      {
        type: "question",
        q: {
          kind: "numeric",
          prompt: "Tentukan nilai $c \\in (0, 2)$ yang dijamin Teorema Nilai Rata-Rata untuk $f(x) = x^2 + 4x$ pada $[0, 2]$.",
          concept: "derivatives",
          answer: 1,
          mistakes: [
            { value: 6, why: "$6$ adalah laju rata-rata $(12-0)/2$, bukan titik $c$ di mana $f'(c) = 6$." },
            { value: 2, why: "Selesaikan $f'(c) = 2c + 4 = 6$." },
          ],
          explain: "Laju rata-ratanya $\\frac{f(2)-f(0)}{2-0} = \\frac{12}{2} = 6$. Menyelesaikan $2c + 4 = 6$ menghasilkan $c = 1$.",
        },
      },
      {
        type: "apply",
        title: "Ketika TVR gagal berlaku",
        body: "Selalu periksa syarat-syaratnya! Pada $[-1, 1]$, $f(x) = |x|$ kontinu dan memenuhi $f(-1) = f(1) = 1$, tetapi $f'(x)$ tidak pernah bernilai $0$.",
        q: {
          kind: "mcq",
          prompt: "Mengapa Teorema Rolle TIDAK berlaku pada $f(x) = |x|$ di $[-1, 1]$?",
          concept: "derivatives",
          options: [
            { text: "$f$ tidak kontinu di $x = 0$", why: "$|x|$ kontinu di mana-mana, termasuk di $0$." },
            { text: "$f(-1) \\ne f(1)$", why: "$|-1| = |1| = 1$, nilai kedua ujung sama." },
            { text: "$f$ tidak terdiferensialkan di $x = 0$", correct: true, why: "Sudut tajam di $x = 0$ merusak keterdiferensialan pada $(-1, 1)$." },
            { text: "$f$ tidak punya minimum di $[-1, 1]$", why: "$f$ punya minimum $0$ di $x = 0$." },
          ],
          explain: "Teorema Rolle mensyaratkan keterdiferensialan pada seluruh selang terbuka $(a, b)$; $|x|$ memiliki sudut tajam di $x = 0$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
  {
    id: "derivative-inequalities-competition",
    title: "Pengayaan: Membuktikan pertidaksamaan dengan kalkulus",
    blurb: "Gunakan kemonotonan dan kecekungan untuk menaklukkan pertidaksamaan kompetisi klasik.",
    concepts: ["diff-apps"],
    skills: ["calc-applications"],
    cards: [
      {
        type: "discover",
        title: "Perbandingan yang mengejutkan",
        body: "Mana yang lebih besar: $e^{\\pi}$ atau $\\pi^{e}$?\n\nDaripada langsung memakai kalkulator, ambil logaritma natural kedua sisi: bandingkan $\\dfrac{\\ln \\pi}{\\pi}$ dengan $\\dfrac{\\ln e}{e}$ — lalu pelajari satu fungsi $g(x) = \\dfrac{\\ln x}{x}$ memakai turunan!",
      },
      {
        type: "explain",
        title: "Resep pertidaksamaan dengan turunan",
        body: "Untuk membuktikan $A(x) \\ge B(x)$ pada $x \\ge x_0$:\n\n- Bentuk selisih $h(x) = A(x) - B(x)$.\n- Periksa titik awal $h(x_0) \\ge 0$.\n- Turunkan: jika $h'(x) \\ge 0$ untuk semua $x > x_0$, maka $h$ tidak pernah turun di bawah $h(x_0)$, jadi $A(x) \\ge B(x)$ seterusnya!\n- Jika tanda $h'$ belum jelas, turunkan **sekali lagi** ($h''$) untuk membuktikan $h'$ monoton.",
      },
      {
        type: "explore",
        title: "Bandingkan garis singgung vs kurva",
        body: "Amati bagaimana kurva cekung atas selalu berada di atas garis singgungnya — alasan geometris mengapa $e^x \\ge 1 + x$ berlaku untuk semua $x$ real.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "derivative-explorer",
            preset: "exp",
            initialX: 0,
            showSecond: true,
            title: "Kecekungan membuktikan e^x ≥ 1 + x",
            guidedPrompt: "Atur $x = 0$. Garis singgungnya $y = 1 + x$. Karena $f''(x) = e^x > 0$ di mana-mana, kurva melengkung naik menjauhi garis singgungnya di kedua sisi.",
            challenge: {
              question: "Di $x = 0$, garis singgung $f(x) = e^x$ adalah $1 + x$. Apa yang dijamin oleh $f''(x) > 0$?",
              options: [
                { text: "$e^x < 1 + x$ untuk semua $x \\ne 0$", why: "Itu sifat kurva cekung bawah ($f'' < 0$)." },
                { text: "$e^x > 1 + x$ untuk semua $x \\ne 0$", correct: true, why: "Kecekungan atas tegas menempatkan kurva tepat di atas setiap garis singgungnya selain di titik singgung." },
                { text: "$e^x = 1 + x$ untuk semua $x$", why: "Keduanya hanya bernilai sama di $x = 0$." },
                { text: "$e^x$ punya titik balik di $x = 0$", why: "$f'(0) = 1 \\ne 0$." },
              ],
              explain: "Karena $h(x) = e^x - 1 - x$ memenuhi $h(0)=0$, $h'(0)=0$, dan $h''(x) = e^x > 0$, maka $x=0$ adalah minimum global tegas.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Membuktikan e^π > π^e tanpa kalkulator",
        problem: "Buktikan bahwa $e^{\\pi} > \\pi^{e}$.",
        steps: [
          "Definisikan $g(x) = \\dfrac{\\ln x}{x}$ untuk $x > 0$.",
          "Turunkan dengan aturan pembagian: $g'(x) = \\dfrac{1 - \\ln x}{x^2}$.",
          "Untuk $x > e$, $\\ln x > 1$, jadi $g'(x) < 0$: $g$ turun tegas pada $[e, \\infty)$.",
          "Karena $\\pi > e$, diperoleh $g(\\pi) < g(e)$, yaitu $\\dfrac{\\ln \\pi}{\\pi} < \\dfrac{\\ln e}{e}$.",
          "Kalikan dengan $e\\pi > 0$: $e\\ln\\pi < \\pi\\ln e \\implies \\ln(\\pi^e) < \\ln(e^\\pi) \\implies \\pi^e < e^\\pi$. $\\square$",
        ],
      },
      {
        type: "question",
        q: {
          kind: "mcq",
          prompt: "Di manakah $g(x) = \\dfrac{\\ln x}{x}$ mencapai maksimum global untuk $x > 0$?",
          concept: "diff-apps",
          options: [
            { text: "$x = 1$", why: "Di $x = 1$, $g(1) = 0$, sedangkan $g(e) = 1/e > 0$." },
            { text: "$x = e$", correct: true, why: "$g'(x) = (1 - \\ln x)/x^2 = 0$ hanya saat $\\ln x = 1$, yaitu $x = e$." },
            { text: "$x = \\pi$", why: "Untuk $x > e$, $g'(x) < 0$, jadi $g(\\pi)$ sudah lebih kecil daripada $g(e)$." },
            { text: "$x = 2$", why: "Di $x = 2$, $1 - \\ln 2 > 0$, jadi $g$ masih naik." },
          ],
          explain: "$g'(x)$ berganti tanda dari positif ke negatif di $x = e$, sehingga $x = e$ adalah maksimum global tunggal.",
        },
      },
      {
        type: "apply",
        title: "Pertidaksamaan trigonometri klasik",
        body: "Gunakan $h(x) = x - \\sin x$ untuk $x > 0$. Karena $h(0) = 0$ dan $h'(x) = 1 - \\cos x \\ge 0$ (positif tegas kecuali di titik terpisah), maka $h(x) > 0$ untuk semua $x > 0$.",
        q: {
          kind: "mcq",
          prompt: "Turunan mana yang membuktikan $\\sin x > x - \\dfrac{x^3}{6}$ untuk semua $x > 0$?",
          concept: "diff-apps",
          options: [
            { text: "$h'(x) = \\cos x - 1 + \\frac{x^2}{2} > 0$", correct: true, why: "Menurunkan sekali lagi memberi $h''(x) = x - \\sin x > 0$, jadi $h'(x) > h'(0) = 0$!" },
            { text: "$h'(x) = \\cos x + \\frac{x^2}{2}$", why: "Turunan dari $-x$ adalah $-1$, bukan $0$." },
            { text: "$h'(x) = -\\sin x + x$", why: "Itu adalah turunan kedua (sampai tanda), bukan turunan pertama." },
            { text: "$h'(x) = \\cos x - 1$", why: "Suku $+x^3/6$ belum diturunkan." },
          ],
          explain: "Misalkan $h(x) = \\sin x - x + x^3/6$. Maka $h(0) = h'(0) = 0$ dan $h''(x) = x - \\sin x > 0$ untuk $x > 0$, sehingga $h(x) > 0$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
];

export const p8Enrich: Module = {
  id: "calculus-i-enrichment",
  title: "Kalkulus I — Pengayaan & Pembuktian",
  description: "Bukti ε–δ opsional, teorema eksistensi, dan pertidaksamaan kompetisi.",
  colour: "#4F46E5",
  soft: "#EEF2FF",
  glyph: "ε–δ",
  lessons: L,
};
