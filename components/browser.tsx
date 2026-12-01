import Image from "next/image";
import type { Screen } from "@/content/site";

type BrowserProps = {
  screen: Screen;
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function Browser({ screen, sizes, className, preload }: BrowserProps) {
  return (
    <div className={className ? `navigateur ${className}` : "navigateur"}>
      <div className="navigateur-barre" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Image
        src={screen.src}
        width={screen.width}
        height={screen.height}
        alt={screen.alt}
        sizes={sizes}
        preload={preload}
      />
    </div>
  );
}
