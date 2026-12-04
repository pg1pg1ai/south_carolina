import { useEffect } from 'react';
import SandhillsLanding from './SandhillsLanding';

// Unlinked test page: the full homepage with the team's hero slideshow
// (photo order set by the team in the file names, 2026-12-04). Not in any nav or
// sitemap, noindex. Once approved, pass HERO_SLIDES to the live homepage hero and
// delete this page.
const HERO_SLIDES = Array.from({ length: 14 }, (_, i) => `/images/sandhills/hero-slides/${String(i + 1).padStart(2, '0')}.webp`);

export default function PreviewSlideshow() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => { document.head.removeChild(meta); };
  }, []);
  return <SandhillsLanding heroSlides={HERO_SLIDES} />;
}
