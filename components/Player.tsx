"use client";

import { useRef, useState } from "react";
import { VIDEO_POSTER, VIDEO_SRC } from "@/lib/content";
import Reveal from "./Reveal";

export default function Player() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);

  const play = () => {
    video.current?.play().catch(() => {});
  };

  return (
    <Reveal className={`player${started ? " playing" : ""}`}>
      <video
        ref={video}
        src={VIDEO_SRC}
        poster={VIDEO_POSTER}
        preload="metadata"
        playsInline
        onPlay={() => {
          setStarted(true);
          setPaused(false);
        }}
        onPause={() => setPaused(true)}
        onEnded={() => setStarted(false)}
      />
      <button className="big-play" aria-label="Play video" onClick={play}>
        ▶
      </button>
      {started && (
        <button onClick={() => (paused ? play() : video.current?.pause())}>{paused ? "Play" : "Pause"}</button>
      )}
    </Reveal>
  );
}
