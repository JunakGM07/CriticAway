"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type SiteNavLink = {
  href: string;
  label: string;
};

type SiteNavMenuProps = {
  links: SiteNavLink[];
};

export function SiteNavMenu({ links }: SiteNavMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="site-nav-menu" ref={rootRef}>
      <button
        type="button"
        className="site-nav-menu__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="site-nav-menu__icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        Browse
      </button>

      {open ? (
        <nav
          id={panelId}
          className="site-nav-menu__panel"
          aria-label="Browse sections"
          onClick={() => setOpen(false)}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
