// Build-time only: renders the legal pages to plain HTML (scripts/prerender.mjs), so crawlers
// that don't run JavaScript (the SMS/10DLC carrier review, search engines) read the full text,
// the phone field and the unticked SMS checkbox. Not part of the browser bundle.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import SmsTerms from './pages/SmsTerms';

const PAGES = { 'privacy-policy': PrivacyPolicy, terms: Terms, sms: SmsTerms } as const;

export function render(path: keyof typeof PAGES): string {
  const Page = PAGES[path];
  return renderToString(
    <StaticRouter location={`/${path}`}>
      <Page />
    </StaticRouter>,
  );
}
