// Wensity UI (MIT) https://ui.wensity.com/r/progressive-image-loading.json
"use client";

import * as React from "react";

type ProgressiveImageLoadingProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  color: string;
};

type Phase = "waiting" | "loaded" | "settled" | "error";

const REVEAL_DURATION = 700;
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const SHIMMER_ID = "wensity-progressive-image";
const SHIMMER_CSS = `
@keyframes wensity-pi-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
`;

function ensureShimmer() {
  if (document.getElementById(SHIMMER_ID)) return;
  const style = document.createElement("style");
  style.id = SHIMMER_ID;
  style.textContent = SHIMMER_CSS;
  document.head.appendChild(style);
}

/** Reduced motion as a subscription, so server and client render the same markup. */
function subscribeReduced(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

export function ProgressiveImageLoading({
  src,
  alt,
  width,
  height,
  color,
}: ProgressiveImageLoadingProps) {
  const [phase, setPhase] = React.useState<Phase>("waiting");
  const [instant, setInstant] = React.useState(false);
  const imageRef = React.useRef<HTMLImageElement | null>(null);
  const reduced = useReducedMotion();

  // A new image starts over from the placeholder.
  const [trackedSrc, setTrackedSrc] = React.useState(src);
  if (trackedSrc !== src) {
    setTrackedSrc(src);
    setPhase("waiting");
    setInstant(false);
  }

  React.useEffect(ensureShimmer, []);

  // An image already in the cache can finish before React attaches onLoad. Catch
  // it, and show it at once: animating a photo the reader already has is noise.
  React.useEffect(() => {
    const node = imageRef.current;
    if (!node) return;
    if (node.complete && node.naturalWidth > 0) {
      setInstant(true);
      setPhase("settled");
    }
  }, [src]);

  // After the develop animation, drop the placeholder so no halo shows at the edges.
  React.useEffect(() => {
    if (phase !== "loaded") return;
    const wait = reduced ? 160 : REVEAL_DURATION;
    const timer = window.setTimeout(() => setPhase("settled"), wait + 60);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  const handleLoad = () => {
    setPhase((current) => (current === "settled" ? current : "loaded"));
  };

  const handleError = () => {
    setPhase("error");
  };

  const shown = phase === "loaded" || phase === "settled";
  const ms = instant ? 0 : reduced ? 160 : REVEAL_DURATION;

  const imageStyle: React.CSSProperties = {
    opacity: shown ? 1 : 0,
    filter: shown || reduced ? "none" : "blur(18px) saturate(1.25)",
    transform: shown || reduced ? "none" : "scale(1.04)",
    transition: ms
      ? `opacity ${ms}ms cubic-bezier(0.2, 0.7, 0.2, 1), filter ${ms}ms cubic-bezier(0.2, 0.7, 0.2, 1), transform ${ms * 1.2}ms cubic-bezier(0.2, 0.7, 0.2, 1)`
      : "none",
  };

  return (
    <div
      className="relative isolate w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800"
      style={{ aspectRatio: width / height }}
      aria-busy={!shown && phase !== "error" ? true : undefined}
    >
      {/* Placeholder, under the image until the image has settled. */}
      {phase !== "settled" && phase !== "error" && (
        <div aria-hidden className="absolute inset-0" style={{ backgroundColor: color }}>
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute inset-0 motion-reduce:hidden"
              style={{
                background:
                  "linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.28) 45%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0.28) 55%, transparent 80%)",
                animation: "wensity-pi-sweep 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite",
              }}
            />
          </div>
        </div>
      )}

      {phase !== "error" && (
        // eslint-disable-next-line @next/next/no-img-element -- The static export loads the avatar directly from GitHub.
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className="absolute inset-0 size-full object-cover"
          style={imageStyle}
        />
      )}

      {phase === "error" && (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-neutral-100 px-4 text-center text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400"
        >
          <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 8h.01" />
            <path d="M7 3h11a3 3 0 0 1 3 3v11m-.856 3.099a3 3 0 0 1-2.144.901h-12a3 3 0 0 1-3-3v-12c0-.845.349-1.608.91-2.153" />
            <path d="M3 16l5-5c.928-.893 2.072-.893 3 0l5 5" />
            <path d="M16.33 12.338c.574-.054 1.155.166 1.67.662l3 3" />
            <path d="M3 3l18 18" />
          </svg>
          <span className="line-clamp-2 max-w-[24ch] text-xs leading-snug">{alt}</span>
        </div>
      )}
    </div>
  );
}
