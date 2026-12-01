import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { address, footer, owners } from "@/content/site";

export function Footer() {
  return (
    <footer className="pied">
      <div className="wrap">
        <Wordmark />
        <p>
          {owners}, {address.street}, {address.postalCode} {address.city}.
        </p>
        <ul className="pied-liens">
          <li>
            <Link href="/mentions-legales">{footer.legalLink}</Link>
          </li>
          <li>
            <Link href="/confidentialite">{footer.privacyLink}</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
