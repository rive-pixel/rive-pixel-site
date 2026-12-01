import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { telHref, whatsappHref } from "@/lib/contact";

type LinkProps = { label: string; className: string };

export function WhatsAppLink({ label, className }: LinkProps) {
  return (
    <a className={className} href={whatsappHref}>
      <WhatsAppIcon />
      {label}
    </a>
  );
}

export function CallLink({ label, className }: LinkProps) {
  return (
    <a className={className} href={telHref}>
      <PhoneIcon />
      {label}
    </a>
  );
}
