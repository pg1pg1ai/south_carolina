import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import StickyHeader from '../components/blocks/StickyHeader';
import Footer from '../components/blocks/Footer';
import BookingModal from '../components/blocks/BookingModal';
import { PRIVACY_POLICY_PATH } from './PrivacyPolicy';
import { TERMS_PATH } from './Terms';
import ConsentCheckbox, { CONSENT_RECORD } from '../components/primitives/ConsentCheckbox';
import SmsConsentCheckbox, { smsConsentRecord } from '../components/primitives/SmsConsentCheckbox';
import { sendInquiry } from '../lib/sendInquiry';

/** Dedicated SMS program page, required by the carrier review (10DLC) to show purpose, audience and opt-in. */
export const SMS_PATH = '/sms';
export const SMS_UPDATED = 'December 21, 2026';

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

const linkCls = 'text-ink underline underline-offset-2 hover:opacity-70';

const inputCls = 'w-full bg-boneWarm text-ink font-eyebrow font-light text-sm px-3 py-2.5 outline-none border border-divider focus:border-ink2';

/** The SMS opt-in form. Its direct link, /sms#opt-in-form, is the CTA URL for the SMS campaign registration. */
function OptInForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sms, setSms] = useState(false);
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) { setErr(true); setTimeout(() => setErr(false), 1200); return; }
    setSending(true); setFailed(false);
    const ok = await sendInquiry('sms-opt-in', { name: name.trim(), phone: phone.trim(), consent: CONSENT_RECORD, sms_consent: smsConsentRecord(sms, phone) });
    setSending(false);
    if (ok) setDone(true); else setFailed(true);
  }

  if (done) {
    return (
      <div className="border border-divider bg-boneWarm/60 p-6 md:p-8" role="status">
        <p className="font-display font-light text-ink text-2xl mb-2">Thank you.</p>
        <p className="text-ink2 text-[15px]">We have your details. {sms ? 'You can reply STOP to any text to unsubscribe.' : 'We will contact you by phone call or email.'}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="border border-divider bg-boneWarm/60 p-6 md:p-8">
      <div className="mb-4">
        <label htmlFor="sms-name" className="block font-eyebrow font-light text-ink2 mb-1 uppercase" style={{ fontSize: 10, letterSpacing: '0.18em' }}>Name</label>
        <input id="sms-name" className={inputCls} style={{ borderColor: err && !name.trim() ? '#B05329' : undefined }} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="First and last" />
      </div>
      <div className="mb-4">
        <label htmlFor="sms-phone" className="block font-eyebrow font-light text-ink2 mb-1 uppercase" style={{ fontSize: 10, letterSpacing: '0.18em' }}>Mobile phone number</label>
        <input id="sms-phone" type="tel" className={inputCls} style={{ borderColor: err && !phone.trim() ? '#B05329' : undefined }} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="+1 (___) ___-____" />
      </div>
      <SmsConsentCheckbox id="sms-optin-sms" checked={sms} onChange={setSms} />
      <ConsentCheckbox id="sms-optin-consent" checked={consent} onChange={setConsent} err={err} />
      {failed && <p className="mb-3 text-[13px]" style={{ color: '#B05329' }}>Sorry, that didn't go through. Please try again.</p>}
      <button type="submit" disabled={sending} className="w-full font-eyebrow font-light text-white bg-signal hover:brightness-110 uppercase py-3.5 disabled:opacity-60" style={{ fontSize: 12, letterSpacing: '0.2em' }}>
        {sending ? 'Sending…' : 'Submit'}
      </button>
    </form>
  );
}

export default function SmsTerms() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Text Messages (SMS) | Horizons Sandhills';
    const meta = document.querySelector('meta[name="description"]');
    const prevDescription = meta?.getAttribute('content') ?? null;
    meta?.setAttribute(
      'content',
      'How and why Horizons Sandhills sends text messages: inquiry replies, booking confirmations, stay information and customer support. Opt in, STOP and HELP.'
    );
    if (window.location.hash) {
      setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 50);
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
          <Link to="/" className="font-eyebrow text-ink2/60 hover:text-ink2 text-xs uppercase tracking-widest transition-colors">
            ← Horizons Sandhills
          </Link>

          <h1
            className="mt-6 font-display font-light text-ink text-[clamp(32px,5vw,56px)]"
            style={{ letterSpacing: '-0.025em', fontVariationSettings: '"SOFT" 40, "opsz" 72' }}
          >
            Text Messages (SMS)
          </h1>
          <p className="mt-3 mb-10 font-eyebrow text-ink2/60 text-xs uppercase tracking-widest">
            Last updated: {SMS_UPDATED}
          </p>

          <P>
            Horizons Getaways sends text messages for <B>Horizons Sandhills</B>, 423 Woodmen Rd, Patrick, SC 29584, operated by <B>Hideaway Inn SC LLC</B>. Texts come from <a href={CONTACT_PHONE_HREF} className={`${linkCls} whitespace-nowrap`}>{CONTACT_PHONE}</a>.
          </P>

          <H2>Who we text</H2>
          <P>
            Only people who opt in: guests and prospective guests who tick the optional SMS box on one of our website forms, or who text us first. We never text numbers bought or collected from anywhere else.
          </P>

          <H2>Why we text</H2>
          <P>Our texts are about your own inquiry or stay. They include:</P>
          <UL>
            <li><B>Replies to your inquiries</B>, such as availability, quotes and event planning.</li>
            <li><B>Reservation messages</B>, such as booking confirmations and changes.</li>
            <li><B>Stay information</B>, such as arrival and check-in details, directions and updates during your stay.</li>
            <li><B>Customer support</B>, such as answers to your questions before, during and after your stay.</li>
          </UL>
          <P>We do not send marketing or promotional texts.</P>

          <H2 id="opt-in">How you opt in</H2>
          <P>
            Under the phone number field on our forms there is a separate checkbox for text messages. It is optional, unchecked by default and never pre-selected. You can send any form without ticking it. Next to the checkbox it says:
          </P>
          <blockquote className="mb-5 border-l-2 border-ink2/20 pl-4 text-ink2 text-[15px] md:text-base leading-relaxed italic">
            “I agree to receive SMS messages from Horizons Getaways regarding my inquiries, reservations, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance. Consent is not a condition of purchase.”
          </blockquote>
          <P>When you tick it, we record the fact of your consent, the date and time, the page and the phone number you entered.</P>

          <H2 id="opt-in-form">SMS opt-in form</H2>
          <P>Leave your mobile number to hear from our team. The SMS consent checkbox below is optional and unchecked by default (not pre-selected). You can submit the form without ticking it.</P>
          <OptInForm />

          <H2>Frequency, cost and opting out</H2>
          <UL>
            <li>Message frequency varies with your inquiry and reservation.</li>
            <li>Message and data rates may apply.</li>
            <li>Reply <B>STOP</B> to any message to unsubscribe. We will send one message to confirm, and then no more texts unless you opt in again.</li>
            <li>Reply <B>HELP</B> for assistance, or contact us at <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>{CONTACT_EMAIL}</a> or <a href={CONTACT_PHONE_HREF} className={`${linkCls} whitespace-nowrap`}>{CONTACT_PHONE}</a>.</li>
            <li>Consent to receive texts is not a condition of any purchase.</li>
            <li>Carriers are not liable for delayed or undelivered messages.</li>
          </UL>

          <H2>Your privacy</H2>
          <P>
            We do not sell or share your mobile number or text messaging consent with third parties or affiliates for their marketing or promotional purposes. Read our <a href={PRIVACY_POLICY_PATH} className={linkCls}>Privacy Policy</a> and our <a href={TERMS_PATH} className={linkCls}>Terms and Conditions</a>.
          </P>
        </div>
      </main>

      <Footer />
      <BookingModal />
    </div>
  );
}
