import { useEffect, useState } from 'react';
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

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <style>{`
        @keyframes hsFade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes hsZoom { from { transform: scale(1.0) } to { transform: scale(1.07) } }
      `}</style>
      {prev !== null && layer(prev, false)}
      {layer(idx, started)}
    </div>
  );
}
