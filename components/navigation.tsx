"use client";

import { useId, useRef, useState } from "react";
import { SiteLink } from "@/components/site-link";

const links = [
  { label: "Home", href: "/" },
  { label: "Resume", href: "/resume" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export type NavigationPath = (typeof links)[number]["href"];

export function Navigation({ active, detail = false }: { active?: NavigationPath; detail?: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  return (
    <nav
      aria-label="Main navigation"
      className="site-nav"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        className="site-nav-toggle"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      <div id={menuId} className="site-nav-links" data-open={open}>
        {links.map(({ label, href }) => (
          <SiteLink
            key={href}
            href={href}
            aria-current={href === active ? (detail ? "location" : "page") : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </SiteLink>
        ))}
      </div>
    </nav>
  );
}