import { PRIVACY_POLICY_PATH } from '../../pages/PrivacyPolicy';

// Paths kept as literals so the forms don't pull the Terms or SMS pages into their bundle.
const TERMS_PATH = '/terms';
const SMS_PATH = '/sms';

/** Exact wording required for SMS (10DLC) registration. Don't edit without re-checking with the phone provider. */
export const SMS_CONSENT_TEXT =
  'I agree to receive SMS messages from Horizons Getaways regarding my inquiries, reservations, and customer support. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance. Consent is not a condition of purchase.';

/**
 * The value each form sends with a submission, so every lead email is a record of
 * whether SMS consent was given, when (client time in ISO + Eastern), on which page, and for which number.
 * The server adds its own received-at timestamp as well.
 */
export function smsConsentRecord(checked: boolean, phone: string): string {
  if (!checked) return 'No (SMS box not ticked)';
  const now = new Date();
  const eastern = now.toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'long' });
  const page = typeof window !== 'undefined' ? window.location.pathname : '';
  return `Yes. Ticked the SMS box on ${eastern} (${now.toISOString()}) on page ${page} for number ${phone.trim()}. Text shown: "${SMS_CONSENT_TEXT}"`;
}

const linkCls = 'text-ink underline underline-offset-2 hover:opacity-70';

/**
 * Optional, unticked-by-default SMS consent box. Sits directly under the phone field of every form.
 * Never required: forms must submit with it unticked.
 */
export default function SmsConsentCheckbox({
  id, checked, onChange, tone = 'light',
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  tone?: 'light' | 'dark';
}) {
  const text = tone === 'dark' ? 'text-linen/70' : 'text-ink2';
  const link = tone === 'dark' ? 'text-linen underline underline-offset-2 hover:opacity-70' : linkCls;
  return (
    <div className="mb-4 -mt-1">
      <label htmlFor={id} className={`flex items-start gap-2.5 cursor-pointer font-eyebrow font-light ${text}`} style={{ fontSize: 11.5, lineHeight: 1.5, letterSpacing: '0.01em' }}>
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-[2px] h-4 w-4 shrink-0 cursor-pointer accent-signal"
        />
        <span>
          {SMS_CONSENT_TEXT}{' '}
          <a href={PRIVACY_POLICY_PATH} target="_blank" rel="noopener noreferrer" className={link}>Privacy Policy</a>
          {' · '}
          <a href={TERMS_PATH} target="_blank" rel="noopener noreferrer" className={link}>Terms &amp; Conditions</a>
          {' · '}
          <a href={SMS_PATH} target="_blank" rel="noopener noreferrer" className={link}>SMS details</a>
        </span>
      </label>
    </div>
  );
}
