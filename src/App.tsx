import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SandhillsLanding from './pages/SandhillsLanding';
import { HERO_SLIDES } from './components/data/heroSlides';
import StayDetail from './pages/StayDetail';
import GuestGuide from './pages/GuestGuide';
import BlogIndex from './pages/BlogIndex';
import ArticlePage from './pages/ArticlePage';
import PrivacyPolicy, { PRIVACY_POLICY_PATH } from './pages/PrivacyPolicy';
import Terms, { TERMS_PATH } from './pages/Terms';
import SmsTerms, { SMS_PATH } from './pages/SmsTerms';
import { segments } from './components/data/segments';
import PrivacyChoicesModal from './components/blocks/PrivacyChoicesModal';
import SegmentLanding from './pages/SegmentLanding';
import EventsLanding from './pages/EventsLanding';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SandhillsLanding heroSlides={HERO_SLIDES} />} />
        <Route path="/stays/:slug" element={<StayDetail />} />
        <Route path="/guide" element={<GuestGuide />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<ArticlePage />} />
        <Route path={PRIVACY_POLICY_PATH} element={<PrivacyPolicy />} />
        <Route path={TERMS_PATH} element={<Terms />} />
        <Route path={SMS_PATH} element={<SmsTerms />} />
        <Route path="/events" element={<EventsLanding />} />
        {segments.map((s) => (
          <Route key={s.slug} path={`/${s.slug}`} element={<SegmentLanding segment={s} />} />
        ))}
      </Routes>
      <PrivacyChoicesModal />
    </BrowserRouter>
  );
}
