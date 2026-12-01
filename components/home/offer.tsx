import { WhatsAppLink } from "@/components/contact-links";
import { CheckIcon } from "@/components/icons";
import { SectionHead } from "@/components/home/section-head";
import { offer } from "@/content/site";

export function Offer() {
  return (
    <section className="section" id="offre" aria-labelledby="offre-titre">
      <div className="wrap">
        <SectionHead id="offre" title={offer.title} lead={offer.lead} />
        <div className="offre">
          <div className="formules">
            {offer.packages.map((pack) => (
              <section key={pack.name} className="formule" aria-label={pack.name}>
                <h3 className="t-h3">{pack.name}</h3>
                <p className="pour">{pack.forWhom}</p>
                {pack.price ? (
                  <p className="prix num">
                    <span>{offer.fromWord}</span>
                    <strong>{pack.price}</strong>
                  </p>
                ) : (
                  <p className="prix">
                    <strong className="devis">{pack.priceText}</strong>
                  </p>
                )}
                <p className="delai">{pack.delay}</p>
                <ul className="inclus">
                  {pack.includes.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="plus">
            <div>
              <h3 className="t-h3">{offer.upkeep.name}</h3>
              <p className="ligne num">
                <strong>{offer.upkeep.price}</strong>
                <span className="t-small">{offer.upkeep.per}</span>
              </p>
              <p className="t-small">{offer.upkeep.text}</p>
            </div>
            <div className="rdv">
              <h3 className="t-h3">{offer.firstMeeting.name}</h3>
              <p className="t-small">{offer.firstMeeting.text}</p>
              <WhatsAppLink className="btn btn-plein" label={offer.firstMeeting.button} />
            </div>
          </div>
        </div>
        <p className="note-prix t-small">{offer.note}</p>
      </div>
    </section>
  );
}
