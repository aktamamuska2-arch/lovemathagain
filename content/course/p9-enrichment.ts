import type { Lesson, Module } from "@/lib/course/types";

// Pelajaran Pengayaan & Pembuktian Opsional untuk Fase 9 (Kalkulus II).
// Ditempatkan di akhir masing-masing unit melalui kunci "phase/unit" di placement.ts
// sehingga 38 pelajaran inti kurikulum tetap utuh dan tidak terganggu.

const L: Lesson[] = [
  {
    id: "darboux-sums-and-bounds",
    title: "Pengayaan: Jumlah Darboux & batas integral",
    blurb: "Apit setiap integral tentu dari bawah dan atas bahkan tanpa mengetahui antiturunannya.",
    concepts: ["integration"],
    skills: ["calc-riemann"],
    cards: [
      {
        type: "discover",
        title: "Mengurung integral yang tak punya rumus dasar",
        body: "Meskipun $f(x) = e^{-x^2}$ tidak memiliki antiturunan elementer, kamu tetap bisa **membuktikan** batas bawah dan atas yang ketat untuk $\\int_0^1 e^{-x^2}\\,dx$ dengan mengapitnya di antara jumlah Darboux *bawah* dan *atas*.",
      },
      {
        type: "explain",
        title: "Jumlah atas vs jumlah bawah",
        body: "Bagi $[a,b]$ menjadi subselang $I_k = [x_{k-1}, x_k]$. Pada tiap potongan, ambil:\n\n- $m_k = \\inf_{x \\in I_k} f(x)$ untuk **Jumlah Darboux Bawah** $L(f, P) = \\sum m_k \\Delta x_k$.\n- $M_k = \\sup_{x \\in I_k} f(x)$ untuk **Jumlah Darboux Atas** $U(f, P) = \\sum M_k \\Delta x_k$.\n\nUntuk fungsi monoton pada $[a,b]$, selisihnya menyusut rapi:\n\n$$U(f, P) - L(f, P) = \\frac{b-a}{n}\\,\\bigl|f(b) - f(a)\\bigr|.$$",
      },
      {
        type: "explore",
        title: "Persempit celah galat atas dan bawah",
        body: "Beralihlah antara jumlah Riemann Kiri dan Kanan pada fungsi naik. Selisih keduanya persis sama dengan celah Darboux atas dikurangi bawah!",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "integral-explorer",
            preset: "poly",
            initialN: 6,
            initialMethod: "left",
            title: "Celah Darboux atas & bawah",
            guidedPrompt: "Bandingkan jumlah Kiri (bawah) dan Kanan (atas) saat $n = 4$, lalu saat $n = 16$. Amati bagaimana menggandakan $n$ membagi dua selisih galat.",
            challenge: {
              question: "Untuk $f(x) = x^2$ pada $[0, 2]$ dengan $n = 10$ potongan sama lebar, berapakah $U - L$?",
              options: [
                { text: "$0.4$", why: "Itu adalah $\\Delta x \\cdot 2$, lupa bahwa $f(2) - f(0) = 4$." },
                { text: "$0.8$", correct: true, why: "$(2/10) \\cdot (f(2) - f(0)) = 0.2 \\times 4 = 0.8$." },
                { text: "$1.6$", why: "Bagi $(2 - 0)(4 - 0) = 8$ dengan $n = 10$, bukan $5$." },
                { text: "$0.2$", why: "$0.2$ hanyalah lebar potongan $\\Delta x$." },
              ],
              explain: "Karena persegi panjangnya saling ber-teleskop, $U - L = \\frac{b-a}{n}(f(b)-f(a)) = \\frac{2}{10}(4-0) = 0.8$.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Membatasi integral non-elementer",
        problem: "Buktikan bahwa $\\dfrac{1}{e} \\le \\int_0^1 e^{-x^2}\\,dx \\le 1$.",
        steps: [
          "Pada $[0, 1]$, berlaku $0 \\le x^2 \\le 1$, sehingga $-1 \\le -x^2 \\le 0$.",
          "Karena $e^t$ fungsi naik, maka $e^{-1} \\le e^{-x^2} \\le e^0 = 1$ untuk semua $x \\in [0, 1]$.",
          "Integralkan di sepanjang selang selebar $1$: $\\int_0^1 e^{-1}\\,dx \\le \\int_0^1 e^{-x^2}\\,dx \\le \\int_0^1 1\\,dx$.",
          "Diperoleh $\\dfrac{1}{e} \\le \\int_0^1 e^{-x^2}\\,dx \\le 1$. $\\square$",
        ],
      },
      {
        type: "question",
        q: {
          kind: "numeric",
          prompt: "Untuk fungsi naik $f(x) = x^3$ pada $[0, 2]$, berapa minimal banyaknya subselang sama lebar $n$ agar $U - L \\le 0.8$?",
          concept: "integration",
          answer: 20,
          mistakes: [
            { value: 10, why: "Saat $n = 10$, $U - L = (2/10)(8 - 0) = 1.6 > 0.8$." },
            { value: 16, why: "Hitung $(b-a)(f(b)-f(a)) / 0.8 = 2 \\times 8 / 0.8$." },
          ],
          explain: "$U - L = \\frac{2}{n}(8 - 0) = \\frac{16}{n} \\le 0.8 \\iff n \\ge 20$.",
        },
      },
      {
        type: "apply",
        title: "Cauchy–Schwarz untuk integral",
        body: "Senjata kompetisi lainnya adalah $\\left(\\int_a^b f(x)g(x)\\,dx\\right)^2 \\le \\left(\\int_a^b f(x)^2\\,dx\\right)\\left(\\int_a^b g(x)^2\\,dx\\right)$.",
        q: {
          kind: "mcq",
          prompt: "Jika $\\int_0^1 f(x)^2\\,dx = 9$, berapa nilai maksimum yang mungkin dari $\\int_0^1 f(x)\\,dx$ menurut Cauchy–Schwarz (dengan $g(x) = 1$)?",
          concept: "integration",
          options: [
            { text: "$9$", why: "Ambil akar kuadrat dari $\\int f^2 \\cdot \\int 1^2 = 9 \\times 1$." },
            { text: "$3$", correct: true, why: "$(\\int_0^1 f)^2 \\le (\\int_0^1 f^2)(\\int_0^1 1) = 9 \\cdot 1 \\implies \\int_0^1 f \\le 3$." },
            { text: "$4.5$", why: "Itu membagi dua $9$, bukan mengakarkannya." },
            { text: "$81$", why: "Itu mengkuadratkan $9$, bukan mengambil akarnya." },
          ],
          explain: "Dengan $g(x) = 1$, $\\int_0^1 1^2\\,dx = 1$, sehingga $(\\int_0^1 f)^2 \\le 9$, maka $\\int_0^1 f \\le 3$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
  {
    id: "reduction-formulas",
    title: "Pengayaan: Rumus reduksi & produk Wallis",
    blurb: "Taklukkan integral berpangkat tinggi secara rekursif dengan satu langkah integral parsial.",
    concepts: ["int-techniques"],
    skills: ["calc-int-techniques"],
    cards: [
      {
        type: "discover",
        title: "Menghitung $\\int \\sin^{10} x\\,dx$ tanpa repot",
        body: "Menjabarkan $\\sin^{10} x$ dengan identitas sudut setengah membutuhkan setengah halaman. Sebaliknya, susun **rumus reduksi** yang menurunkan $I_n$ ke $I_{n-2}$ dalam satu baris — mengubah pangkat $10$ menjadi $8, 6, 4, 2, 0$ dengan mudah.",
      },
      {
        type: "explain",
        title: "Rumus reduksi sinus",
        body: "Misalkan $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$ untuk bilangan bulat $n \\ge 0$. Menerapkan integral parsial dengan $u = \\sin^{n-1} x$ dan $dv = \\sin x\\,dx$ menghasilkan rekurensi klasik:\n\n$$I_n = \\frac{n - 1}{n}\\,I_{n-2} \\quad (n \\ge 2).$$\n\nDengan nilai dasar $I_0 = \\dfrac{\\pi}{2}$ dan $I_1 = 1$, setiap $I_n$ langsung ketemu dalam hitungan detik!",
      },
      {
        type: "explore",
        title: "Geometri integral parsial",
        body: "Segarkan kembali pembagian luas persegi panjang di balik integral parsial — mesin utama di balik setiap rumus reduksi.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "technique-explorer",
            preset: "ibp",
            title: "Pembagian luas parsial pendorong rekursi",
            guidedPrompt: "Amati bagaimana $\\int u\\,dv = uv - \\int v\\,du$ menukar satu integral dengan suku batas dikurangi integral yang lebih sederhana.",
            challenge: {
              question: "Menggunakan $I_n = \\frac{n-1}{n} I_{n-2}$ dengan $I_1 = 1$, berapakah $I_5 = \\int_0^{\\pi/2} \\sin^5 x\\,dx$?",
              options: [
                { text: "$\\frac{8}{15}$", correct: true, why: "$I_5 = \\frac{4}{5} I_3 = \\frac{4}{5}\\cdot\\frac{2}{3} I_1 = \\frac{8}{15}$." },
                { text: "$\\frac{4}{5}$", why: "Itu baru satu langkah turun ($\\frac{4}{5}I_3$), lupa $I_3 = \\frac{2}{3}$." },
                { text: "$\\frac{3\\pi}{16}$", why: "Hanya $n$ genap yang memuat faktor $\\pi$; $n$ ganjil berhenti di $I_1 = 1$." },
                { text: "$\\frac{2}{3}$", why: "Itu adalah $I_3$, bukan $I_5$." },
              ],
              explain: "$I_5 = \\frac{4}{5}\\cdot\\frac{2}{3}\\cdot 1 = \\frac{8}{15}$.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Menghitung $I_4 = \\int_0^{\\pi/2} \\sin^4 x\\,dx$",
        problem: "Gunakan rumus reduksi $I_n = \\dfrac{n-1}{n} I_{n-2}$ untuk menghitung $I_4$.",
        steps: [
          "Terapkan rumus untuk $n = 4$: $I_4 = \\dfrac{3}{4} I_2$.",
          "Terapkan lagi untuk $n = 2$: $I_2 = \\dfrac{1}{2} I_0$.",
          "Substitusikan $I_0 = \\int_0^{\\pi/2} 1\\,dx = \\dfrac{\\pi}{2}$.",
          "Kalikan: $I_4 = \\dfrac{3}{4} \\cdot \\dfrac{1}{2} \\cdot \\dfrac{\\pi}{2} = \\dfrac{3\\pi}{16}$.",
        ],
      },
      {
        type: "question",
        q: {
          kind: "mcq",
          prompt: "Untuk $J_n = \\int_0^1 x^n e^x\\,dx$, integral parsial menghasilkan $J_n = e - n J_{n-1}$. Diketahui $J_0 = e - 1$, berapakah $J_2$?",
          concept: "int-techniques",
          options: [
            { text: "$e - 2$", correct: true, why: "$J_1 = e - (e-1) = 1$, sehingga $J_2 = e - 2(1) = e - 2$." },
            { text: "$e - 1$", why: "Itu adalah $J_0$, bukan $J_2$." },
            { text: "$1$", why: "Itu adalah $J_1$." },
            { text: "$2e - 2$", why: "Periksa pengurangannya: $J_1 = e - (e - 1) = 1$." },
          ],
          explain: "$J_1 = e - J_0 = e - (e - 1) = 1$, lalu $J_2 = e - 2J_1 = e - 2$.",
        },
      },
      {
        type: "apply",
        title: "Rumus Wallis yang mengejutkan untuk π",
        body: "Karena $0 \\le \\sin^{2k+1} x \\le \\sin^{2k} x \\le \\sin^{2k-1} x$ pada $[0, \\pi/2]$, mengapit $I_{2k}$ di antara $I_{2k+1}$ dan $I_{2k-1}$ menghasilkan **produk Wallis**: $\\dfrac{\\pi}{2} = \\dfrac{2}{1}\\cdot\\dfrac{2}{3}\\cdot\\dfrac{4}{3}\\cdot\\dfrac{4}{5}\\cdots$!",
        q: {
          kind: "mcq",
          prompt: "Untuk $I_n = \\int_0^{\\pi/2} \\sin^n x\\,dx$, pertidaksamaan mana yang selalu benar?",
          concept: "int-techniques",
          options: [
            { text: "$I_{n+1} \\le I_n$", correct: true, why: "Di $[0, \\pi/2]$, $0 \\le \\sin x \\le 1$, sehingga memangkatkan lebih tinggi memperkecil integran." },
            { text: "$I_{n+1} \\ge I_n$", why: "Mengalikan bilangan di $[0,1]$ dengan dirinya sendiri membuatnya lebih kecil, bukan lebih besar." },
            { text: "$I_{n+1} = I_n$", why: "Nilainya terus menurun seiring membesarnya $n$." },
            { text: "$I_n < 0$ untuk $n$ ganjil", why: "$\\sin x \\ge 0$ pada $[0, \\pi/2]$, jadi semua $I_n$ positif tegas." },
          ],
          explain: "Karena $0 \\le \\sin x \\le 1$ pada $[0, \\pi/2]$, berlaku $\\sin^{n+1} x \\le \\sin^n x$, sehingga $I_{n+1} \\le I_n$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
  {
    id: "absolute-conditional-convergence",
    title: "Pengayaan: Konvergensi mutlak vs bersyarat",
    blurb: "Mengapa menyusun ulang penjumlahan tak hingga bisa mengubah jawabannya — dan kapan tidak bisa.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "discover",
        title: "Ketika $a + b \\ne b + a$",
        body: "Untuk penjumlahan hingga, urutan tidak pernah berpengaruh. Namun pada deret harmonik selang-seling $1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\cdots = \\ln 2$, mengambil dua suku positif lalu satu negatif mengubah jumlahnya menjadi $\\frac{3}{2}\\ln 2$!\n\nBahkan **Teorema Penyusunan Ulang Riemann** menyatakan kamu bisa mengurutkannya agar konvergen ke *bilangan real mana pun*.",
      },
      {
        type: "explain",
        title: "Dua tingkat konvergensi",
        body: "- **Konvergen mutlak:** $\\sum |a_n|$ konvergen. Maka $\\sum a_n$ juga konvergen, dan *semua* penyusunan ulang menghasilkan jumlah yang sama persis.\n- **Konvergen bersyarat:** $\\sum a_n$ konvergen, tetapi $\\sum |a_n|$ divergen. Tanda positif-negatif memegang peran pembatalan yang krusial!",
      },
      {
        type: "explore",
        title: "Bandingkan perilaku jumlah parsial",
        body: "Amati bagaimana jumlah parsial dari deret geometri yang konvergen mutlak mengunci limitnya dengan sangat cepat dari satu sisi.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "series-lab",
            preset: "partial-sums",
            title: "Konvergensi cepat jumlah parsial geometri",
            guidedPrompt: "Tambahkan jumlah suku $N$ dan lihat seberapa cepat sisa ekor mutlaknya lenyap.",
            challenge: {
              question: "Bagaimana klasifikasi deret $\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}$?",
              options: [
                { text: "Divergen", why: "Deret ini konvergen ke $\\ln 2$ menurut Uji Deret Selang-Seling." },
                { text: "Konvergen bersyarat", correct: true, why: "Deretnya konvergen, tetapi deret nilai mutlaknya adalah deret harmonik $\\sum 1/n$ yang divergen." },
                { text: "Konvergen mutlak", why: "$\\sum |(-1)^{n+1}/n| = \\sum 1/n$ divergen." },
                { text: "Divergen oleh uji suku ke-$n$", why: "$1/n \\to 0$, sehingga uji suku ke-$n$ tidak menyimpulkan apa pun." },
              ],
              explain: "Deret harmonik selang-seling lolos Uji Selang-Seling (konvergen) tetapi gagal konvergen mutlak ($p = 1$).",
            },
          },
        },
      },
      {
        type: "example",
        title: "Mengklasifikasikan $\\sum_{n=1}^{\\infty} \\dfrac{(-1)^n}{n^2}$",
        problem: "Tentukan apakah $\\sum_{n=1}^\\infty \\dfrac{(-1)^n}{n^2}$ konvergen mutlak, konvergen bersyarat, atau divergen.",
        steps: [
          "Uji nilai mutlaknya dulu: $\\sum_{n=1}^\\infty \\left|\\dfrac{(-1)^n}{n^2}\\right| = \\sum_{n=1}^\\infty \\dfrac{1}{n^2}$.",
          "Ini adalah deret-$p$ dengan $p = 2 > 1$, sehingga **konvergen**.",
          "Oleh karena itu $\\sum_{n=1}^\\infty \\dfrac{(-1)^n}{n^2}$ **konvergen mutlak** (dan dapat diurutkan ulang secara aman ke $-\\pi^2/12$).",
        ],
      },
      {
        type: "question",
        q: {
          kind: "mcq",
          prompt: "Deret manakah yang **konvergen bersyarat**?",
          concept: "infinite-series",
          options: [
            { text: "$\\sum_{n=1}^\\infty \\frac{(-1)^n}{\\sqrt{n}}$", correct: true, why: "Konvergen lewat Uji Selang-Seling ($1/\\sqrt{n} \\downarrow 0$), tetapi $\\sum 1/\\sqrt{n}$ divergen ($p = 1/2 \\le 1$)." },
            { text: "$\\sum_{n=1}^\\infty \\frac{(-1)^n}{n^3}$", why: "$p = 3 > 1$, sehingga konvergen *mutlak*." },
            { text: "$\\sum_{n=1}^\\infty \\frac{1}{n^2}$", why: "Semua sukunya positif dan konvergen, jadi konvergen *mutlak*." },
            { text: "$\\sum_{n=1}^\\infty (-1)^n \\frac{n}{n+1}$", why: "Sukunya tidak menuju $0$, jadi **divergen**." },
          ],
          explain: "Untuk $p = 1/2 \\in (0, 1]$, deret-$p$ selang-seling konvergen bersyarat.",
        },
      },
      {
        type: "apply",
        title: "Selalu periksa titik ujung deret pangkat",
        body: "Uji Rasio menemukan selang terbuka $(c - R, c + R)$ tempat konvergensi mutlak. Di titik ujung $x = c \\pm R$, Uji Rasio memberi $L = 1$ — sehingga kamu harus menguji masing-masing ujung secara terpisah!",
        q: {
          kind: "mcq",
          prompt: "Untuk $\\sum_{n=1}^\\infty \\frac{x^n}{n}$, manakah selang konvergensi yang tepat?",
          concept: "infinite-series",
          options: [
            { text: "$(-1, 1)$", why: "Di $x = -1$, muncul deret harmonik selang-seling yang konvergen!" },
            { text: "$[-1, 1)$", correct: true, why: "Konvergen bersyarat di $x = -1$, divergen di $x = 1$ (deret harmonik)." },
            { text: "$(-1, 1]$", why: "Di $x = 1$, deret harmonik divergen." },
            { text: "$[-1, 1]$", why: "Deret harmonik di $x = 1$ divergen." },
          ],
          explain: "$R = 1$. Di $x = -1$ konvergen bersyarat; di $x = 1$ divergen. Jadi $[-1, 1)$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
  {
    id: "taylor-remainder-error-bounds",
    title: "Pengayaan: Sisa Taylor & batas galat",
    blurb: "Ketahui secara pasti seberapa akurat polinomial Taylormu sebelum mempercayai satu digit pun.",
    concepts: ["infinite-series"],
    skills: ["calc-series"],
    cards: [
      {
        type: "discover",
        title: "Berapa banyak suku yang benar-benar kubutuhkan?",
        body: "Menaksir $e^{0.5}$ dengan $1 + 0.5 + \\frac{0.5^2}{2}$ menghasilkan $1.625$. Seberapa dekatkah itu dengan nilai eksak — dalam batas $0.05$? Dalam $0.001$?\n\n**Teorema Sisa Taylor** menjawabnya secara ketat *tanpa* perlu tahu nilai asli $e^{0.5}$!",
      },
      {
        type: "explain",
        title: "Batas galat Lagrange",
        body: "Jika $f$ punya $n + 1$ turunan dan $|f^{(n+1)}(t)| \\le M$ untuk semua $t$ di antara $a$ dan $x$, maka galat $|R_n(x)| = |f(x) - T_n(x)|$ memenuhi:\n\n$$|R_n(x)| \\le \\frac{M}{(n + 1)!}\\,|x - a|^{n+1}.$$\n\nUntuk deret selang-seling yang sukunya mengecil menuju $0$, galatnya lebih mudah lagi: tak pernah melebihi **suku pertama yang dibuang**!",
      },
      {
        type: "explore",
        title: "Saksikan galat Taylor lenyap",
        body: "Naikkan derajat polinomial $n$ untuk $\\sin x$ dan lihat betapa rapatnya kurva menempel pada $\\sin x$ di selang yang semakin lebar.",
        widget: {
          kind: "calc-lab",
          lab: {
            type: "series-lab",
            preset: "taylor-sin",
            title: "Galat Lagrange menyusut saat derajat n naik",
            guidedPrompt: "Bandingkan derajat $n = 1$, $n = 3$, dan $n = 5$ di $x = 1$. Menambah satu suku ganjil saja menurunkan galat lebih dari $20$ kali lipat!",
            challenge: {
              question: "Memakai $|\\sin^{(n+1)}(t)| \\le 1$, berapa batas galat Lagrange untuk polinomial Maclaurin derajat $3$ dari $\\sin x$ di $x = 1$?",
              options: [
                { text: "$\\frac{1}{6}$", why: "Sisa Lagrange memakai $(n+1)! = 4! = 24$, bukan $3!$." },
                { text: "$\\frac{1}{24}$", correct: true, why: "$|R_3(1)| \\le \\frac{1}{4!}|1|^4 = \\frac{1}{24} \\approx 0.0417$." },
                { text: "$\\frac{1}{120}$", why: "Karena koefisien $x^4$ pada $\\sin x$ adalah $0$, $T_3 = T_4$ sehingga memang bisa diperketat ke $1/5! = 1/120$, namun rumus Lagrange langsung untuk $n=3$ memberi $1/24$!" },
                { text: "$1$", why: "Jangan lupa membagi dengan $(n+1)! = 24$." },
              ],
              explain: "Penerapan langsung rumus Lagrange untuk $n = 3$ dan $M = 1$ memberi $\\frac{1}{4!} = \\frac{1}{24}$.",
            },
          },
        },
      },
      {
        type: "example",
        title: "Membatasi galat untuk $e^{0.5}$",
        problem: "Batasi galat taksiran $e^{0.5}$ menggunakan $T_2(x) = 1 + x + \\frac{x^2}{2}$.",
        steps: [
          "Di sini $n = 2$, $a = 0$, $x = 0.5$, dan $f^{(3)}(t) = e^t$.",
          "Pada $[0, 0.5]$, $e^t$ naik, sehingga $e^t \\le e^{0.5} < 2$ (menggunakan batas aman $M = 2$).",
          "Terapkan Lagrange: $|R_2(0.5)| \\le \\dfrac{2}{3!}(0.5)^3 = \\dfrac{2}{6} \\cdot \\dfrac{1}{8} = \\dfrac{1}{24} \\approx 0.0417$.",
          "Jadi $e^{0.5} \\approx 1.625$ dijamin akurat hingga selisih $0.042$ (galat nyatanya $\\approx 0.024$).",
        ],
      },
      {
        type: "question",
        q: {
          kind: "numeric",
          prompt: "Dengan batas galat deret selang-seling untuk $\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$ di $x = 1$, berapa batas galat jika kamu berhenti setelah $3$ suku pertama ($1 - \\frac{1}{2} + \\frac{1}{3}$)?",
          concept: "infinite-series",
          answer: 0.25,
          tolerance: 0.005,
          mistakes: [
            { value: 0.3333, why: "Itu suku terakhir yang *dipakai* ($1/3$); batas galat adalah besar suku pertama yang *dibuang*." },
            { value: 0.2, why: "Suku berikutnya setelah $+1/3$ adalah $-1/4$, bukan $+1/5$." },
          ],
          explain: "Suku pertama yang dibuang adalah $-\\frac{1}{4}$, sehingga galat deret selang-seling paling besar $|{-\\frac{1}{4}}| = 0.25$.",
        },
      },
      {
        type: "apply",
        title: "Membuktikan $e^x$ sama dengan deret Maclaurin-nya",
        body: "Untuk setiap $x$ tetap, $|R_n(x)| \\le \\dfrac{e^{|x|}\\,|x|^{n+1}}{(n+1)!}$. Karena faktorial selalu mengalahkan eksponensial untuk setiap $|x|$ tetap, $\\lim_{n\\to\\infty} R_n(x) = 0$ — membuktikan $e^x = \\sum_{k=0}^\\infty \\dfrac{x^k}{k!}$ konvergen ke $e^x$ di mana-mana!",
        q: {
          kind: "mcq",
          prompt: "Apa yang terjadi pada $\\dfrac{x^n}{n!}$ saat $n \\to \\infty$ untuk sebarang bilangan real $x$ tetap?",
          concept: "infinite-series",
          options: [
            { text: "Konvergen ke $0$", correct: true, why: "Pada akhirnya $n > 2|x|$, sehingga setiap faktor baru membagi suku menjadi setengahnya atau kurang." },
            { text: "Divergen saat $|x| > 1$", why: "Faktorial tumbuh jauh lebih cepat daripada eksponensial $|x|^n$." },
            { text: "Konvergen ke $e^x$", why: "*Jumlahnya* yang konvergen ke $e^x$; masing-masing sukunya lenyap ke $0$." },
            { text: "Konvergen ke $1$", why: "Hanya untuk $n$ kecil suku mungkin dekat ke $1$; saat $n \\to \\infty$, nilainya menuju $0$." },
          ],
          explain: "Untuk setiap $x$ tetap, $\\lim_{n\\to\\infty} \\frac{x^n}{n!} = 0$, sehingga sisa Lagrange dari $e^x$ menuju $0$.",
        },
      },
      { type: "continue", body: "Lanjutkan ke pelajaran berikutnya." },
    ],
  },
];

export const p9Enrich: Module = {
  id: "calculus-ii-enrichment",
  title: "Kalkulus II — Pengayaan & Pembuktian",
  description: "Batas Darboux opsional, rumus reduksi, teorema penyusunan ulang, dan batas galat Taylor.",
  colour: "#C026D3",
  soft: "#FDF4FF",
  glyph: "Rₙ",
  lessons: L,
};
