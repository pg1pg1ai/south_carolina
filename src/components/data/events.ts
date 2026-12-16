/**
 * /events — full-property private events landing page.
 * Copy follows the team brief (Google Doc "Horizons Sandhills - Events page", Nov 2026) with the owner's
 * answers of 2026-11-18 updated with Diana's details of 2026-12-15: 100% at booking, Guest House +$730/night,
 * 32 guests included, from $100 per extra guest up to 200, day events $1,470/$1,890, replies 10 AM to 7 PM Eastern
 * the Stage pavilion is not featured here. 2026-11-19: tax is added at checkout (Cloudbeds), no minimum stay;
 * nights follow the villa rates (6 x $295 weeknights, 6 x $365 Fri/Sat); day events
 * (no overnight stays) are the nightly rate less $50 per unit not cleaned: 6 villas + the Guest House.
 */

export const EVENT_TYPES = [
  'Corporate Retreat',
  'Wedding',
  'Family Reunion',
  'Wellness or Faith Retreat',
  'Birthday',
  'Bachelor or Bachelorette',
  'Private Celebration',
  'Other',
] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const NIGHTLY_RATE = 1770; // weeknight: 6 Forest Villas x $295
export const WEEKEND_RATE = 2190; // Friday and Saturday nights: 6 x $365
export const DEPOSIT = '100%'; // Diana 2026-12-15: paid in full at booking, regular cancellation policy
export const GUEST_HOUSE_RATE = 730; // per night, +8 guests, not included in the villa price (Diana 2026-12-15)
export const INCLUDED_GUESTS = 32; // guests included in the price
export const EXTRA_GUEST_FROM = 100; // from $100 per guest above 32, whole event (overnight, day-only or RV)
export const MAX_GUESTS = 200;
export const REPLY_HOURS = '10 AM to 7 PM Eastern';
/** Day event rates confirmed by Diana 2026-12-15. */
export const DAY_RATE = 1470; // weekdays
export const DAY_RATE_WEEKEND = 1890; // Fri/Sat
export const DAY_HOURS = '10 am to 10 pm';

export const eventsSeo = {
  title: 'Private Events & Full-Property Buyouts | Horizons Sandhills',
  description:
    'Book all of Horizons Sandhills for your retreat, wedding or celebration: 126 private acres, an 18-acre lake, two indoor event spaces and room for 32 overnight (100 with RVs). From $1,770 per night.',
};

export const hero = {
  eyebrow: 'Private events at Horizons Sandhills',
  lines: ['The Whole', 'Property Becomes'],
  accent: 'the Event.',
  sub: 'Retreats, celebrations and gatherings with the entire property to yourselves.',
  image: '/images/segments/heroes/birthday.webp',
};

export const facts = [
  { value: 126, label: 'Private acres' },
  { value: 18, label: 'Acres of private lake' },
  { value: 200, label: 'Day guests' },
  { text: '32/100', label: 'Overnight / with RVs' },
  { value: 2, label: 'Indoor spaces' },
  { text: '$1,770', label: 'From, per night' },
] as const;

export const occasions = ['Corporate Retreats', 'Weddings', 'Family Reunions', 'Wellness & Faith Retreats', 'Birthday Weekends', 'Bachelor & Bachelorette', 'Private Celebrations'];

export const why = [
  { title: 'The property is yours.', body: 'The entire retreat is reserved for your group. No other guests, no shared spaces.' },
  { title: 'No neighbors. No noise curfew.', body: '126 private acres, no noise restrictions for groups.' },
  { title: 'Venue, stay and play.', body: 'Event spaces, villas, sauna and lake within walking distance.' },
  { title: 'On-site manager, 24/7.', body: 'Here around the clock, from arrival to checkout.' },
];

/** Five-star Google reviews supplied by the client (Oct 2026), wording verbatim — same source as GoogleReviewsWidget. */
export const reviews = [
  { name: 'Nadine C.', quote: 'Two colleagues and I booked a villa at Horizons Sandhills for our business planning retreat and it was the perfect place!' },
  { name: 'Amanda R.', quote: 'Had a wonderful weekend retreat with our family for a sweet glamping experience. All the nature none of the hassle!' },
  { name: 'Chelsea M.', quote: 'I don’t think I realized how much I needed a getaway like this until we arrived at Horizons Sandhills.' },
];

/** Event-format cards. `type` preselects the request form. The wedding card uses a lake photo until the
 *  team supplies a wedding shot. */
