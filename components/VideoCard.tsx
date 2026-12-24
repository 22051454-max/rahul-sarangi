"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { VIDEO_POSTER, VIDEO_PREVIEW_SRC, VIDEO_SRC } from "@/lib/content";

/** Hero thumbnail that opens the interview in a full-screen modal. */
export default function VideoCard() {
  const [open, setOpen] = useState(false);
  const preview = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // Browsers only autoplay muted video, and the muted attribute isn't
  // reliably present in server-rendered HTML, so set it and start here.
  useEffect(() => {
    if (!preview.current) return;
    preview.current.muted = true;
    preview.current.play().catch(() => {});
  }, []);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <>
      <button className="vcard" ref={trigger} onClick={() => setOpen(true)}>
        <video
          ref={preview}
          src={VIDEO_PREVIEW_SRC}
          poster={VIDEO_POSTER}
          preload="metadata"
          muted
          loop
          playsInline
          autoPlay
        />
        <span>
          <small>Watch</small>
          <b>
            In conversation
            <br />
            with Rahul
          </b>
        </span>
        <span className="pl">▶</span>
      </button>
      {open && createPortal(<VideoModal onClose={close} />, document.body)}
    </>
  );
}

function VideoModal({ onClose }: { onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Don't let the player further down the page talk over this one
    document.querySelector<HTMLVideoElement>("#watch video")?.pause();
    closeButton.current?.focus();
    video.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-label="Video"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button className="x" ref={closeButton} aria-label="Close video" onClick={onClose}>
        ×
      </button>
      <video ref={video} src={VIDEO_SRC} poster={VIDEO_POSTER} controls playsInline />
    </div>
  );
}
