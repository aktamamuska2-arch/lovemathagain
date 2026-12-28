import type { Widget } from "@/lib/course/types";

export interface Section { heading?: string; body: string; widget?: Widget; custom?: "fibonacci" | "halves" | "compound" }
export interface Discovery { slug: string; title: string; teaser: string; minutes: number; colour: string; image: string; sections: Section[]; connects: { label: string; href: string }[] }

export const DISCOVERIES: Discovery[] = [
  {
    slug: "primes", title: "Misteri bilangan prima", teaser: "Sederhana didefinisikan, mustahil ditebak polanya.", minutes: 5, colour: "#7C3AED", image: "/images/discover-primes.jpg",
    sections: [
      { body: "Bilangan prima adalah bilangan bulat yang tepat memiliki dua faktor: 1 dan dirinya sendiri. $2, 3, 5, 7, 11, 13, \\dots$\n\nIni salah satu definisi paling sederhana dalam matematika. Namun sebagian masalah tersulit yang belum terpecahkan di dunia justru tentang bilangan prima." },
      { heading: "Temukan sendiri", body: "Lebih dari 2.000 tahun lalu, Eratosthenes menemukan bilangan prima dengan mencoret kelipatannya. Cobalah sendiri.", widget: { kind: "sieve", max: 100 } },
      { heading: "Jumlahnya tak terbatas", body: "Sekitar 300 SM, Euclid membuktikan bahwa ada **tak hingga banyaknya** bilangan prima. Argumennya sangat indah: andaikan kamu punya daftar *semua* bilangan prima. Kalikan semuanya lalu tambahkan 1. Bilangan baru itu selalu bersisa 1 jika dibagi dengan setiap prima di daftarmu, jadi ia sendiri prima atau punya faktor prima yang belum ada di daftar. Apa pun yang terjadi, daftar itu tidak pernah lengkap." },
      { heading: "Di mana letaknya?", body: "Bilangan prima makin jarang saat angkanya membesar, tetapi tanpa pola sederhana. Terkadang dua prima duduk bersebelahan, seperti $11$ dan $13$, atau $101$ dan $103$. Ini disebut **prima kembar**. Belum ada yang tahu apakah jumlahnya tak terbatas — ini masih menjadi pertanyaan terbuka selama lebih dari seabad.\n\nBilangan prima juga menjaga keamanan data bankmu: enkripsi modern mengandalkan fakta bahwa mengalikan dua prima raksasa sangat mudah, tetapi memfaktorkannya kembali luar biasa sulit." },
    ],
    connects: [{ label: "Pelajaran: Bilangan prima", href: "/lesson/primes/" }, { label: "Pelajaran: Faktor dan kelipatan", href: "/lesson/factors-multiples/" }],
  },
  {
    slug: "golden-ratio", title: "Kelinci, bunga matahari, dan rasio emas", teaser: "Barisan yang terus muncul di alam.", minutes: 5, colour: "#F59E0B", image: "/images/discover-golden-ratio.jpg",
    sections: [
      { body: "Mulailah dengan $1, 1$. Setiap bilangan baru adalah jumlah dua bilangan sebelumnya:\n\n$$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \\dots$$\n\nIni adalah **bilangan Fibonacci**, dinamai dari matematikawan Italia abad ke-13 yang memakainya dalam teka-teki perkembangan kelinci." },
      { heading: "Bagi setiap angka dengan angka sebelumnya", body: "Sesuatu yang unik terjadi saat kamu membagi setiap bilangan Fibonacci dengan bilangan sebelumnya. Lanjutkan langkah demi langkah dan lihat hasilnya.", custom: "fibonacci" },
      { heading: "Rasio emas", body: "Perbandingan itu terus mendekati sebuah bilangan bernama **rasio emas**, ditulis $\\varphi$ (phi):\n\n$$\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$$\n\nHitung spiral pada bunga matahari atau buah pinus, dan kamu sering menemukan dua bilangan Fibonacci berurutan, seperti 34 dan 55. Menata biji pada sudut emas tidak menyisakan celah, sehingga tanaman memanfaatkan ruang dengan seefisien mungkin." },
    ],
    connects: [{ label: "Pelajaran: Pola dan barisan", href: "/lesson/patterns/" }, { label: "Pelajaran: Desimal", href: "/lesson/decimals/" }],
  },
  {
    slug: "infinity", title: "Menjumlahkan tanpa henti", teaser: "Bisakah tak hingga banyaknya hal berjumlah sesuatu yang kecil?", minutes: 4, colour: "#2563EB", image: "/images/discover-infinity.jpg",
    sections: [
      { body: "Berjalanlah setengah jarak menuju tembok. Lalu setengah dari sisa jaraknya. Lalu setengah dari sisanya lagi. Kamu mengambil tak hingga banyaknya langkah. Apakah kamu pernah sampai ke tembok?\n\nFilsuf Yunani Zeno mengira teka-teki ini membuktikan gerak itu mustahil." },
      { heading: "Lihat setengah bagian terisi", body: "Setiap langkah menambahkan setengah dari yang tersisa: $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots$", custom: "halves" },
      { heading: "Jawabannya adalah 1", body: "Celahnya menjadi lebih kecil daripada angka sekecil apa pun yang bisa kamu sebutkan, jadi matematikawan menyatakan jumlah tak hingga ini **sama dengan** tepat 1:\n\n$$\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{16} + \\dots = 1$$\n\nGagasan limit ini — mendekati sedekat yang kamu mau — adalah jantung kalkulus. Begitulah matematika menjinakkan ketakterhinggaan." },
    ],
    connects: [{ label: "Pelajaran: Apa itu pecahan", href: "/lesson/what-is-a-fraction/" }, { label: "Pelajaran: Pecahan senilai", href: "/lesson/equivalent-fractions/" }],
  },
  {
    slug: "money", title: "Matematika di balik uang", teaser: "Mengapa mulai menabung sejak dini mengubah segalanya.", minutes: 4, colour: "#16A34A", image: "/images/discover-money.jpg",
    sections: [
      { body: "Simpan Rp 1.000.000 di rekening yang memberi bunga 10% per tahun. Setelah satu tahun kamu punya Rp 1.100.000. Setelah dua tahun bukan Rp 1.200.000, melainkan **Rp 1.210.000**, karena bunga 10% tahun kedua dihitung dari Rp 1.100.000, termasuk bunganya.\n\nBunga yang menghasilkan bunga lagi disebut **bunga majemuk**." },
      { heading: "Coba ubah angkanya", body: "Atur suku bunga tahunan dan jumlah tahunnya.", custom: "compound" },
      { heading: "Aturan 72", body: "Perkiraan cepat: bagi 72 dengan persentase bunga tahunan untuk mengetahui kira-kira berapa tahun uangmu menjadi dua kali lipat. Pada bunga 8%, sekitar $72 \\div 8 = 9$ tahun. Pada 12%, sekitar 6 tahun.\n\nMatematika yang sama juga bekerja berlawanan pada utang, itulah sebabnya pinjaman berbunga tinggi membengkak sangat cepat." },
    ],
    connects: [{ label: "Pelajaran: Persentase", href: "/lesson/percentages/" }, { label: "Pelajaran: Perkalian", href: "/lesson/multiplication/" }],
  },
];
