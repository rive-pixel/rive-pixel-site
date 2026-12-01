import { phone, whatsappMessage } from "@/content/site";

export const telHref = `tel:${phone.e164}`;

export const whatsappHref = `https://wa.me/${phone.e164.slice(1)}?text=${encodeURIComponent(whatsappMessage)}`;
