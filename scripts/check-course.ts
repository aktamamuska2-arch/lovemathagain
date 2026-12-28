// Validates the interactive course: every authored question is well-formed, every practice
// generator produces sensible questions with exactly one right answer, and EVERY math string
// compiles cleanly with KaTeX (no raw ${}, unbalanced $, or parse errors).
// Run: npm run check:course
import katex from "katex";
import { MODULES, CONCEPT_NAMES, skillsForConcept } from "../content/course";
import { SKILLS } from "../lib/course/skills";
import type { Question } from "../lib/course/types";

let problems = 0;
const bad = (where: string, msg: string) => {
  problems++;
  console.log(`✗ ${where}: ${msg}`);
};

const MATH_RE = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;

function checkText(text: string | undefined, where: string) {
  if (!text) return;
  if (/\$\{/.test(text)) bad(where, `literal \${} found: ${text.slice(0, 80)}`);
  const noDisplay = text.replace(/\$\$/g, "");
  if ((noDisplay.match(/\$/g) || []).length % 2) {
    bad(where, `unbalanced $ delimiter: ${text.slice(0, 90)}`);
    return;
  }
  const re = new RegExp(MATH_RE.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const tex = (m[1] ?? m[2]).replace(/\u202f/g, "\\,").replace(/\u00a0/g, " ");
    const displayMode = m[1] !== undefined;
    try {
      katex.renderToString(tex, { displayMode, throwOnError: true, strict: "ignore" });
    } catch (e) {
      bad(where, `KaTeX error in ${JSON.stringify(tex)}: ${(e as Error).message}`);
    }
  }
}

function checkQuestion(q: Question, where: string) {
  if (!q.prompt?.trim()) bad(where, "empty prompt");
  if (!q.explain?.trim()) bad(where, "no explanation");
  checkText(q.prompt, `${where} prompt`);
  checkText(q.hint, `${where} hint`);
  checkText(q.explain, `${where} explain`);
  switch (q.kind) {
    case "mcq": {
      const right = q.options.filter((o) => o.correct).length;
      if (right !== 1) bad(where, `${right} correct options`);
      if (q.options.length < 2) bad(where, "fewer than 2 options");
      if (new Set(q.options.map((o) => o.text)).size !== q.options.length) bad(where, "duplicate options");
      q.options.forEach((o, i) => {
        checkText(o.text, `${where} option[${i}]`);
        checkText(o.why, `${where} option[${i}].why`);
      });
      break;
    }
    case "numeric":
      if (!Number.isFinite(q.answer)) bad(where, `answer is ${q.answer}`);
      for (const [i, m] of (q.mistakes ?? []).entries()) {
        if (Math.abs(m.value - q.answer) < 1e-9) bad(where, "a 'mistake' equals the answer");
        checkText(m.why, `${where} mistake[${i}]`);
      }
      break;
    case "fill":
      if (!/\{[^}]+\}/.test(q.template)) bad(where, "no blanks in template");
      break;
    case "order":
      if (q.items.length < 2) bad(where, "too few items");
      break;
    case "match":
      if (new Set(q.pairs.map((p) => p[1])).size !== q.pairs.length) bad(where, "duplicate right-hand items");
      break;
    case "place":
      if (q.answer < q.min || q.answer > q.max) bad(where, "answer off the line");
      break;
    case "build":
      if (q.answer < 0 || q.answer > 999) bad(where, "can't be built with H/T/O blocks");
      break;
    case "shade":
      if (q.answer < 1 || q.answer > q.parts) bad(where, "impossible shading");
      break;
  }
  if (q.concept && !CONCEPT_NAMES[q.concept]) bad(where, `unknown concept ${q.concept}`);
}

// Authored content
const ids = new Set<string>();
let authored = 0;
for (const m of MODULES)
  for (const l of m.lessons) {
    if (ids.has(l.id)) bad(l.id, "duplicate lesson id");
    ids.add(l.id);
    checkText(l.title, `${l.id} title`);
    checkText(l.blurb, `${l.id} blurb`);
    for (const s of l.skills) if (!SKILLS[s]) bad(l.id, `unknown skill ${s}`);
    for (const c of l.concepts) if (!CONCEPT_NAMES[c]) bad(l.id, `unknown concept ${c}`);
    l.cards.forEach((c, i) => {
      const where = `${l.id} card ${i + 1}`;
      if ("title" in c) checkText(c.title, `${where} title`);
      if ("body" in c) checkText(c.body, `${where} body`);
      if ("caption" in c) checkText(c.caption, `${where} caption`);
      if (c.type === "example") {
        checkText(c.problem, `${where} problem`);
        c.steps.forEach((st, si) => checkText(st, `${where} step[${si}]`));
      }
      if ("widget" in c && c.widget?.kind === "calc-lab") {
        const lab = c.widget.lab;
        checkText(lab.title, `${where} lab.title`);
        checkText(lab.objective, `${where} lab.objective`);
        checkText(lab.guidedPrompt, `${where} lab.guidedPrompt`);
        if (lab.challenge) {
          checkText(lab.challenge.question, `${where} lab.challenge.question`);
          checkText(lab.challenge.explain, `${where} lab.challenge.explain`);
          lab.challenge.options.forEach((o, oi) => {
            checkText(o.text, `${where} lab.challenge.opt[${oi}]`);
            checkText(o.why, `${where} lab.challenge.why[${oi}]`);
          });
        }
      }
      if (c.type === "question") {
        authored++;
        checkQuestion(c.q, where);
      }
      if (c.type === "apply" && c.q) {
        authored++;
        checkQuestion(c.q, where);
      }
      if (c.type === "practice" && !SKILLS[c.skill]) bad(where, `unknown skill ${c.skill}`);
    });
  }

// Generators
let generated = 0;
for (const s of Object.values(SKILLS))
  for (const lv of [1, 2, 3] as const)
    for (let i = 0; i < 400; i++) {
      const q = s.gen(lv);
      generated++;
      checkQuestion(q, `skill ${s.id} L${lv}`);
      if (q.kind === "numeric" && Math.abs(Math.round(q.answer * 1e4) - q.answer * 1e4) > 1e-6)
        bad(`skill ${s.id}`, `awkward answer ${q.answer}`);
      if (problems > 40) {
        console.log("…stopping early");
        process.exit(1);
      }
    }
for (const c of Object.keys(CONCEPT_NAMES))
  if (!skillsForConcept(c).length && c !== "counting") console.log(`· note: concept "${c}" has no review generator`);

console.log(`${authored} authored questions and ${generated} generated questions checked (incl. strict KaTeX), ${problems} problems.`);
process.exit(problems ? 1 : 0);
