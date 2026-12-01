import { ImageResponse } from "next/og";
import { Mark } from "@/components/icons";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F6F7F4",
        }}
      >
        <Mark size={120} wave="#0F2533" point="#1F8AA5" />
      </div>
    ),
    size,
  );
}
