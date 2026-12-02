import type { Metadata } from "next";
import QRCode from "qrcode";
import { qrPage, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: qrPage.title,
  robots: { index: false },
};

export default async function QrPage() {
  const svg = await QRCode.toString(siteUrl, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: { dark: "#0f2533", light: "#ffffff" },
  });
  const src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

  return (
    <section className="qr">
      <div className="wrap">
        <h1 className="t-h2">{qrPage.title}</h1>
        {/* eslint-disable-next-line @next/next/no-img-element -- generated inline SVG, nothing to optimise */}
        <img className="qr-code" src={src} alt={qrPage.alt} width={320} height={320} />
        <p className="qr-adresse num">{siteUrl.replace(/^https:\/\//, "")}</p>
        <p className="t-lead">{qrPage.text}</p>
      </div>
    </section>
  );
}
