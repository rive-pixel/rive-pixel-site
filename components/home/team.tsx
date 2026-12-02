import Image from "next/image";
import { CallLink, WhatsAppLink } from "@/components/contact-links";
import { SectionHead } from "@/components/home/section-head";
import { labels, phone, team } from "@/content/site";
import { telHref } from "@/lib/contact";

export function Team() {
  const { contactPerson, maker } = team;
  return (
    <section className="section" id="equipe" aria-labelledby="equipe-titre">
      <div className="wrap">
        <SectionHead id="equipe" title={team.title} lead={team.lead} />
        <div className="equipe">
          <div className="personne danny">
            <Image
              src={contactPerson.portrait.src}
              width={contactPerson.portrait.width}
              height={contactPerson.portrait.height}
              alt={contactPerson.portrait.alt}
              sizes="(min-width: 1100px) 260px, 35vw"
            />
            <div className="contenu">
              <div className="haut">
                <h3 className="t-h3 nom-contact">{contactPerson.name}</h3>
                <p className="role">{contactPerson.role}</p>
              </div>
              <div>
                <a className="tel num" href={telHref}>
                  {phone.international}
                </a>
                <div className="actions">
                  <WhatsAppLink
                    className="btn btn-plein"
                    label={labels.whatsapp}
                  />
                  <CallLink className="btn btn-trait" label={labels.call} />
                </div>
                <p className="t-small">{contactPerson.note}</p>
              </div>
            </div>
          </div>
          <div className="personne amine">
            <Image
              src={maker.portrait.src}
              width={maker.portrait.width}
              height={maker.portrait.height}
              alt={maker.portrait.alt}
              sizes="(min-width: 1100px) 220px, 40vw"
            />
            <div>
              <h3 className="t-h3">{maker.name}</h3>
              <p className="role">{maker.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
