# Love Math Again

Aplikasi belajar matematika interaktif dari berhitung dasar hingga Kalkulus II, satu pelajaran singkat setiap hari. Menggabungkan ritme kebiasaan ala Duolingo, eksplorasi visual ala Brilliant, dan struktur kurikulum ala Khan Academy.

## Fitur Utama

- **Lesson player interaktif (`LessonPlayer`).** Satu kartu per layar mengikuti alur: *Temukan → Pahami → Visualisasikan → Contoh soal → Latihan → Terapkan → Berikutnya*.
  - Dilengkapi tombol **Mundur** dan **Lanjut** di bilah bawah agar kamu bebas kembali membaca materi sebelumnya tanpa menghitung ulang soal atau menambah XP ganda.
  - Soal yang dijawab salah muncul kembali di akhir pelajaran sebagai pengulangan otomatis, lengkap dengan petunjuk dan penjelasan spesifik atas kesalahan umum.
- **Navigasi bebas.** Seluruh tahap dan pelajaran yang tersedia dapat dijelajahi dan dipilih sesuai urutan yang kamu inginkan tanpa penguncian progres.
- **Widget & 9 Lab Interaktif Kalkulus (SVG murni).**
  - *Widget dasar:* garis bilangan yang bisa digeser, balok nilai tempat, array perkalian, bilah pecahan, timbangan persamaan, saringan bilangan prima, bidang koordinat interaktif, dan diagram geometri.
  - *Kalkulus I (`CalcILabs.tsx`):* Penjelajah Fungsi & Limit (lubang, loncatan, asimtot, apit, `x → ∞`, `ε–δ`), Penjelajah Turunan (sekan → singgung, `f'`, `f''`, aproksimasi linear), Laboratorium Gerak (posisi, kecepatan, percepatan), dan Laboratorium Optimasi & Metode Newton.
  - *Kalkulus II (`CalcIILabs.tsx`):* Penjelajah Integral & Akumulasi (jumlah Riemann & FTC), Penjelajah Teknik Integrasi (substitusi, parsial, substitusi trig, pecahan parsial, tak wajar), Benda Putar 3D (cakram, cincin, kulit tabung), Laboratorium Persamaan Diferensial (medan arah & metode Euler), dan Laboratorium Barisan & Deret (barisan, jumlah parsial, deret Taylor/Maclaurin).
- **Latihan tak terbatas & terverifikasi.** 294 generator soal (termasuk 18 skill Kalkulus di `lib/course/calc-skills.ts`) menghasilkan soal acak beserta jawaban hasil komputasi sehingga selalu segar dan akurat.
- **Penguasaan konsep & ulasan terjadwal.** Setiap konsep memiliki skor penguasaan (`localStorage`) dan antrean pengulangan berjarak di `/review/`. Konsep tanpa skill bertanda langsung (seperti `counting`) otomatis memakai skill dari pelajaran terkait melalui `skillsForConcept`.
- **Kebiasaan belajar santai.** Target XP harian, rentetan hari (*streak*), ringkasan progres, cerita visual di `/discover`, glosarium di `/glossary`, catatan tertulis di `/notes`, dan rencana belajar 730 hari di `/plan`.
- **Rendering & validasi KaTeX ketat.** `components/Rich.tsx` mendukung rumus matematika di dalam teks tebal/miring (`**$...$**`, `*$...$*`), menormalkan karakter spasi sempit Unicode sebelum dirender KaTeX, serta merender rumus pada judul kartu dan judul lab.

## Status Kurikulum (`content/curriculum.json`)

Urutan kurikulum di `/learn` mencakup **10 fase, 57 unit (52 unit aktif), dan 399 pelajaran inti**. Saat ini sudah tersedia **368 pelajaran interaktif** (termasuk pelajaran bonus/pengayaan):

| Fase | Pelajaran Interaktif | Status Bahasa |
|---|---|---|
| 1. Number foundations | ✅ 43 interaktif (42 inti + 1 bonus) | Inggris (bawaan hulu) |
| 2. Fractions, decimals & integers | ✅ 57 interaktif (56 inti + 1 bonus) | Inggris (bawaan hulu) |
| 3. Algebra I | ✅ 57 interaktif (57 inti) | Inggris (bawaan hulu) |
| 4. Geometry | ✅ 41 interaktif (39 inti + 2 bonus) | Inggris (bawaan hulu) |
| 5. Algebra II & functions | ✅ 33 interaktif (33 inti) | Inggris (bawaan hulu) |
| 6. Trigonometry | ✅ 26 interaktif (26 inti) | Inggris (bawaan hulu) |
| 7. Vectors, matrices & precalculus | ✅ 31 interaktif (31 inti) | Inggris (bawaan hulu) |
| 8. Kalkulus I: limit & turunan | ✅ 38 interaktif (35 inti + 3 pengayaan) | **Bahasa Indonesia** |
| 9. Kalkulus II: integral & deret | ✅ 42 interaktif (38 inti + 4 pengayaan) | **Bahasa Indonesia** |
| 10. University maths for physics | 0 dari 42 inti | Belum dibangun |

