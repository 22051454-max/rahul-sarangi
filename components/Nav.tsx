"use client";

import { useEffect, useState } from "react";
import { LINKEDIN_URL, menuLinks, navLinks } from "@/lib/content";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("top");
      if (hero) setSolid(window.scrollY > hero.offsetHeight - 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={solid ? "solid" : undefined}>
        <div className="wrap">
          <a className="logo" href="#top">
            Rahul Sarangi<sup>®</sup>
          </a>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <i />
          </button>
        </div>
      </nav>

      <div className={`menu${open ? " open" : ""}`} inert={!open}>
        <button className="x" aria-label="Close menu" onClick={close}>
          ×
        </button>
        <ol>
          {menuLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <aside>
          Based in<b>Mumbai &amp; East Singhbhum, Jharkhand</b>
          Currently<b>Politics, social entrepreneurship &amp; media consulting</b>
          Find him on
          <b>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener" onClick={close}>
              LinkedIn ↗
            </a>
          </b>
        </aside>
      </div>
    </>
  );
}
