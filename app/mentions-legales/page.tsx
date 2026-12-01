import type { Metadata } from "next";
import { LegalPageBody } from "@/components/legal-page";
import { legalNotice } from "@/content/site";

export const metadata: Metadata = {
  title: legalNotice.title,
  description: legalNotice.description,
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalNoticePage() {
  return <LegalPageBody page={legalNotice} />;
}