Seluruh pelajaran trigonometri pada Kalkulus I & II menggunakan satuan **radian**. Pelajaran pengayaan Kalkulus mencakup definisi `ε–δ`, IVT/MVT/Rolle, ketaksamaan turunan, jumlah Darboux, rumus reduksi, konvergensi mutlak vs bersyarat, dan batas galat sisa Taylor.

> **Catatan bahasa:** Antarmuka aplikasi, navigasi, `LessonPlayer`, 9 lab Kalkulus, 18 generator soal Kalkulus, serta seluruh Fase 8–9 sudah berbahasa Indonesia. Konten hulu bawaan Fase 1–7, `content/curriculum.json`, dan catatan tertulis di `content/lessons/` masih berbahasa Inggris.

### Catatan Tertulis (`/notes`)

| Fase | Status |
|---|---|
| 1. Number foundations | ✅ 42 berkas Markdown di `content/lessons/01-number-foundations/` |
| 2. Fractions, decimals & integers | ✅ 56 berkas Markdown di `content/lessons/02-fractions-decimals-integers/` |
| 3–10. Algebra → university physics maths | Belum ditulis lengkap (menggunakan kerangka/panduan kurikulum) |

## Menjalankan Proyek

```bash
npm install
npm run dev          # server pengembangan di http://localhost:3000
npm run check        # cek 426 jawaban aritmetika + semua soal & KaTeX ketat
npm run check:course # jalankan validator kursus & generator saja
npm run build        # ekspor rencana belajar + static build ke folder out/
npm start            # sajikan hasil build statis dari folder out/
```

**Tech stack:** Next.js (App Router, `output: "export"`), React, TypeScript, Tailwind CSS v4, KaTeX.

## Struktur Proyek

```text
app/(app)/          dashboard, jalur belajar, eksplorasi, discover, glosarium, profil, catatan, rencana
app/lesson/[id]/    player pelajaran layar penuh
app/review/         sesi ulasan terjadwal
app/practice/       latihan fokus per konsep (89 konsep, semua terpetakan di generateStaticParams)
components/         LessonPlayer, Rich, Dashboard, widgets, AppNav
components/calculus/ CalcLab, CalcILabs, CalcIILabs
content/course/     modul & pelajaran interaktif (01–18, p1–p9, pengayaan), placement.ts, map.ts
content/lessons/    catatan tertulis panjang (Markdown)
lib/course/         tipe data, status progres, skills.ts (276 non-calc), calc-skills.ts (18 calc)
lib/progress.ts     XP, streak, penguasaan konsep, jadwal ulasan (localStorage)
lib/sync.ts         sinkronisasi Supabase opsional
scripts/            check-answers.mjs, check-course.ts, export-plan.mjs
```

## Format Konten & Validasi

Pelajaran disimpan sebagai data terpisah dari komponen renderer di `content/course/*.ts`:

- **Jenis soal:** `mcq`, `numeric`, `fill`, `order`, `match`, `place` (garis bilangan), `build` (balok), `shade` (bilah pecahan).
- **Pemetaan skill latihan (`skillsForConcept`):** Mencari skill yang bertanda langsung `s.concept === concept`. Jika tidak ada (seperti `counting`), otomatis mengambil skill dari pelajaran yang mengajarkan konsep tersebut agar rute `/practice/[concept]/` selalu valid saat *static export*.
- **`npm run check`:** Memverifikasi **426 jawaban aritmetika**, **174 soal tertulis**, serta **352.800 soal hasil generator** (termasuk validasi KaTeX ketat, keseimbangan `$`, deteksi `${}` literal, dan kecocokan opsi jawaban).

## Sinkronisasi Akun & Deploy (Opsional)

Secara bawaan, progres disimpan lokal di browser (`localStorage`). Jika ingin sinkronisasi lintas perangkat:

1. Buat proyek Supabase dan jalankan `supabase/schema.sql`.
2. Atur variabel lingkungan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` saat build.
3. Tambahkan URL situs ke daftar redirect URL yang diizinkan di Supabase.

Proyek dikonfigurasi untuk *static export* (`out/`) dan siap dideploy ke GitHub Pages (melalui `.github/workflows/deploy.yml`) maupun Vercel (biarkan `NEXT_PUBLIC_BASE_PATH` kosong jika tidak memakai subpath).

## Rencana Pengembangan Berikutnya

- Menerjemahkan Fase 1–7 dan `content/curriculum.json` ke Bahasa Indonesia agar 100% seragam.
- Membangun Fase 10 (*University maths for physics*, 42 pelajaran inti) serta catatan tertulis lengkap untuk Fase 3–10.
- Memecah `lib/course/skills.ts` per domain agar lebih mudah dirawat dan menambahkan pemeriksaan otomatis duplikasi ID pelajaran di `scripts/check-course.ts`.

## Lisensi

Apache 2.0. Lihat [LICENSE](LICENSE).