export const formats: { type: EventType; title: string; body: string; image: string }[] = [
  { type: 'Birthday', title: 'Birthday Weekends', body: 'Your celebration. Your timeline.', image: '/images/sandhills/events/birthday-deck-cake.webp' },
  { type: 'Corporate Retreat', title: 'Corporate Retreats', body: 'The team connects with no one watching.', image: '/images/sandhills/events/corporate-cornhole.webp' },
  { type: 'Wedding', title: 'Weddings', body: 'Say your vows by the water. Celebrate under the stars.', image: '/images/sandhills/events/wedding-lake-ceremony.webp' },
  { type: 'Family Reunion', title: 'Family Reunions', body: 'Every generation, finally under one roof.', image: '/images/sandhills/events/family-reunion-fire.webp' },
  { type: 'Wellness or Faith Retreat', title: 'Wellness & Faith Retreats', body: 'Space to slow down, with nothing pulling you back.', image: '/images/b2b/wellness-retreats.webp' },
  { type: 'Bachelor or Bachelorette', title: 'Bachelor & Bachelorette', body: 'Your crew, your rules, complete privacy.', image: '/images/sandhills/events/bachelor-lake.webp' },
  { type: 'Private Celebration', title: 'Private Celebrations', body: 'Enjoy the moment without sharing the space.', image: '/images/sandhills/events/deck-celebration.webp' },
];

/**
 * Estate map spots. `pins` are ids from guideData.mapPins (positions as % of property-map.webp);
 * the Event Hall is the guide's "Kitchen & dining area", the Lounge its "Fireplace lounge deck"
 * (confirmed by the owner, 2026-11-18). Several pins (villas) are averaged into one marker.
 */
export const spaces = [
  { key: 'hall', pins: ['kitchen-dining'], cat: 'Indoor', title: 'The Event Hall', cap: 'Up to 70 guests', body: 'Our largest indoor space, with a professional kitchen and restroom. For dinners, workshops, presentations and dance floors.' },
  { key: 'lounge', pins: ['fireplace-lounge-deck'], cat: 'Indoor', title: 'The Lounge', cap: 'Up to 30 guests', body: 'A smaller indoor space with a restroom, fireplace lounge and a deck with grills. For breakout sessions, welcome drinks and cozy evenings.' },
  { key: 'gazebo', pins: ['gazebo'], cat: 'Outdoor', title: 'The Lakeside Gazebo', cap: 'Up to 10 guests', body: 'Shaded seating right by the 18-acre lake. For ceremonies, toasts, morning practice and golden-hour photos.' },
  { key: 'dock', pins: ['dock'], cat: 'Outdoor', title: 'The Dock & Lake', cap: 'Swimming, kayaks, paddleboards', body: 'Water bikes too. For group activities and the lake days everyone remembers.' },
  { key: 'fields', pins: ['beach-sports-courts'], cat: 'Outdoor', title: 'The Fields', cap: 'Open lawn and sports fields', body: 'Beach volleyball, beach soccer, beach tennis and open space. For team games, tournaments and large outdoor setups.' },
  { key: 'villas', pins: ['forest-villa-1', 'forest-villa-2', 'forest-villa-3', 'forest-villa-4', 'forest-villa-5', 'forest-villa-6'], cat: 'Stay', title: '6 Forest Villas', cap: 'Up to 4 guests each', body: 'King bed and sofa bed, Brooklinen linens, a SMEG and Nespresso kitchen, a private deck with a Weber grill, cornhole, and e-bikes at the door.' },
  { key: 'house', pins: ['guest-house-1'], cat: 'Stay', title: 'The Guest House', cap: 'Up to 8 guests', body: 'Room for the organizers, the family elders or the people who want to stay up talking.' },
  { key: 'rv', pins: ['rv-hookups'], cat: 'Stay', title: '16 RV Hookups', cap: 'Up to 100 guests overnight', body: "Bringing a bigger group? We'll recommend a reliable RV vendor to keep everyone on-site." },
  { key: 'sauna', pins: ['sauna'], cat: 'Included', title: 'Sauna & Cold Plunge', cap: 'Groups of six', body: 'Heated to 194°F, right on the water. Take turns, then cool off in the lake.' },
] as const;

/** The map shows only the developed part of the aerial: this % box of property-map.webp. */
export const MAP_CROP = { x0: 30, y0: 38, x1: 86, y1: 100 };

export const activities = [
  { image: '/images/sandhills/events/lake-sunset-dock.webp', title: 'The Lake', body: '18 acres for swimming, fishing, kayaks, paddleboards and water bikes.', size: 'wide', soon: false },
  { image: '/images/sandhills/events/big-deck-evening.webp', title: 'The Big Deck', body: 'A large deck with a stone fireplace for dinners, toasts and late evenings.', size: '', soon: false },
  { image: '/images/sandhills/events/stage-pavilion-a1.webp', title: 'The Stage', body: 'An outdoor stage for ceremonies, speeches and live music.', size: '', soon: true },
  { image: '/images/sandhills/events/fields-volley-golden.webp', title: 'Fields & Games', body: 'Beach volleyball, beach soccer, beach tennis, badminton, table tennis and cornhole.', size: '', soon: false },
  { image: '/images/sandhills/events/water-bikes.webp', title: 'Water Bikes & Paddleboards', body: 'Out on the lake at golden hour, no experience needed.', size: '', soon: false },
  { image: '/images/experience/01-sauna.webp', title: 'Wood-Fired Sauna & Cold Plunge', body: 'Heated to 194°F, right on the water. Take turns in groups of six, then cool off in the lake.', size: 'wide', soon: false },
  { image: '/images/sandhills/events/firepit-villa.webp', title: 'Firepit Evenings', body: 'BBQ on the grill deck, a fire, and the night sky.', size: 'wide', soon: false },
  { image: '/images/sandhills/twelve_miles.webp', title: 'Trails & E-Bikes', body: '12 miles of trails through the forest.', size: '', soon: false },
  { image: '/images/experience/honey-from-the-land.webp', title: 'Hive Walks', body: 'Meet our bees and taste the honey from our own hives. By prior notice.', size: '', soon: false },
] as const;

