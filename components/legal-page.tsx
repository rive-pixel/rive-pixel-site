import type { LegalPage } from "@/content/site";

export function LegalPageBody({ page }: { page: LegalPage }) {
  return (
    <article className="page-texte">
      <div className="wrap">
        <h1 className="t-h2">{page.title}</h1>
        <p className="t-small maj">{page.updated}</p>
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="t-h3">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
