import { CallLink, WhatsAppLink } from "@/components/contact-links";
import { address, contact, labels, phone } from "@/content/site";
import { telHref } from "@/lib/contact";

export function ContactBand() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-titre">
      <div className="wrap">
        <div>
          <h2 className="t-h2" id="contact-titre">
            {contact.title}
          </h2>
          <p className="t-lead">{contact.lead}</p>
          <div className="actions">
            <WhatsAppLink className="btn btn-plein" label={labels.writeToDanny} />
            <CallLink className="btn btn-trait" label={labels.callDanny} />
          </div>
        </div>
        <dl className="coord">
          <div>
            <dt>{contact.phoneLabel}</dt>
            <dd className="num">
              <a href={telHref}>{phone.international}</a>
            </dd>
          </div>
          <div>
            <dt>{contact.addressLabel}</dt>
            <dd>
              {address.street}, {address.postalCode} {address.city}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
