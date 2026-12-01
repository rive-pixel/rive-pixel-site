import { WhatsAppLink } from "@/components/contact-links";
import { WhatsAppIcon } from "@/components/icons";
import { MobileMenu } from "@/components/mobile-menu";
import { Wordmark } from "@/components/wordmark";
import { labels, nav } from "@/content/site";
import { whatsappHref } from "@/lib/contact";

export function Header() {
  return (
    <header className="entete">
      <div className="wrap">
        <Wordmark />
        <nav className="nav" aria-label={labels.menuName}>
          {nav.map((item) => (
            <a key={item.id} href={`/#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="entete-actions">
          <a className="btn btn-trait entete-wa" href={whatsappHref} aria-label={labels.whatsappIconButton}>
            <WhatsAppIcon />
          </a>
          <WhatsAppLink className="btn btn-plein btn-petit entete-ecrire" label={labels.headerButton} />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