export const villaGallery = [
  { image: '/images/sandhills/events/villa-golden-hour.webp', alt: 'A Forest Villa at golden hour with its firepit' },
  { image: '/images/sandhills/events/villa-bedroom.webp', alt: 'King bed with Brooklinen linens' },
  { image: '/images/sandhills/events/villa-kitchen.webp', alt: 'Kitchen with island seating' },
  { image: '/images/sandhills/events/villa-deck.webp', alt: 'Private deck with a table for two, the lake through the pines' },
  { image: '/images/sandhills/events/villa-bath.webp', alt: 'Bathroom with a lit mirror' },
] as const;

export const villaFacts = [
  { k: '6', v: 'Forest Villas' },
  { k: '24', v: 'guests in the villas' },
  { k: '+8', v: 'in the Guest House' },
  { k: '16', v: 'RV hookups' },
] as const;

export const steps = [
  { title: 'Tell us about your event.', body: 'Dates, number of guests, the occasion. In a couple of words, no commitment.' },
  { title: 'Talk to our team.', body: 'We call or message you within an hour (10 AM to 7 PM Eastern) to understand what you need.' },
  { title: 'Get your proposal.', body: "A clear quote for your dates, guest count, and the spaces you'll use." },
  { title: 'Lock in your dates.', body: 'Pay at booking and the dates are all yours. Our regular cancellation policy applies.' },
];

export const included = ['All 6 Forest Villas, 24 guests overnight', 'The Event Hall and the Lounge', 'The lake, dock and fields', 'Sauna and cold plunge', '20+ complimentary activities'];

export const faq = [
  { q: 'How do I book the whole property?', a: 'Reserve all 6 Forest Villas and the property is yours during your dates. Group bookings are available year-round through our website or team: +1 (754) 667-9090.' },
  { q: 'How many guests can you host?', a: 'Up to 200 guests for day events and 32 overnight in our Villas and Guest House. With our 16 RV hookups, up to 100 guests can stay overnight.' },
  { q: 'What is included in the price?', a: 'All 6 Forest Villas (24 guests overnight), both indoor event spaces, the grounds, the lake and 20+ complimentary activities, for up to 32 guests. Weeknights are $1,770 and Friday or Saturday nights $2,190, with tax added at checkout. There is no minimum stay. The Guest House is available for $730 per night and sleeps 8 more. Above 32 guests, it is from $100 per additional person for the whole event, up to 200 guests. Day events without overnight stays start at $1,470, from 10 am to 10 pm.' },
  { q: 'Do you have indoor event spaces?', a: 'Yes, two. One for up to 70 guests with a professional kitchen and restroom, and one for up to 30 guests with a restroom, fireplace lounge and grill deck.' },
  { q: 'Are there noise restrictions?', a: 'No. Horizons Sandhills has no neighbors and no noise restrictions for group reservations.' },
  { q: 'Is there someone on-site during our event?', a: 'Yes. Our property manager is on site 24/7.' },
  { q: 'What happens if it rains?', a: 'Every outdoor plan has an indoor backup: two indoor spaces are on the same property.' },
  { q: 'Can we bring our own caterer and vendors (decor, DJ, photographer)?', a: 'Yes, Horizons Sandhills accepts outside vendors.' },
  { q: 'Can we bring our own alcohol?', a: 'Yes, you can bring your own alcohol.' },
  { q: 'Do we need event insurance?', a: 'You would need event insurance dependent on the type of your event.' },
  { q: 'How do payment and cancellations work?', a: `Full payment at booking locks in your dates. Cancellation is free up to 7 days before the event. Cancelling between 4 and 7 days before arrival qualifies for a 50% refund. Cancellations less than 4 days before arrival are non-refundable, including taxes and fees.` },
  { q: 'Can we book just the event space, without staying overnight?', a: 'Yes. A day event gives you the whole property from 10 am to 10 pm for $1,470 on weekdays or $1,890 on a Friday or Saturday, plus tax, for up to 32 guests. Above 32 guests it is from $100 per additional person, up to 200. The villas and the Guest House stay closed, which is why it costs less than a night.' },
  { q: 'What time is check-in?', a: 'Check-in is at 2 PM, and check-out is at 12 PM the following day. Early or late check-ins and check-outs can be accommodated with prior notice, subject to fees.' },
  { q: 'Can we bring pets?', a: 'Yes. Up to 3 pets per accommodation, $50 pet fee per stay. Pets stay leashed in common areas.' },
];
