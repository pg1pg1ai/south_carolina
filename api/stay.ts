// Guest stay page for Horizons Sandhills (/stay-test now, /stay and the app later).
//
//   GET  /api/stay?no=<booking number>&last=<last name>   lookup for the page
//   POST /api/stay   { bookings: [...] }   hourly copy pushed by the Zapier
//                    workflow "Sandhills stay sync", header x-stay-key
//
// Returns only what the page shows: first name, dates, nights, villa, guest count,
// status. Never email, phone, documents or payment details. A wrong number and a
// wrong last name get the same "not found" answer.
//
// Env (Vercel project south-carolina): STAY_SYNC_KEY (24+ chars, also stored in
// the Zapier "API by Zapier" connection) and BLOB_READ_WRITE_TOKEN (Blob store).
import { put, get } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

const PATH = 'stay/sandhills.json';
const hits = new Map<string, number[]>(); // best effort: 20 lookups / 10 min / IP

type Room = { roomName?: string; roomTypeName?: string; adults?: number | string; children?: number | string };
type Booking = { no: string; otaNo: string; guestName: string; start: string; end: string; status: string; rooms: Room[] };
type Db = { updated: string; bookings: Record<string, Booking>; aliases: Record<string, string> };

const cleanNo = (s: unknown) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const norm = (s: unknown) =>
  String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-zЀ-ӿ]/g, '');
const capName = (s: string) =>
  String(s || '').split(/(\s+|-)/).map((w) => (w && w === w.toLowerCase() ? w.charAt(0).toUpperCase() + w.slice(1) : w)).join('');
const nightsBetween = (a: string, b: string) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);

function tooMany(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 20;
}

function slim(r: any): Booking {
  const rooms = Array.isArray(r?.rooms) ? r.rooms : [];
  return {
    no: cleanNo(r?.reservationID),
    otaNo: cleanNo(r?.sourceReservationID || r?.thirdPartyIdentifier),
    guestName: String(r?.guestName ?? '').trim(),
    start: String(r?.reservationCheckIn ?? '').slice(0, 10),
    end: String(r?.reservationCheckOut ?? '').slice(0, 10),
    status: String(r?.status ?? ''),
    rooms: rooms.map((x: any) => ({ roomName: String(x?.roomName ?? ''), roomTypeName: String(x?.roomTypeName ?? ''), adults: x?.adults ?? 0, children: x?.children ?? 0 })),
  };
}

async function load(): Promise<Db | null> {
  const r: any = await get(PATH, { access: 'private', useCache: false } as any);
  if (!r || !r.stream) return null;
  return JSON.parse(await new Response(r.stream).text());
}

// "Sam Taylor" + "taylor" or "Mary Ann Lee Smith" + "lee smith" / "smith"
function lastNameMatches(guestName: string, last: string) {
  const want = norm(last);
  const words = String(guestName || '').trim().split(/\s+/);
  if (want.length < 2 || words.length < 2) return false;
  const rest = words.slice(1);
  return norm(rest.join('')) === want || norm(guestName).endsWith(want) || rest.some((w) => norm(w) === want);
}

function villaLabel(rooms: Room[]) {
  // Cloudbeds names rooms like "FOR(1)" with type "Forest Villa" -> "Forest Villa 1";
  // before a villa is assigned only the type is known -> "Forest Villa"
  const one = (x: Room) => {
    const name = String(x.roomName || '').trim(), type = String(x.roomTypeName || '').trim();
    const m = name.match(/^[A-Za-z]+\s*\((\d+)\)$/);
    if (m && type) return type + ' ' + m[1];
    return name || type;
  };
  // Cloudbeds auto-assigns every booking to FOR(1) and the team picks the real villa on
  // arrival, so numbers would send guests to the wrong door. Show the type only until the
  // team assigns real villas in Cloudbeds, then set SHOW_VILLA_NUMBERS=1 in Vercel.
  if (process.env.SHOW_VILLA_NUMBERS !== '1') {
    const type = String(rooms[0]?.roomTypeName || '').trim() || 'Forest Villa';
    return rooms.length > 1 ? rooms.length + ' ' + type + 's' : type;
  }
  const names = rooms.map(one).filter(Boolean);
  if (names.length <= 1) return names[0] || '';
  return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
}

function toPage(b: Booking) {
  if (/^(canceled|cancelled|no_show)$/.test(b.status)) return { status: 'cancelled' };
  const n = (v: unknown) => parseInt(String(v), 10) || 0;
  return {
    status: b.status,
    no: b.no,
    first: capName(String(b.guestName).split(/\s+/)[0] || ''),
    start: b.start,
    end: b.end,
    nights: nightsBetween(b.start, b.end),
    cabin: villaLabel(b.rooms), // empty until a villa is assigned
    rooms: b.rooms.length,
    adults: b.rooms.reduce((s, x) => s + n(x.adults), 0),
    children: b.rooms.reduce((s, x) => s + n(x.children), 0),
  };
}

async function sync(req: any, res: any) {
  // tolerate a pasted line break or a pasted "x-stay-key:" in front of the value
  const key = String(process.env.STAY_SYNC_KEY || '').trim().replace(/^x-stay-key:\s*/i, '');
  if (key.length < 24) return res.status(503).json({ error: 'not_configured' });
  const got = Buffer.from(String(req.headers['x-stay-key'] || '').trim());
  const want = Buffer.from(key);
  if (got.length !== want.length || !timingSafeEqual(got, want)) return res.status(401).json({ error: 'auth' });
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  const list = body && Array.isArray(body.bookings) ? body.bookings : null;
  if (!list) return res.status(400).json({ error: 'bookings' });
  if (list.length > 5000) return res.status(413).json({ error: 'too_many' });
  const bookings: Record<string, Booking> = {}, aliases: Record<string, string> = {};
  const day = /^\d{4}-\d{2}-\d{2}$/;
  for (const r of list) {
    const b = slim(r);
    if (!/^[A-Z0-9]{6,14}$/.test(b.no) || !day.test(b.start) || !day.test(b.end)) continue;
    bookings[b.no] = b;
    if (/^[A-Z0-9]{6,20}$/.test(b.otaNo) && b.otaNo !== b.no) aliases[b.otaNo] = b.no;
  }
  const db: Db = { updated: new Date().toISOString(), bookings, aliases };
  await put(PATH, JSON.stringify(db), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json' } as any);
  return res.status(200).json({ ok: true, saved: Object.keys(bookings).length });
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method === 'POST') return sync(req, res);
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return res.status(429).json({ error: 'slow_down' });

  const no = cleanNo(req.query.no);
  const last = String(req.query.last || '').trim();
  if (!/^[A-Z0-9]{6,20}$/.test(no) || last.length < 1 || last.length > 60) return res.status(404).json({ error: 'not_found' });

  let db: Db | null = null;
  try { db = await load(); } catch { db = null; }
  if (!db) return res.status(503).json({ error: 'not_configured' });
  const b = db.bookings[no] || (db.aliases && db.aliases[no] && db.bookings[db.aliases[no]]) || null;
  if (!b || !lastNameMatches(b.guestName, last)) return res.status(404).json({ error: 'not_found' });
  // show the number the guest typed (their Booking.com / Airbnb number if that is what they have)
  return res.status(200).json(Object.assign(toPage(b), b.no !== no ? { no } : {}));
}
