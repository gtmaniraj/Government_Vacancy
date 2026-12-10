import { formatBs } from "@/lib/bs";
import { NOTES_CHECKED, studyGuide } from "@/lib/study-notes";
import { matchSyllabus } from "@/lib/syllabus";
import type { Vacancy } from "@/lib/vacancies";

export function StudyRoom({ items }: { items: Vacancy[] }) {
  const notes = items.filter((item) => studyGuide(item.id));
  if (notes.length === 0) {
    return (
      <div className="mt-6 rounded-3xl border border-line bg-card px-5 py-12 text-center">
        <p className="font-display text-2xl">No study notes for this filter</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          Notes are written for posts that are still accepting applications. Clear the search or pick another office.
        </p>
      </div>
    );
  }
  return (
    <div className="mt-6">
      <p className="max-w-2xl text-sm leading-relaxed text-muted">
        Read these on this page. Each note follows the official syllabus for that post: the file the office published, then the parts that file names, in that order.
        Checked against those pages on {NOTES_CHECKED}.
      </p>
      <nav className="mt-4 rounded-2xl border border-line bg-card p-4" aria-label="Notes on this page">
        <p className="text-xs font-semibold text-muted">On this page</p>
        <ul className="mt-2 flex flex-col gap-1">
          {notes.map((item) => (
            <li key={item.id}>
              <a className="text-sm font-medium underline-offset-2 hover:text-crimson hover:underline" href={`#note-${item.id}`}>
                {item.title}
                <span className="font-normal text-muted"> · {item.organization}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 flex flex-col gap-8">
        {notes.map((item) => {
          const sections = studyGuide(item.id) ?? [];
          const syllabus = matchSyllabus(item);
          return (
            <article key={item.id} id={`note-${item.id}`} className="scroll-mt-6 rounded-3xl border border-line bg-card p-5 sm:p-8">
              <p className="text-xs font-semibold text-muted">{item.organization}</p>
              <h2 className="mt-1 font-display text-3xl leading-tight">{item.title}</h2>
              {item.titleNp ? <p className="mt-1 text-sm">{item.titleNp}</p> : null}
              <p className="num mt-2 text-sm text-muted">
                {item.deadlineBs ? `Deadline ${formatBs(item.deadlineBs)}` : "Open"}
                {item.doubleDeadlineBs ? ` · double fee ${formatBs(item.doubleDeadlineBs)}` : ""}
                {item.examLabel ? ` · exam ${item.examLabel}` : item.examDateBs ? ` · exam ${formatBs(item.examDateBs)}` : ""}
                {typeof item.openings === "number" ? ` · ${item.openings} seats` : ""}
                {item.province ? ` · ${item.province}` : ""}
              </p>
              <div className="mt-6 flex flex-col gap-5">
                {sections.map((section) => (
                  <section key={section.heading}>
                    <h3 className="font-display text-xl">{section.heading}</h3>
                    <p className="mt-2 text-base leading-relaxed">{section.body}</p>
                  </section>
                ))}
              </div>
              {syllabus ? (
                <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {syllabus.papers.map((paper) => (
                    <a
                      key={paper.url}
                      href={paper.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium underline-offset-2 hover:text-crimson hover:underline"
                    >
                      {paper.label}
                    </a>
                  ))}
                  <a
                    href={item.applyUrl || item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-crimson underline-offset-2 hover:underline"
                  >
                    Official notice
                  </a>
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
