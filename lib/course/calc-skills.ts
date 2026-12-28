// Generator latihan acak yang eksak secara matematis untuk Kalkulus I & II.
// Setiap jawaban dihitung secara aljabar dan setiap pengecoh pilihan ganda
// menargetkan miskonsepsi kalkulus nyata. Semua trigonometri memakai radian.
import type { Question, McqOption } from "./types";

const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a: number, b: number) => { let v = rnd(a, b); while (v === 0) v = rnd(a, b); return v; };
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const shuffle = <T,>(xs: T[]) => xs.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
const r4 = (x: number) => Math.round(x * 10000) / 10000;
const term = (c: number, v: string, first = false) => {
  if (c === 0) return "";
  const mag = Math.abs(c) === 1 && v ? v : `${Math.abs(c)}${v}`;
  return first ? (c < 0 ? "-" : "") + mag : (c < 0 ? ` - ${mag}` : ` + ${mag}`);
};

function makeMcq(correct: string, wrongs: { text: string; why: string }[]): McqOption[] {
  const seen = new Set([correct]);
  const out: McqOption[] = [{ text: correct, correct: true }];
  for (const w of wrongs) {
    if (!seen.has(w.text) && out.length < 4) {
      seen.add(w.text);
      out.push({ text: w.text, why: w.why });
    }
  }
  return shuffle(out);
}

export interface CalcSkill { id: string; name: string; concept: string; gen: (level: 1 | 2 | 3) => Question }

