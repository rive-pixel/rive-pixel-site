import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "@/content/site";

export const metadata: Metadata = {
  title: notFound.title,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="introuvable">
      <div className="wrap">
        <p className="code num">404</p>
        <h1 className="t-h2">{notFound.title}</h1>
        <p className="t-lead">{notFound.text}</p>
        <Link className="btn btn-plein" href="/">
          {notFound.button}
        </Link>
      </div>
    </section>
  );
}
