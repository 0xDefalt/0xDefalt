"use client";

import { useRef, useState } from "react";
import { Button } from "./components/wensity/button";

export function MusicToggle({ src, mute, unmute, unavailable }: {
  src: string;
  mute: string;
  unmute: string;
  unavailable: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audible, setAudible] = useState(false);
  const [failed, setFailed] = useState(false);

  function syncPlayback() {
    const audio = audioRef.current;
    setAudible(Boolean(audio && !audio.paused && !audio.muted));
  }

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.muted = !audio.muted;
      syncPlayback();
      return;
    }

    audio.muted = false;
    try {
      await audio.play();
    } catch {
      syncPlayback();
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        autoPlay
        loop
        onPlaying={syncPlayback}
        onPause={syncPlayback}
        onError={() => setFailed(true)}
      />
      <Button
        aria-label={failed ? unavailable : audible ? mute : unmute}
        disabled={failed}
        onClick={toggleMusic}
        variant="ghost"
        size="icon"
        className="size-11"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9v6h4l5 4V5L7 9H3Z" />
          {!audible || failed
            ? <path d="m16 9 6 6m0-6-6 6" />
            : <path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />}
        </svg>
      </Button>
    </>
  );
}
