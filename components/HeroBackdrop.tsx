"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import cutout from "@/public/assets/rahul-cutout.png";

/** Outlined surname and cut-out portrait, with a light parallax on scroll. */
export default function HeroBackdrop() {
  const ghost = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onScroll = () => {
      if (reduced.matches) return;
      const y = Math.min(window.scrollY, window.innerHeight);
      if (portrait.current) portrait.current.style.translate = `0 ${y * 0.18}px`;
      if (ghost.current) ghost.current.style.translate = `${-y * 0.25}px 0`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="ghost" ref={ghost} aria-hidden="true">
        SARANGI
      </div>
      <Image
        ref={portrait}
        className="me"
        src={cutout}
        alt="Rahul Sarangi, portrait"
        sizes="(max-width: 826px) 100vw, 760px"
        preload
      />
    </>
  );
}
