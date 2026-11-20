"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Hero banner film.
 *
 * The client's own group introduction, re-encoded for the web (960×540, no
 * audio track, faststart). Behaviour:
 *  - autoplays muted and looping, but never for visitors who ask for reduced motion;
 *  - always gives an explicit play/pause control (WCAG 2.2.2);
 *  - falls back to the poster frame if playback is blocked or the file fails.
 */
export default function HeroVideo({
  src = "/focus-group-intro.mp4",
  poster = "/focus-group-intro-poster.jpg",
}: { src?: string; poster?: string }){
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const attempt = video.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, []);

  function toggle(){
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setFailed(true));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#04091c] shadow-[0_30px_70px_-30px_rgba(7,16,51,.45)]"
      data-hero-video={playing ? "playing" : "paused"}
    >
      <video
        ref={videoRef}
        className="aspect-video w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Focus Group introduction film"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        data-hero-media
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/20 bg-[#04091c]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-white backdrop-blur-sm">
        Group film · 0:49
      </span>

      {!failed && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the group film" : "Play the group film"}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#04091c]/85 text-white backdrop-blur-sm transition hover:bg-[#010ed0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          )}
        </button>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 p-3 sm:p-4">
        <span className="rounded-full border border-white/20 bg-[#04091c]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">ISO 9001:2015</span>
        <span className="rounded-full border border-white/20 bg-[#04091c]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">ICT Provider of the Year 2024</span>
      </div>
    </div>
  );
}
