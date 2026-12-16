import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import StickyHeader from '../components/blocks/StickyHeader';
import Footer from '../components/blocks/Footer';
import BookingModal from '../components/blocks/BookingModal';
import { PRIVACY_POLICY_PATH } from './PrivacyPolicy';

export const TERMS_PATH = '/terms';
export const TERMS_UPDATED = 'December 16, 2026'; // keep in step with ConsentCheckbox.tsx

const CONTACT_EMAIL = 'hello@gohorizons.com';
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

          <H2 id="booking">1. Reservations and Payment</H2>
          <UL>
            <li>Reservations made on our website are handled by our booking system, Cloudbeds. Full payment is taken at booking. Taxes are added at checkout.</li>
            <li>The rate and terms shown when you book and in your confirmation apply to your stay. If anything there differs from this page, your confirmation takes priority.</li>
            <li>If you book through a third-party platform such as Airbnb or Booking.com, that platform’s terms and the policies shown in your listing apply instead.</li>
          </UL>

          <H2 id="cancellation">2. Cancellations</H2>
          <UL>
            <li>Cancel 7 or more days before arrival for a full refund.</li>
            <li>Cancel between 4 and 7 days before arrival for a 50% refund.</li>
            <li>Cancellations less than 4 days before arrival are non-refundable, including taxes and fees.</li>
          </UL>

          <H2 id="stay">3. Your Stay</H2>
          <UL>
            <li>Check-in is at 2 PM and check-out is at 12 PM. Early check-in or late check-out can be arranged with prior notice, subject to fees.</li>
            <li>A $200 refundable security deposit is held for each stay and returned within 5 to 10 business days after check-out if no damage is found.</li>
            <li>Pets are welcome: up to 3 per accommodation, with a $50 pet fee per stay. Pets stay leashed in common areas.</li>
            <li>Quiet hours for regular stays are 10 PM to 8 AM. Groups who book the whole property set their own hours.</li>
            <li>Smoking and vaping are not permitted indoors anywhere on the property. A $350 fine applies per violation.</li>
            <li>Guests agree to follow the house rules we share before arrival and in our Guest Guide.</li>
            <li>The guest who makes the reservation is responsible for everyone in their group, for their visitors and for any damage to the property during the stay.</li>
          </UL>

          <H2 id="events">4. Private Events and Whole-Property Bookings</H2>
          <UL>
            <li>A whole-property booking includes all 6 Forest Villas (24 guests overnight), both indoor event spaces, the grounds, the lake and our complimentary activities, for up to 32 guests.</li>
            <li>The Guest House can be added for $730 per night and sleeps 8 more guests.</li>
            <li>Above 32 guests, a fee from $100 per additional person applies for the whole event, whether they stay overnight, come for the event only or arrive by RV. Events can host up to 200 guests.</li>
            <li>Day events run from 10 AM to 10 PM. The villas and the Guest House stay closed.</li>
            <li>Event bookings are paid in full at booking, and the cancellation terms in section 2 apply. Event insurance may be required depending on the type of event.</li>
            <li>The details of each event are confirmed in writing by our team. That written confirmation takes priority over these terms where they differ.</li>
          </UL>

          <H2 id="sms">5. Text Messages (SMS)</H2>
          <P>
            <B>Program.</B> Horizons Sandhills sends text messages from <Phone /> about your inquiries, reservations and customer support: replies to your questions, booking confirmations, arrival and check-in details, and updates during your stay. We do not send marketing texts. Full details are on our <a href="/sms" className="text-ink underline underline-offset-2 hover:opacity-70">Text Messages (SMS)</a> page.
          </P>
          <P>
            <B>How you opt in.</B> You agree to receive texts only when you tick the optional SMS checkbox under the phone number field on one of our forms, or when you text us first. The checkbox is never ticked for you, and you can send any form without it. Consent is not a condition of any purchase.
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

          <H2>6. Website Content</H2>
          <UL>
            <li>Some images on our website and in our materials are visualizations of how a space can be set up. Amenities, prices and availability may change.</li>
            <li>The text, photos and design of this website belong to Horizons Sandhills or are used with permission. Please do not copy them for commercial use without our written consent.</li>
          </UL>

          <H2>7. Privacy</H2>
          <P>Our <Privacy /> explains what personal information we collect and how we use it.</P>

          <H2>8. Governing Law</H2>
          <P>These terms are governed by the laws of the State of South Carolina.</P>

          <H2>9. Changes to These Terms</H2>
          <P>We may update these terms from time to time. We will post the new version on this page with a new “Last updated” date.</P>

          <H2>10. Contact Us</H2>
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
