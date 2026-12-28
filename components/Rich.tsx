import katex from "katex";
import { Fragment } from "react";

/** Renders a KaTeX string safely, normalizing narrow no-break spaces and keeping math clean. */
function renderMath(tex: string, displayMode: boolean, key: string) {
  const clean = tex.replace(/\u202f/g, "\\,").replace(/\u00a0/g, " ").trim();
  const html = katex.renderToString(clean, {
    displayMode,
    throwOnError: false,
    strict: "ignore",
    trust: false,
  });
  if (displayMode) {
    return (
      <span
        key={key}
        className="block my-3.5 py-2.5 px-3 rounded-xl bg-soft/55 border border-line/70 overflow-x-auto text-center"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      key={key}
      className="katex-inline align-baseline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Renders the light markup used in lesson content:
 * $$display$$, $inline$, **bold**, *italic*.
 * Supports math ($...$) nested inside **bold** and *italic* without leaking raw $.
 */
function inline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$|\*\*((?:(?!\*\*).)+?)\*\*|\*([^*\n]+?)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1] !== undefined) out.push(renderMath(m[1], true, k));
    else if (m[2] !== undefined) out.push(renderMath(m[2], false, k));
    else if (m[3] !== undefined) out.push(<strong key={k} className="font-semibold">{inline(m[3], k)}</strong>);
    else out.push(<em key={k}>{inline(m[4], k)}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function RichInline({ text }: { text: string }) {
  return <>{inline(text, "i")}</>;
}

export default function Rich({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <div className={"space-y-3 leading-relaxed " + className}>
      {blocks.map((b, bi) => {
        // Standalone display math block ($$...$$) stays outside <p> for valid HTML and crisp centering.
        const trimmed = b.trim();
        if (trimmed.startsWith("$$") && trimmed.endsWith("$$") && trimmed.indexOf("$$", 2) === trimmed.length - 2) {
          return <div key={bi}>{renderMath(trimmed.slice(2, -2), true, `dm-${bi}`)}</div>;
        }
        // Split each block into runs of plain lines and runs of "- " bullet lines.
        const runs: { list: boolean; lines: string[] }[] = [];
        for (const l of b.split("\n")) {
          const list = l.trim().startsWith("- ");
          const last = runs[runs.length - 1];
          if (last && last.list === list) last.lines.push(l);
          else runs.push({ list, lines: [l] });
        }
        return (
          <Fragment key={bi}>
            {runs.map((r, ri) =>
              r.list ? (
                <ul key={ri} className="list-disc pl-6 space-y-1.5 marker:text-muted">
                  {r.lines.map((l, li) => (
                    <li key={li}>{inline(l.trim().slice(2), `${bi}-${ri}-${li}`)}</li>
                  ))}
                </ul>
              ) : (
                <p key={ri} className="leading-[1.72]">
                  {r.lines.map((l, li) => (
                    <Fragment key={li}>
                      {li > 0 && <br />}
                      {inline(l, `${bi}-${ri}-${li}`)}
                    </Fragment>
                  ))}
                </p>
              ),
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
