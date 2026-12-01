import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Mark } from "@/components/icons";
import { hero, offer, seo, studioName } from "@/content/site";

export const alt = seo.imageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontFile = (weight: number) => readFile(join(process.cwd(), `assets/fonts/HostGrotesk-${weight}.ttf`));
const [regular, medium, semibold] = await Promise.all([fontFile(400), fontFile(500), fontFile(600)]);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F6F7F4",
          color: "#0F2533",
          fontFamily: "Host Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark size={52} wave="#0F2533" point="#1F8AA5" />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600, letterSpacing: "-0.035em" }}>
            {studioName}
            <span style={{ color: "#1F8AA5" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 500, lineHeight: 1.03, letterSpacing: "-0.035em", maxWidth: 940 }}>
          {hero.title}
        </div>
        <div
          style={{
            display: "flex",
            gap: 40,
            fontSize: 30,
            fontWeight: 400,
            color: "#4A5C67",
            borderTop: "2px solid #D3DBDC",
            paddingTop: 28,
          }}
        >
          <span>{hero.place}</span>
          <span style={{ color: "#0F2533", fontWeight: 500 }}>{`${hero.facts[0].label} ${hero.facts[0].value}`}</span>
          <span>{offer.firstMeeting.name}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Host Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "Host Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Host Grotesk", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
