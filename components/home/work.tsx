import { Browser } from "@/components/browser";
import { SectionHead } from "@/components/home/section-head";
import { workSection, works } from "@/content/site";

export function Work() {
  return (
    <section className="section" id="realisations" aria-labelledby="realisations-titre">
      <div className="wrap">
        <SectionHead id="realisations" title={workSection.title} lead={workSection.lead} />
        <div className="travaux">
          {works.map((work, index) => {
            const mirrored = index % 2 === 1;
            return (
              <article key={work.slug} className={mirrored ? "projet miroir" : "projet"}>
                <div className={mirrored ? "scene scene-eau" : "scene scene-brume"}>
                  <Browser screen={work.main} className="principal" sizes="(min-width: 1100px) 58vw, 90vw" />
                  <div className="cotes">
                    {work.side.map((screen) => (
                      <Browser key={screen.src} screen={screen} sizes="(min-width: 1100px) 28vw, 45vw" />
                    ))}
                  </div>
                </div>
                <div className="projet-texte">
                  <h3 className="t-h3">{work.name}</h3>
                  <p>{work.summary}</p>
                  <p className="meta">
                    {work.kind}, <a href={work.url}>{work.urlLabel}</a>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
