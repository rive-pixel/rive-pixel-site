"use client";

import { useEffect, useState } from "react";
import { WhatsAppLink } from "@/components/contact-links";
import { MenuIcon } from "@/components/icons";
import { labels, nav } from "@/content/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <button
        className="menu"
        type="button"
        aria-label={open ? labels.closeMenu : labels.openMenu}
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => setOpen(!open)}
      >
        <MenuIcon open={open} />
      </button>
      <nav id="menu-mobile" className="menu-panneau" aria-label={labels.menuName} hidden={!open}>
        <ul>
          {nav.map((item) => (
            <li key={item.id}>
              <a href={`/#${item.id}`} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <WhatsAppLink className="btn btn-plein" label={labels.writeToDanny} />
      </nav>
    </>
  );
}
