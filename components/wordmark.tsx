import Link from "next/link";
import { Mark } from "@/components/icons";
import { labels, studioName } from "@/content/site";

export function Wordmark() {
  return (
    <Link className="marque" href="/" aria-label={labels.homeLink}>
      <Mark />
      <b>
        {studioName}
        <i>.</i>
      </b>
    </Link>
  );
}
