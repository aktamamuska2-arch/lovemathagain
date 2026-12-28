/** Renders lesson HTML with the answers hidden behind a toggle. */
export default function LessonBody({ html, answersHtml, label = "Lihat jawaban" }: { html: string; answersHtml: string; label?: string }) {
  return (
    <div className="prose">
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {answersHtml && (
        <details className="answers">
          <summary>{label}</summary>
          <div dangerouslySetInnerHTML={{ __html: answersHtml }} />
        </details>
      )}
    </div>
  );
}