export function registerCalcSkills(def: (s: CalcSkill) => void) {
  /* ==================== KALKULUS I: LIMIT ==================== */

  def({
    id: "calc-limit-poly", name: "Evaluasi limit aljabar", concept: "limits",
    gen: (lv) => {
      if (lv === 1) {
        const a = rnd(1, 5), b = nz(-6, 6), c = rnd(-5, 5), x0 = nz(-3, 4);
        const ans = a * x0 * x0 + b * x0 + c;
        return {
          kind: "numeric", concept: "limits", difficulty: lv, answer: ans,
          prompt: `Hitung $\\lim_{x \\to ${x0}} (${term(a, "x^2", true)}${term(b, "x")}${term(c, "")})$`,
          mistakes: [
            { value: a * x0 + b * x0 + c, why: "Jangan lupa mengkuadratkan $x$ pada suku pertama." },
            { value: 2 * a * x0 + b, why: "Itu adalah turunan di $x_0$, bukan limit dari $f(x)$." },
          ],
          explain: `Polinomial kontinu di mana-mana, jadi substitusikan $x = ${x0}$: $${a}(${x0})^2 + (${b})(${x0}) + (${c}) = ${ans}$.`,
        };
      }
      const a = nz(-5, 5), k = lv === 2 ? a : nz(-5, 6);
      const ans = a + k;
      const bCoef = k - a, cCoef = -a * k;
      const numStr = `x^2${term(bCoef, "x")}${term(cCoef, "")}`;
      const denStr = a > 0 ? `x - ${a}` : `x + ${-a}`;
      return {
        kind: "numeric", concept: "limits", difficulty: lv, answer: ans,
        prompt: `Hitung $\\lim_{x \\to ${a}} \\dfrac{${numStr}}{${denStr}}$`,
        hint: "Substitusi langsung menghasilkan $0/0$. Faktorkan pembilang dan coret faktor yang sama sebelum menyubstitusi.",
        mistakes: [
          { value: 0, why: "Bentuk $0/0$ adalah bentuk tak tentu — nilainya tidak otomatis $0$." },
          { value: a - k, why: "Periksa kembali tanda setelah memfaktorkan pembilang." },
        ],
        explain: `Faktorkan: $\\dfrac{(x ${a > 0 ? `- ${a}` : `+ ${-a}`})(x ${k >= 0 ? `+ ${k}` : `- ${-k}`})}{${denStr}} = x ${k >= 0 ? `+ ${k}` : `- ${-k}`}$ untuk $x \\ne ${a}$. Saat $x \\to ${a}$, hasilnya $${a} + (${k}) = ${ans}$.`,
      };
    },
  });

  def({
    id: "calc-limit-inf", name: "Limit di tak hingga", concept: "limits",
    gen: (lv) => {
      const p = nz(1, 9), q = pick([1, 2, 4, 5]);
      const a = lv === 3 ? 2 : 1;
      const numP = a * p, b = rnd(-7, 7), c = rnd(-5, 5);
      if (lv === 1) {
        const ans = numP / q;
        return {
          kind: "numeric", concept: "limits", difficulty: lv, answer: r4(ans),
          prompt: `Hitung $\\lim_{x \\to \\infty} \\dfrac{${q * p}x + ${b}}{${q}x + ${c}}$`,
          mistakes: [
            { value: r4(q * p), why: "Bagi koefisien utama pembilang dengan koefisien utama penyebut." },
            { value: 0, why: "Derajat pembilang dan penyebut sama, sehingga limitnya adalah rasio koefisien utamanya." },
          ],
          explain: `Bagi pembilang dan penyebut dengan $x$: $\\dfrac{${q * p} + ${b}/x}{${q} + ${c}/x} \\to \\dfrac{${q * p}}{${q}} = ${p}$.`,
        };
      }
      const mode = pick(["same", "bottom"]);
      if (mode === "bottom") {
        return {
          kind: "numeric", concept: "limits", difficulty: lv, answer: 0,
          prompt: `Hitung $\\lim_{x \\to \\infty} \\dfrac{${p}x + ${b}}{${q}x^2 + ${c}}$`,
          mistakes: [{ value: r4(p / q), why: "Ketika derajat penyebut lebih tinggi, nilainya mengecil menuju $0$." }],
          explain: `Penyebut tumbuh seperti $x^2$, jauh lebih cepat daripada $x$. Membagi dengan $x^2$ memberi $\\dfrac{${p}/x + ${b}/x^2}{${q} + ${c}/x^2} \\to 0$.`,
        };
      }
      const ans = p;
      return {
        kind: "numeric", concept: "limits", difficulty: lv, answer: ans,
        prompt: `Hitung $\\lim_{x \\to \\infty} \\dfrac{${p * q}x^2 ${term(b, "x")} + 1}{${q}x^2 + 3}$`,
        mistakes: [
          { value: 0, why: "Kedua derajat sama ($2$), jadi limitnya adalah rasio koefisien utamanya." },
          { value: 1, why: `Bandingkan koefisien $x^2$: di atas $${p * q}$, di bawah $${q}$.` },
        ],
        explain: `Membagi pembilang dan penyebut dengan $x^2$ menyisakan $\\dfrac{${p * q}}{${q}} = ${ans}$.`,
      };
    },
  });

  def({
    id: "calc-limit-trig", name: "Limit trigonometri", concept: "limits",
    gen: (lv) => {
      const a = rnd(2, 9), b = lv === 1 ? 1 : rnd(2, 6);
      const ans = r4(a / b);
      if (lv === 3 && Math.random() < 0.4) {
        const k = pick([2, 4, 6]);
        return {
          kind: "numeric", concept: "limits", difficulty: lv, answer: r4((k * k) / 2),
          prompt: `Hitung $\\lim_{x \\to 0} \\dfrac{1 - \\cos(${k}x)}{x^2}$ (dalam radian)`,
          hint: "Ingat $\\lim_{\\theta \\to 0} \\dfrac{1 - \\cos\\theta}{\\theta^2} = \\dfrac{1}{2}$.",
          mistakes: [
            { value: 0, why: "Pembilang dan penyebut sama-sama menuju $0$ berorde $x^2$; limitnya tidak nol." },
            { value: k, why: `Karena $\\theta = ${k}x$, kuadratkan koefisiennya: $\\dfrac{1}{2}(${k})^2$.` },
          ],
          explain: `Misalkan $\\theta = ${k}x$, maka $x^2 = \\theta^2/${k * k}$. Sehingga $\\lim_{\\theta \\to 0} ${k * k} \\cdot \\dfrac{1 - \\cos\\theta}{\\theta^2} = \\dfrac{${k * k}}{2} = ${r4((k * k) / 2)}$.`,
        };
      }
      return {
        kind: "numeric", concept: "limits", difficulty: lv, answer: ans,
        tolerance: 0.005,
        prompt: `Hitung $\\lim_{x \\to 0} \\dfrac{\\sin(${a}x)}{${b === 1 ? "" : b}x}$ (radian${a % b ? ", 2 desimal" : ""})`,
        mistakes: [
          { value: 1, why: `Itu berlaku untuk $\\dfrac{\\sin x}{x}$. Sesuaikan dengan koefisien atas $${a}$${b > 1 ? ` dan bawah $${b}$` : ""}.` },
          { value: 0, why: `$\\sin(${a}x) \\approx ${a}x$ untuk $x$ kecil, jadi rasionya mendekati $${a}${b > 1 ? `/${b}` : ""}$.` },
        ],
        explain: `Tulis ulang sebagai $\\dfrac{${a}}{${b}} \\cdot \\dfrac{\\sin(${a}x)}{${a}x} \\to \\dfrac{${a}}{${b}} \\cdot 1 = ${r4(ans)}$.`,
      };
    },
  });

  def({
    id: "calc-continuity", name: "Kekontinuan dan limit sepihak", concept: "limits",
    gen: (lv) => {
      const a = rnd(1, 4), m = rnd(2, 5), c = rnd(-4, 6);
      const k = m * a + c - a * a;
      return {
        kind: "numeric", concept: "limits", difficulty: lv, answer: k,
        prompt: `Tentukan $k$ agar $f(x) = \\begin{cases} ${m}x ${term(c, "")}, & x < ${a} \\\\ x^2 + k, & x \\ge ${a} \\end{cases}$ kontinu di $x = ${a}$.`,
        hint: `Samakan limit kiri dengan limit kanan di $x = ${a}$.`,
        mistakes: [
          { value: m * a + c, why: `Jangan lupa kurangkan $${a}^2 = ${a * a}$ saat menyelesaikan $a^2 + k = L$.` },
          { value: m * a + c + a * a, why: "Kurangkan $a^2$ dari kedua ruas, jangan dijumlahkan." },
        ],
        explain: `Limit kiri: $${m}(${a}) + (${c}) = ${m * a + c}$. Limit kanan: $${a}^2 + k = ${a * a} + k$. Menyamakan keduanya menghasilkan $k = ${m * a + c} - ${a * a} = ${k}$.`,
      };
    },
  });

  /* ==================== KALKULUS I: TURUNAN ==================== */

  def({
    id: "calc-avg-roc", name: "Laju perubahan rata-rata", concept: "derivatives",
    gen: (lv) => {
      const a = rnd(1, 4), b = rnd(-3, 4), x1 = rnd(0, 3), h = lv === 1 ? 1 : rnd(2, 4), x2 = x1 + h;
      const f = (x: number) => a * x * x + b * x;
      const ans = (f(x2) - f(x1)) / h;
      return {
        kind: "numeric", concept: "derivatives", difficulty: lv, answer: ans,
        prompt: `Tentukan laju perubahan rata-rata dari $f(x) = ${term(a, "x^2", true)}${term(b, "x")}$ pada $[${x1}, ${x2}]$.`,
        mistakes: [
          { value: f(x2) - f(x1), why: `Jangan lupa membagi selisih nilai $f(x)$ dengan lebar selang $${x2} - ${x1} = ${h}$.` },
          { value: 2 * a * x1 + b, why: `Itu adalah kemiringan sesaat di $x = ${x1}$, bukan rata-rata pada selang.` },
        ],
        explain: `$\\dfrac{f(${x2}) - f(${x1})}{${x2} - ${x1}} = \\dfrac{${f(x2)} - (${f(x1)})}{${h}} = ${ans}$.`,
      };
    },
  });

  def({
    id: "calc-power-rule", name: "Aturan pangkat & jumlah", concept: "derivatives",
    gen: (lv) => {
      const a = nz(-5, 6), n = lv === 1 ? rnd(2, 4) : rnd(3, 5), b = nz(-7, 7), c = rnd(-9, 9);
      const x0 = lv === 1 ? rnd(1, 3) : nz(-2, 3);
      const ans = a * n * x0 ** (n - 1) + b;
      return {
        kind: "numeric", concept: "derivatives", difficulty: lv, answer: ans,
        prompt: `Jika $f(x) = ${term(a, `x^${n}`, true)}${term(b, "x")}${term(c, "")}$, hitung $f'(${x0})$.`,
        mistakes: [
          { value: a * x0 ** (n - 1) + b, why: "Turunkan pangkatnya ke depan sebagai pengali: $\\dfrac{d}{dx}(x^n) = nx^{n-1}$." },
          { value: ans + c, why: `Turunan dari konstanta $${c}$ adalah $0$.` },
        ],
        explain: `$f'(x) = ${term(a * n, `x^{${n - 1}}`, true)}${term(b, "")}$. Di $x = ${x0}$: $${a * n}(${x0})^{${n - 1}} + (${b}) = ${ans}$.`,
      };
    },
  });

  def({
    id: "calc-trig-exp-deriv", name: "Turunan sin, cos, eˣ, ln x", concept: "derivatives",
    gen: (lv) => {
      const form = pick(lv === 1 ? ["sin", "cos", "exp"] : ["sin", "cos", "exp", "ln"]);
      const k = rnd(2, 6);
      if (form === "sin") {
        return {
          kind: "mcq", concept: "derivatives", difficulty: lv,
          prompt: `Turunkan $f(x) = \\sin(${k}x)$ terhadap $x$ (radian).`,
          options: makeMcq(`$${k}\\cos(${k}x)$`, [
            { text: `$\\cos(${k}x)$`, why: `Gunakan aturan rantai: kalikan dengan turunan fungsi dalam $${k}x$.` },
            { text: `$-${k}\\cos(${k}x)$`, why: "Turunan $\\sin$ adalah $+\\cos$, bukan $-\\cos$." },
            { text: `$${k}\\sin(${k}x)$`, why: "Menurunkan $\\sin$ mengubahnya menjadi $\\cos$." },
          ]),
          explain: `$\\dfrac{d}{dx}\\sin(${k}x) = \\cos(${k}x) \\cdot ${k} = ${k}\\cos(${k}x)$.`,
        };
      }
      if (form === "cos") {
        return {
          kind: "mcq", concept: "derivatives", difficulty: lv,
          prompt: `Turunkan $f(x) = \\cos(${k}x)$ terhadap $x$ (radian).`,
          options: makeMcq(`$-${k}\\sin(${k}x)$`, [
            { text: `$${k}\\sin(${k}x)$`, why: "Turunan $\\cos$ memiliki tanda **negatif**." },
            { text: `$-\\sin(${k}x)$`, why: `Jangan lupa faktor aturan rantai $${k}$.` },
            { text: `$${k}\\cos(${k}x)$`, why: "Menurunkan $\\cos$ menghasilkan $-\\sin$." },
          ]),
          explain: `$\\dfrac{d}{dx}\\cos(${k}x) = -\\sin(${k}x) \\cdot ${k} = -${k}\\sin(${k}x)$.`,
        };
      }
      if (form === "exp") {
        return {
          kind: "numeric", concept: "derivatives", difficulty: lv, answer: k * k,
          prompt: `Jika $f(x) = ${k}e^{${k}x}$, hitung $f'(0)$.`,
          mistakes: [
            { value: k, why: `Kalikan dengan turunan pangkat $${k}$: $${k} \\cdot ${k}e^{${k}x}$.` },
            { value: 0, why: "$e^0 = 1$, bukan $0$." },
          ],
          explain: `$f'(x) = ${k * k}e^{${k}x}$, maka $f'(0) = ${k * k} \\cdot 1 = ${k * k}$.`,
        };
      }
      return {
        kind: "numeric", concept: "derivatives", difficulty: lv, answer: k,
        prompt: `Jika $f(x) = ${k}\\ln(x)$, hitung $f'(1)$.`,
        mistakes: [
          { value: 0, why: `$\\ln(1) = 0$, tetapi turunannya $1/x$, sehingga $f'(1) = ${k}/1 = ${k}$.` },
          { value: 1, why: `Pertahankan faktor konstanta $${k}$.` },
        ],
        explain: `$f'(x) = \\dfrac{${k}}{x}$, sehingga $f'(1) = ${k}$.`,
      };
    },
  });

  def({
    id: "calc-second-deriv", name: "Turunan kedua & percepatan", concept: "derivatives",
    gen: (lv) => {
      const a = nz(-3, 4), b = nz(-5, 5), c = rnd(-6, 6), t = rnd(0, 4);
      const ans = 6 * a * t + 2 * b;
      return {
        kind: "numeric", concept: "derivatives", difficulty: lv, answer: ans,
        prompt: `Posisi partikel adalah $s(t) = ${term(a, "t^3", true)}${term(b, "t^2")}${term(c, "t")}$. Tentukan percepatan $a(${t}) = s''(${t})$.`,
        mistakes: [
          { value: 3 * a * t * t + 2 * b * t + c, why: "Itu adalah kecepatan $s'(t)$. Turunkan sekali lagi untuk percepatan." },
          { value: 3 * a * t + 2 * b, why: "Menurunkan $3at^2$ menurunkan faktor $2$ ke depan, menjadi $6at$." },
        ],
        explain: `$v(t) = ${term(3 * a, "t^2", true)}${term(2 * b, "t")}${term(c, "")}$, lalu $a(t) = ${term(6 * a, "t", true)}${term(2 * b, "")}$. Di $t = ${t}$: $${ans}$.`,
      };
    },
  });

  def({
    id: "calc-diff-rules", name: "Aturan perkalian, pembagian & rantai", concept: "diff-rules",
    gen: (lv) => {
      const kind = pick(lv === 1 ? ["product", "chain"] : ["product", "quotient", "chain"]);
      if (kind === "product") {
        const a = rnd(1, 5), b = rnd(1, 6), c = rnd(1, 5);
        const ans = a * c + (a + b) * (2 * c);
        return {
          kind: "numeric", concept: "diff-rules", difficulty: lv, answer: ans,
          prompt: `Misalkan $f(x) = (${a}x + ${b})(${c}x^2)$. Gunakan aturan perkalian untuk menghitung $f'(1)$.`,
          mistakes: [{ value: a * 2 * c, why: "Turunan hasil kali **bukan** $u'v'$. Gunakan $u'v + uv'$." }],
          explain: `$u'=${a},\\; v'=${2 * c}x$. Di $x=1$: $u(1)=${a + b},\\; v(1)=${c},\\; v'(1)=${2 * c}$. Jadi $f'(1) = (${a})(${c}) + (${a + b})(${2 * c}) = ${ans}$.`,
        };
      }
      if (kind === "chain") {
        const a = rnd(2, 5), n = lv === 1 ? 2 : 3;
        const c = 1 - a;
        const ans = n * a;
        return {
          kind: "numeric", concept: "diff-rules", difficulty: lv, answer: ans,
          prompt: `Misalkan $f(x) = (${a}x ${c < 0 ? `- ${-c}` : `+ ${c}`})^{${n}}$. Hitung $f'(1)$.`,
          mistakes: [{ value: n, why: `Kalikan dengan turunan bagian dalam ($${a}$) sesuai aturan rantai.` }],
          explain: `$f'(x) = ${n}(${a}x ${c < 0 ? `- ${-c}` : `+ ${c}`})^{${n - 1}} \\cdot ${a}$. Di $x = 1$, bagian dalam bernilai $1$, sehingga $f'(1) = ${n} \\cdot 1^{${n - 1}} \\cdot ${a} = ${ans}$.`,
        };
      }
      const k = rnd(1, 6), a = 4 * k;
      return {
        kind: "numeric", concept: "diff-rules", difficulty: lv, answer: k,
        prompt: `Misalkan $f(x) = \\dfrac{${a}x}{x + 1}$. Hitung $f'(1)$.`,
        mistakes: [
          { value: -k, why: "Pembilang aturan pembagian adalah $u'v - uv'$, bukan $uv' - u'v$." },
          { value: 2 * k, why: "Kuadratkan penyebut: $(1+1)^2 = 4$, bukan $2$." },
        ],
        explain: `$f'(x) = \\dfrac{${a}(x+1) - ${a}x(1)}{(x+1)^2} = \\dfrac{${a}}{(x+1)^2}$. Di $x = 1$: $\\dfrac{${a}}{4} = ${k}$.`,
      };
    },
  });

  def({
    id: "calc-implicit-trig", name: "Implisit, invers trig & diferensiasi log", concept: "diff-rules",
    gen: (lv) => {
      const form = pick(["circle", "arctan", "tan"]);
      if (form === "circle") {
        const [x, y] = pick([[3, 4], [4, 2], [2, 1], [6, 3], [6, 2], [-3, 3]]);
        const ans = r4(-x / y);
        return {
          kind: "numeric", concept: "diff-rules", difficulty: lv, answer: ans,
          prompt: `Pada lingkaran $x^2 + y^2 = ${x * x + y * y}$, hitung $\\dfrac{dy}{dx}$ di $(${x}, ${y})$.`,
          mistakes: [
            { value: r4(x / y), why: "Memindahkan $2x$ ke ruas kanan memberi $-2x$, jadi $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$." },
            { value: r4(-y / x), why: "Bagi dengan $2y$, menghasilkan $-\\dfrac{x}{y}$." },
          ],
          explain: `Turunkan secara implisit: $2x + 2y\\dfrac{dy}{dx} = 0 \\implies \\dfrac{dy}{dx} = -\\dfrac{x}{y} = -\\dfrac{${x}}{${y}} = ${ans}$.`,
        };
      }
      if (form === "arctan") {
        const a = pick([1, 2, 4, 5]);
        return {
          kind: "mcq", concept: "diff-rules", difficulty: lv,
          prompt: `Apa hasil dari $\\dfrac{d}{dx}\\arctan(${a === 1 ? "x" : `${a}x`})$?`,
          options: makeMcq(`$\\dfrac{${a}}{1 + ${a === 1 ? "" : a * a}x^2}$`, [
            { text: `$\\dfrac{1}{1 + ${a === 1 ? "" : a * a}x^2}$`, why: `Aturan rantai menambahkan faktor $${a}$ di pembilang.` },
            { text: `$\\dfrac{${a}}{\\sqrt{1 - ${a === 1 ? "" : a * a}x^2}}$`, why: "Itu adalah turunan $\\arcsin$, bukan $\\arctan$." },
            { text: `$-\\dfrac{${a}}{1 + ${a === 1 ? "" : a * a}x^2}$`, why: "$\\arctan$ selalu naik, jadi turunannya positif." },
          ]),
          explain: `Dengan aturan rantai, $\\dfrac{d}{dx}\\arctan(${a === 1 ? "x" : `${a}x`}) = \\dfrac{${a}}{1 + (${a === 1 ? "x" : `${a}x`})^2} = \\dfrac{${a}}{1 + ${a === 1 ? "" : a * a}x^2}$.`,
        };
      }
      const k = rnd(2, 5);
      return {
        kind: "mcq", concept: "diff-rules", difficulty: lv,
        prompt: `Apa hasil dari $\\dfrac{d}{dx}\\tan(${k}x)$?`,
        options: makeMcq(`$${k}\\sec^2(${k}x)$`, [
          { text: `$\\sec^2(${k}x)$`, why: `Gunakan aturan rantai: kalikan dengan $${k}$.` },
          { text: `$${k}\\sec(${k}x)\\tan(${k}x)$`, why: `Itu adalah turunan $\\sec(${k}x)$.` },
          { text: `$-${k}\\sec^2(${k}x)$`, why: "$\\tan$ selalu memiliki kemiringan positif di seluruh daerah asalnya." },
        ]),
        explain: `$\\dfrac{d}{dx}\\tan(${k}x) = ${k}\\sec^2(${k}x)$.`,
      };
    },
  });

  def({
    id: "calc-applications", name: "Garis singgung, ekstrem & optimasi", concept: "diff-apps",
    gen: (lv) => {
      const form = pick(["tangent", "stationary", "opt"]);
      if (form === "tangent") {
        const a = rnd(1, 3), x0 = rnd(1, 4);
        const slope = 2 * a * x0;
        const y0 = a * x0 * x0;
        return {
          kind: "numeric", concept: "diff-apps", difficulty: lv, answer: y0 - slope * x0,
          prompt: `Tentukan titik potong sumbu-$y$ dari garis singgung kurva $y = ${a === 1 ? "" : a}x^2$ di $x = ${x0}$.`,
          mistakes: [{ value: slope, why: "Itu adalah gradien $m$. Gunakan $c = y_0 - m x_0$ untuk titik potong sumbu-$y$." }],
          explain: `Di $x=${x0}$, $y=${y0}$ dan $m=y'(${x0})=${slope}$. Garis singgung: $y = ${slope}(x - ${x0}) + ${y0}$, sehingga titik potong sumbu-$y$ adalah $${y0 - slope * x0}$.`,
        };
      }
      if (form === "stationary") {
        const r = rnd(1, 5);
        const c = rnd(-5, 8);
        return {
          kind: "numeric", concept: "diff-apps", difficulty: lv, answer: r,
          prompt: `Tentukan koordinat $x$ titik stasioner dari $f(x) = x^2 - ${2 * r}x ${term(c, "")}$.`,
          mistakes: [{ value: -r, why: `Selesaikan $2x - ${2 * r} = 0 \\implies x = +${r}$.` }],
          explain: `Atur $f'(x) = 2x - ${2 * r} = 0$, diperoleh $x = ${r}$. Karena $f''(x) = 2 > 0$, ini adalah minimum lokal (sekaligus global).`,
        };
      }
      const s = rnd(4, 15);
      return {
        kind: "numeric", concept: "diff-apps", difficulty: lv, answer: s * s,
        prompt: `Sebuah persegi panjang memiliki keliling $${4 * s}\\text{ m}$. Berapa **luas maksimum** yang mungkin (dalam $\\text{m}^2$)?`,
        mistakes: [{ value: s, why: `Itu adalah panjang sisi optimal. Luasnya adalah $s^2 = ${s * s}$.` }],
        explain: `Misalkan sisinya $x$ dan $${2 * s} - x$. Luas $A(x) = ${2 * s}x - x^2$. Dari $A'(x) = ${2 * s} - 2x = 0$ diperoleh $x = ${s}$, maka $A_{\\max} = ${s}^2 = ${s * s}$.`,
      };
    },
  });

  def({
    id: "calc-lhopital-newton", name: "L'Hôpital, aproksimasi linear & Newton", concept: "diff-apps",
    gen: (lv) => {
      const form = pick(["lhopital", "newton", "linear"]);
      if (form === "lhopital") {
        const a = rnd(2, 7);
        return {
          kind: "numeric", concept: "diff-apps", difficulty: lv, answer: a,
          prompt: `Gunakan aturan L'Hôpital untuk menghitung $\\lim_{x \\to 0} \\dfrac{e^{${a}x} - 1}{x}$.`,
          mistakes: [
            { value: 1, why: `Turunkan $e^{${a}x} - 1$ menjadi $${a}e^{${a}x}$.` },
            { value: 0, why: "Bentuk awalnya $0/0$, jadi terapkan aturan L'Hôpital." },
          ],
          explain: `Menurunkan pembilang dan penyebut menghasilkan $\\lim_{x \\to 0} \\dfrac{${a}e^{${a}x}}{1} = ${a}$.`,
        };
      }
      if (form === "newton") {
        const x0 = pick([2, 4]), c = x0 === 2 ? 2 : 12;
        const ans = r4(x0 - (x0 * x0 - c) / (2 * x0));
        return {
          kind: "numeric", concept: "diff-apps", difficulty: lv, answer: ans,
          prompt: `Satu langkah Newton untuk $f(x) = x^2 - ${c}$ dimulai dari $x_0 = ${x0}$ menghasilkan $x_1 = \\;?$`,
          mistakes: [{ value: r4(x0 + (x0 * x0 - c) / (2 * x0)), why: "Rumus Newton **mengurangi**: $x_1 = x_0 - f(x_0)/f'(x_0)$." }],
          explain: `$f(${x0}) = ${x0 * x0 - c}$ dan $f'(${x0}) = ${2 * x0}$. Jadi $x_1 = ${x0} - \\dfrac{${x0 * x0 - c}}{${2 * x0}} = ${ans}$.`,
        };
      }
      const a = pick([1, 2, 5]);
      const ans = r4(a + 1 / (2 * a));
      return {
        kind: "numeric", concept: "diff-apps", difficulty: lv, answer: ans,
        prompt: `Gunakan garis singgung $f(x) = \\sqrt{x}$ di $a = ${a * a}$ untuk menaksir $\\sqrt{${a * a + 1}}$.`,
        explain: `$f(${a * a}) = ${a}$ dan $f'(${a * a}) = \\dfrac{1}{2\\sqrt{${a * a}}} = \\dfrac{1}{${2 * a}}$. Jadi $L(${a * a + 1}) = ${a} + \\dfrac{1}{${2 * a}} = ${ans}$.`,
      };
    },
  });

  /* ==================== KALKULUS II: INTEGRASI ==================== */

  def({
    id: "calc-definite-int", name: "Integral tentu & FTC", concept: "integration",
    gen: (lv) => {
      const a = rnd(1, 4), b = lv === 1 ? rnd(1, 3) : rnd(2, 4);
      const k = 3 * a;
      const ans = a * b ** 3;
      return {
        kind: "numeric", concept: "integration", difficulty: lv, answer: ans,
        prompt: `Hitung $\\int_0^{${b}} ${k}x^2 \\, dx$.`,
        mistakes: [
          { value: k * b * b, why: "Integralkan terlebih dahulu ($\\int x^2\\,dx = x^3/3$), jangan langsung substitusi ke integran." },
          { value: k * b ** 3, why: `Bagi dengan pangkat baru $3$: $\\dfrac{${k}}{3}x^3 = ${a}x^3$.` },
        ],
        explain: `Antiturunan: $${a}x^3$. Dengan FTC: $\\left[${a}x^3\\right]_0^{${b}} = ${a}(${b}^3) - 0 = ${ans}$.`,
      };
    },
  });

  def({
    id: "calc-riemann", name: "Jumlah Riemann", concept: "integration",
    gen: (lv) => {
      const n = lv === 1 ? 2 : 4;
      const b = lv === 1 ? 2 : 4;
      const side = pick(["kiri", "kanan"] as const);
      const dx = b / n;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const x = side === "kiri" ? i * dx : (i + 1) * dx;
        sum += 2 * x * dx;
      }
      return {
        kind: "numeric", concept: "integration", difficulty: lv, answer: sum,
        prompt: `Hitung jumlah Riemann **ujung ${side}** untuk $f(x) = 2x$ pada $[0, ${b}]$ dengan $n = ${n}$ subselang sama lebar.`,
        mistakes: [{ value: b * b, why: `Itu nilai integral eksak $\\int_0^{${b}} 2x\\,dx = ${b * b}$. Jumlahkan $${n}$ persegi panjang memakai ujung **${side}**.` }],
        explain: `Di sini $\\Delta x = ${dx}$. Menjumlahkan $f(x_i^*)\\Delta x$ di ujung ${side} menghasilkan $${sum}$. (Integral eksak $= ${b * b}$.)`,
      };
    },
  });

  def({
    id: "calc-int-techniques", name: "Sub-u, parsial & integral tak wajar", concept: "int-techniques",
    gen: (lv) => {
      const form = pick(["usub", "ibp", "improper"]);
      if (form === "usub") {
        const k = rnd(1, 3);
        const ans = r4(k ** 4 / 2);
        return {
          kind: "numeric", concept: "int-techniques", difficulty: lv, answer: ans,
          prompt: `Gunakan substitusi $u = x^2$ untuk menghitung $\\int_0^{${k}} 2x(x^2) \\, dx$.`,
          explain: `Dengan $u = x^2$, $du = 2x\\,dx$, dan batas berubah dari $u = 0$ ke $u = ${k * k}$. Jadi $\\int_0^{${k * k}} u\\,du = \\left[\\dfrac{u^2}{2}\\right]_0^{${k * k}} = ${ans}$.`,
        };
      }
      if (form === "ibp") {
        return {
          kind: "mcq", concept: "int-techniques", difficulty: lv,
          prompt: `Dengan integral parsial $\\int u\\,dv = uv - \\int v\\,du$, berapakah $\\int x e^x\\,dx$?`,
          options: makeMcq(`$xe^x - e^x + C$`, [
            { text: `$xe^x + e^x + C$`, why: "Integral parsial **mengurangi** $\\int v\\,du$." },
            { text: `$\\dfrac{1}{2}x^2 e^x + C$`, why: "Dua faktor yang dikalikan tidak bisa diintegralkan secara terpisah." },
            { text: `$e^x - xe^x + C$`, why: "Periksa tandanya: $u = x,\\; v = e^x$ menghasilkan $xe^x - e^x + C$." },
          ]),
          explain: `Pilih $u = x,\\; dv = e^x\\,dx \\implies du = dx,\\; v = e^x$. Maka $\\int xe^x\\,dx = xe^x - \\int e^x\\,dx = xe^x - e^x + C$.`,
        };
      }
      const p = pick([2, 3]);
      const ans = r4(1 / (p - 1));
      return {
        kind: "numeric", concept: "int-techniques", difficulty: lv, answer: ans,
        prompt: `Hitung integral tak wajar $\\int_1^{\\infty} \\dfrac{1}{x^{${p}}}\\,dx$.`,
        mistakes: [{ value: 1 / p, why: `Pangkat naik $1$ menjadi $1 - p = ${1 - p}$, jadi bagilah dengan $p - 1 = ${p - 1}$.` }],
        explain: `$\\lim_{R\\to\\infty}\\left[-\\dfrac{1}{${p - 1}x^{${p - 1}}}\\right]_1^R = 0 - \\left(-\\dfrac{1}{${p - 1}}\\right) = ${ans}$.`,
      };
    },
  });

  def({
    id: "calc-int-apps", name: "Luas, volume & nilai rata-rata", concept: "int-apps",
    gen: (lv) => {
      const form = pick(["avg", "area", "work"]);
      if (form === "avg") {
        const b = pick([2, 3, 4]);
        return {
          kind: "numeric", concept: "int-apps", difficulty: lv, answer: b * b,
          prompt: `Tentukan **nilai rata-rata** dari $f(x) = 3x^2$ pada $[0, ${b}]$.`,
          mistakes: [{ value: b ** 3, why: `Bagi hasil integral dengan panjang selang $${b}$: $f_{\\text{rata}} = \\dfrac{1}{b-a}\\int_a^b f(x)\\,dx$.` }],
          explain: `$f_{\\text{rata}} = \\dfrac{1}{${b}}\\int_0^{${b}} 3x^2\\,dx = \\dfrac{${b ** 3}}{${b}} = ${b * b}$.`,
        };
      }
      if (form === "work") {
        const k = rnd(2, 6) * 2, d = rnd(1, 5);
        return {
          kind: "numeric", concept: "int-apps", difficulty: lv, answer: 0.5 * k * d * d, unit: "J",
          prompt: `Sebuah pegas memiliki gaya $F(x) = ${k}x\\text{ N}$. Hitung usaha untuk meregangkannya dari $x = 0$ sampai $x = ${d}\\text{ m}$.`,
          mistakes: [{ value: k * d * d, why: `Gaya meningkat secara linear, jadi integralkan: $W = \\int_0^{${d}} ${k}x\\,dx = \\dfrac{1}{2}(${k})(${d}^2)$.` }],
          explain: `$W = \\int_0^{${d}} ${k}x\\,dx = \\left[${k / 2}x^2\\right]_0^{${d}} = ${0.5 * k * d * d}\\text{ J}$.`,
        };
      }
      const c = rnd(1, 4);
      const m = 3 * c;
      const ans = 4 * c;
      return {
        kind: "numeric", concept: "int-apps", difficulty: lv, answer: ans,
        prompt: `Hitung luas daerah yang dibatasi oleh $y = ${2 * m}x$ dan $y = ${m}x^2$.`,
        explain: `Keduanya berpotongan di $x = 0$ dan $x = 2$. Luas $= \\int_0^2 (${2 * m}x - ${m}x^2)\\,dx = \\left[${m}x^2 - ${c}x^3\\right]_0^2 = ${4 * m} - ${8 * c} = ${ans}$.`,
      };
    },
  });

  /* ==================== KALKULUS II: PDB & DERET ==================== */

  def({
    id: "calc-odes", name: "Persamaan diferensial & metode Euler", concept: "odes",
    gen: (lv) => {
      const y0 = rnd(1, 4), h = pick([0.5, 0.25]), k = rnd(1, 3);
      const y1 = r4(y0 + h * (k * y0));
      return {
        kind: "numeric", concept: "odes", difficulty: lv, answer: y1,
        prompt: `Untuk $\\dfrac{dy}{dx} = ${k}y$ dengan $y(0) = ${y0}$, gunakan **metode Euler** dengan langkah $h = ${h}$ untuk menaksir $y(${h})$.`,
        mistakes: [{ value: r4(h * k * y0), why: "Tambahkan kenaikan langkah ke $y_0$: $y_1 = y_0 + h\\,f(x_0, y_0)$." }],
        explain: `Kemiringan di $(0, ${y0})$ adalah $${k}(${y0}) = ${k * y0}$. Maka $y(${h}) \\approx ${y0} + ${h}(${k * y0}) = ${y1}$.`,
      };
    },
  });

  def({
    id: "calc-series", name: "Barisan, deret geometri & Taylor", concept: "infinite-series",
    gen: (lv) => {
      const form = pick(["geom", "test", "taylor"]);
      if (form === "geom") {
        const d = pick([2, 3, 4]), a = (d - 1) * rnd(1, 5);
        const ans = (a * d) / (d - 1);
        return {
          kind: "numeric", concept: "infinite-series", difficulty: lv, answer: ans,
          prompt: `Hitung jumlah eksak deret geometri tak hingga $\\sum_{n=0}^{\\infty} ${a}\\left(\\dfrac{1}{${d}}\\right)^n$.`,
          mistakes: [{ value: a, why: "Itu baru suku pertama. Gunakan $S = \\dfrac{a}{1 - r}$." }],
          explain: `Di sini $a = ${a}$ dan $|r| = \\dfrac{1}{${d}} < 1$. Jadi $S = \\dfrac{${a}}{1 - 1/${d}} = ${ans}$.`,
        };
      }
      if (form === "test") {
        const p = pick([0.5, 1, 2, 3]);
        const conv = p > 1;
        return {
          kind: "mcq", concept: "infinite-series", difficulty: lv,
          prompt: `Apakah deret-$p$ $\\sum_{n=1}^{\\infty} \\dfrac{1}{n^{${p}}}$ konvergen atau divergen?`,
          options: makeMcq(conv ? "Konvergen" : "Divergen", [
            { text: conv ? "Divergen" : "Konvergen", why: conv ? "Deret-$p$ konvergen tepat ketika $p > 1$." : "Meskipun sukunya menuju $0$, deret-$p$ divergen bila $p \\le 1$." },
          ]),
          explain: `Menurut uji integral (deret-$p$), $\\sum \\dfrac{1}{n^p}$ konvergen jika dan hanya jika $p > 1$. Di sini $p = ${p}$, sehingga **${conv ? "konvergen" : "divergen"}**.`,
        };
      }
      const a = rnd(2, 4), k = pick([2, 3]);
      const denom = k === 2 ? 2 : 6;
      const ans = r4(a ** k / denom);
      return {
        kind: "numeric", concept: "infinite-series", difficulty: lv, answer: ans,
        tolerance: 0.005,
        prompt: `Berapa koefisien $x^{${k}}$ pada deret Maclaurin dari $e^{${a}x}$?${k === 3 && (a ** 3) % 6 ? " (2 desimal)" : ""}`,
        mistakes: [{ value: a ** k, why: `Bagi dengan $${k}! = ${denom}$: $\\dfrac{f^{(${k})}(0)}{${k}!}$.` }],
        explain: `$e^{${a}x} = \\sum_{n=0}^{\\infty} \\dfrac{(${a}x)^n}{n!}$, sehingga koefisien $x^{${k}}$ adalah $\\dfrac{${a ** k}}{${denom}} = ${ans}$.`,
      };
    },
  });
}
