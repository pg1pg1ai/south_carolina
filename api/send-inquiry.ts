// Vercel serverless function (Node runtime, auto-detected from /api).
// Receives a lead-form submission from the site and emails it via Resend.
// Env vars (Vercel project settings, server-side only — no VITE_ prefix,
// they must never reach the browser bundle):
//   RESEND_API_KEY   — from resend.com (required)
//   INQUIRY_TO_EMAIL — optional override; comma-separated for several recipients
//   INQUIRY_FROM_EMAIL — optional sender override (must be on a domain verified in Resend)

// Every submission goes to both inboxes at once (one Resend call, multiple
// recipients — each address gets its own copy).
// Sandhills sends from its own gohorizons.com address, never the Georgian .ge domain.
// gohorizons.com is verified in the main Horizons Resend account; RESEND_API_KEY must be a key from that account.
const DEFAULT_FROM = 'Horizons Sandhills Website <inquiries@gohorizons.com>';

const DEFAULT_TO_EMAILS = ['hello@gohorizons.com', 'aiartificial.horizons@gmail.com'];

const FORM_LABELS: Record<string, string> = {
  'private-event': 'Private Event Inquiry',
  'event-request': 'Full-Property Event Request (/events)',
  'booking-interest': 'Booking Interest',
  'corporate-quote': 'Corporate Quotation Request',
  'question': 'Website Question',
  'labor-day-offer': 'Labor Day Offer',
  'landing-request': 'Landing Page Request',
  'sms-opt-in': 'SMS Opt-in Form (/sms)',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const override = process.env.INQUIRY_TO_EMAIL;
  const toEmails = override
    ? override.split(',').map((s) => s.trim()).filter(Boolean)
    : DEFAULT_TO_EMAILS;
  if (!apiKey) {
    res.status(500).json({ error: 'Inquiry email is not configured' });
    return;
  }

  const body = req.body ?? {};
  const { formType, ...fields } = body as { formType?: string; [key: string]: unknown };

  const receivedAt = new Date();
  const entries = Object.entries({
    ...fields,
    received_at: `${receivedAt.toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'long' })} (${receivedAt.toISOString()})`,
  }).filter(([, v]) => v !== undefined && v !== '');
  if (entries.length <= 1) { // only received_at
    res.status(400).json({ error: 'Empty submission' });
    return;
  }

  const title = FORM_LABELS[formType ?? ''] ?? 'Website Inquiry';
  const rows = entries
    .map(([key, value]) => `<tr><td style="padding:4px 12px 4px 0;color:#5A5650;text-transform:capitalize">${escapeHtml(key)}</td><td style="padding:4px 0;color:#1F2420">${escapeHtml(String(value))}</td></tr>`)
    .join('');

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL || DEFAULT_FROM,
        to: toEmails,
        subject: `${title} — Horizons Sandhills`,
        html: `<h2>${escapeHtml(title)}</h2><table>${rows}</table>`,
      }),
    });

    if (!resendRes.ok) {
      const detail = await resendRes.text();
      res.status(502).json({ error: 'Failed to send email', detail });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'Unexpected error', detail: String(e) });
  }
}
