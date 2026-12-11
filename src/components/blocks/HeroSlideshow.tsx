import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Props {
  slides: string[];
  /** ms each photo stays before the next one fades in */
  interval?: number;
  position?: string;
}

const FADE_MS = 1800;

// Hero slideshow: photos crossfade slowly, each with a gentle zoom while it is
// on screen. Only the current and the next photo are mounted, so the page loads
// one image up front and fetches the rest one at a time.
export default function HeroSlideshow({ slides, interval = 6000, position = '50% 50%' }: Props) {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  // The first photo appears at once; only later ones fade in
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = window.setTimeout(() => {
      setStarted(true);
      setPrev(idx);
      setIdx((i) => (i + 1) % slides.length);
    }, interval);
    return () => window.clearTimeout(t);
  }, [idx, interval, slides.length]);

  // Manual step (arrows, swipe). Changing idx restarts the auto timer above.
  const go = (dir: 1 | -1) => {
    setStarted(true);
    setPrev(idx);
    setIdx((i) => (i + dir + slides.length) % slides.length);
  };
  const touchX = useRef<number | null>(null);

  // Drop the outgoing photo once the fade has finished
  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), FADE_MS + 100);
    return () => window.clearTimeout(t);
  }, [prev]);

  // Warm the cache for the photo after this one
  useEffect(() => {
    const img = new Image();
    img.src = slides[(idx + 1) % slides.length];
  }, [idx, slides]);

  const layer = (i: number, fadeIn: boolean) => (
    <img
      key={`s-${i}`}
      src={slides[i]}
      alt="" aria-hidden="true"
      fetchPriority={i === 0 ? 'high' : 'auto'}
      className="w-full h-full object-cover"
      style={{
        position: 'absolute', inset: 0,
        objectPosition: position,
        animation: reduce
          ? (fadeIn ? `hsFade ${FADE_MS}ms ease both` : undefined)
          : `${fadeIn ? `hsFade ${FADE_MS}ms ease both, ` : ''}hsZoom ${interval + FADE_MS * 2}ms linear both`,
      }}
    />
  );

  const arrow = (dir: 1 | -1) => (
    <button
      type="button"
      onClick={() => go(dir)}
      aria-label={dir === 1 ? 'Next photo' : 'Previous photo'}
      className="hs-arrow"
      style={{ [dir === 1 ? 'right' : 'left']: 'clamp(12px, 2.2vw, 36px)' }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === 1 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
      </svg>
    </button>
  );

  return (
    <div
      style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null || slides.length < 2) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      }}
    >
      <style>{`
        @keyframes hsFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes hsZoom { from { transform: scale(1.0) } to { transform: scale(1.07) } }
        .hs-arrow { position: absolute; top: 42%; z-index: 3; transform: translateY(-50%); width: 52px; height: 52px; border-radius: 999px; display: grid; place-items: center; color: rgba(242,237,227,.95); background: rgba(10,8,5,.28); border: 1px solid rgba(242,237,227,.35); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); cursor: pointer; transition: background .25s ease, border-color .25s ease; }
        .hs-arrow:hover { background: rgba(10,8,5,.5); border-color: rgba(242,237,227,.7); }
        .hs-arrow:focus-visible { outline: 2px solid #DE7E44; outline-offset: 3px; }
        @media (max-width: 767px) { .hs-arrow { width: 42px; height: 42px; top: 46%; } }
      `}</style>
      {prev !== null && layer(prev, false)}
      {layer(idx, started)}
      {slides.length > 1 && arrow(-1)}
      {slides.length > 1 && arrow(1)}
    </div>
  );
}
