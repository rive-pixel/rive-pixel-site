import { Browser } from "@/components/browser";
import { CallLink, WhatsAppLink } from "@/components/contact-links";
import { hero, labels } from "@/content/site";

export function Hero() {
  const [first, second] = hero.screens;
  return (
    <section className="hero" aria-labelledby="hero-titre">
      <div className="wrap">
        <div className="hero-texte">
          <p className="hero-lieu">{hero.place}</p>
          <h1 className="t-display" id="hero-titre">
            {hero.title}
          </h1>
          <p className="t-lead">{hero.lead}</p>
          <div className="hero-actions">
            <WhatsAppLink className="btn btn-plein" label={labels.writeToDanny} />
            <CallLink className="btn btn-trait" label={labels.callDanny} />
          </div>
          <dl className="faits">
            {hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd className="num">
                  {fact.value}
                  <small>{fact.note}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure>
          <div className="vitrine">
            <Browser screen={first} sizes="(min-width: 1100px) 40vw, 80vw" preload />
            <Browser screen={second} className="second" sizes="(min-width: 1100px) 26vw, 52vw" />
          </div>
          <figcaption className="legende t-small">{hero.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
