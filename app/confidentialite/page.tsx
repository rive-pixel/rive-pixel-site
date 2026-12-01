import type { Metadata } from "next";
import { LegalPageBody } from "@/components/legal-page";
import { privacy } from "@/content/site";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
  alternates: { canonical: "/confidentialite" },
};

export default function PrivacyPage() {
  return <LegalPageBody page={privacy} />;
}
