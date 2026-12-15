import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import StickyHeader from '../components/blocks/StickyHeader';
import Footer from '../components/blocks/Footer';
import BookingModal from '../components/blocks/BookingModal';
import { PRIVACY_POLICY_PATH } from './PrivacyPolicy';

export const TERMS_PATH = '/terms';
export const TERMS_UPDATED = 'December 15, 2026';

const CONTACT_EMAIL = 'hi@gohorizons.com';
const CONTACT_PHONE = '+1 (754) 667-9090';
const CONTACT_PHONE_HREF = 'tel:+17546679090';

function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="mt-14 mb-5 font-display font-light text-ink text-[clamp(22px,2.6vw,28px)] scroll-mt-32"
      style={{ letterSpacing: '-0.015em', fontVariationSettings: '"SOFT" 40, "opsz" 48' }}
    >
      {children}
    </h2>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-ink2 text-[15px] md:text-base leading-relaxed">{children}</p>;
}

function UL({ children }: { children: ReactNode }) {
  return <ul className="mb-5 pl-5 list-disc marker:text-ink2/40 space-y-2 text-ink2 text-[15px] md:text-base leading-relaxed">{children}</ul>;
}

function B({ children }: { children: ReactNode }) {
  return <strong className="font-medium text-ink">{children}</strong>;
}

function Mail() {
  return <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline underline-offset-2 hover:opacity-70">{CONTACT_EMAIL}</a>;
}

function Phone() {
  return <a href={CONTACT_PHONE_HREF} className="text-ink underline underline-offset-2 hover:opacity-70 whitespace-nowrap">{CONTACT_PHONE}</a>;
}

function Privacy() {
  return <a href={PRIVACY_POLICY_PATH} className="text-ink underline underline-offset-2 hover:opacity-70">Privacy Policy</a>;
}

export default function Terms() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Terms and Conditions | Horizons Sandhills';
    const meta = document.querySelector('meta[name="description"]');
    const prevDescription = meta?.getAttribute('content') ?? null;
    meta?.setAttribute(
      'content',
      'Terms and Conditions for the Horizons Sandhills website, reservations and text messages, operated by Hideaway Inn SC LLC.'
    );
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    return () => {
      document.title = prevTitle;
      if (prevDescription !== null) meta?.setAttribute('content', prevDescription);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bone">
      <StickyHeader variant="page" />

      <main className="max-w-content mx-auto px-4 md:px-8 pt-40 pb-20 md:pb-28">
        <div className="max-w-text">
          <Link
            to="/"
            className="font-eyebrow text-ink2/60 hover:text-ink2 text-xs uppercase tracking-widest transition-colors"
          >
            ← Horizons Sandhills
          </Link>

          <h1
            className="mt-6 font-display font-light text-ink text-[clamp(32px,5vw,56px)]"
            style={{ letterSpacing: '-0.025em', fontVariationSettings: '"SOFT" 40, "opsz" 72' }}
          >
            Terms and Conditions
          </h1>
          <p className="mt-3 mb-10 font-eyebrow text-ink2/60 text-xs uppercase tracking-widest">
            Last updated: {TERMS_UPDATED}
          </p>

          <P>
            These Terms and Conditions apply to the website at https://sandhills.gohorizons.com, to reservations at <B>Horizons Sandhills</B>, 423 Woodmen Rd, Patrick, SC 29584, and to the text messages we send. Horizons Sandhills is operated by <B>Hideaway Inn SC LLC</B> (“Horizons,” “we,” “us”). By using our website, booking a stay or agreeing to receive our texts, you accept these terms.
          </P>

          <H2>1. Reservations</H2>
          <UL>
            <li>Reservations made on our website are handled by our booking system, Cloudbeds. The rate, payment, deposit and cancellation terms that apply to your stay are the ones shown when you book and in your confirmation.</li>
            <li>If you book through a third-party platform such as Airbnb or Booking.com, that platform’s terms and the policies shown in your listing also apply.</li>
            <li>Private events and whole-property bookings are confirmed by a separate written agreement, which takes priority over these terms where they differ.</li>
          </UL>

          <H2>2. Your Stay</H2>
          <UL>
            <li>Guests agree to follow the house rules we share before arrival and in our Guest Guide.</li>
            <li>The guest who makes the reservation is responsible for everyone in their group and for their visitors.</li>
          </UL>

          <H2 id="sms">3. Text Messages (SMS)</H2>
          <P>
            <B>Program.</B> Horizons Sandhills sends text messages from <Phone /> about your inquiries and reservations: booking confirmations, arrival and check-in details, updates during your stay, and replies to your questions. If you separately agree to marketing texts, we may also send occasional offers.
          </P>
          <P>
            <B>How you opt in.</B> You agree to receive texts when you give us your mobile number and consent on a booking or inquiry form, or when you text us first. Agreeing to marketing texts is not a condition of any purchase.
          </P>
          <UL>
            <li>Message frequency varies with your reservation and requests.</li>
            <li>Message and data rates may apply.</li>
            <li>Reply <B>STOP</B> to any message to opt out. We will send one message to confirm, and then no more texts unless you opt in again.</li>
            <li>Reply <B>HELP</B> for help, or contact us at <Mail /> or <Phone />.</li>
            <li>Carriers are not liable for delayed or undelivered messages.</li>
          </UL>
          <P>
            We do not sell or share your mobile number or text messaging consent with third parties or affiliates for their marketing or promotional purposes. See our <Privacy /> for how we handle your information.
          </P>

          <H2>4. Website Content</H2>
          <UL>
            <li>Some images on our website and in our materials are visualizations of how a space can be set up. Amenities, prices and availability may change.</li>
            <li>The text, photos and design of this website belong to Horizons Sandhills or are used with permission. Please do not copy them for commercial use without our written consent.</li>
          </UL>

          <H2>5. Privacy</H2>
          <P>Our <Privacy /> explains what personal information we collect and how we use it.</P>

          <H2>6. Governing Law</H2>
          <P>These terms are governed by the laws of the State of South Carolina.</P>

          <H2>7. Changes to These Terms</H2>
          <P>We may update these terms from time to time. We will post the new version on this page with a new “Last updated” date.</P>

          <H2>8. Contact Us</H2>
          <P>
            <B>Hideaway Inn SC LLC (Horizons Sandhills)</B><br />
            423 Woodmen Rd, Patrick, SC 29584<br />
            Email: <Mail /><br />
            Phone: <Phone />
          </P>
        </div>
      </main>

      <Footer compact />
      <BookingModal />
    </div>
  );
}
