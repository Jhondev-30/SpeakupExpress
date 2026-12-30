export type EventStatus = 'live' | 'upcoming' | 'tba' | 'past';

export type EventCategory = 'Finance' | 'Leadership' | 'Mindset' | 'Health' | 'Faith';

export interface EventSession {
  title: string;
  description: string;
}

export interface SpeakUpEvent {
  slug: string;
  title: string;
  shortTitle: string;
  category: EventCategory;
  /**
   * Event lifecycle state:
   * - 'live': Happening right now (auto-displays Live Now banner + join link)
   * - 'upcoming': Confirmed future date (requires startDateIso for Event Rich Results)
   * - 'tba': Recurring Virtual Summit track awaiting next confirmed date (emits valid EventSeries JSON-LD)
   * - 'past': Completed edition kept live for evergreen SEO, recap, and optional replay
   */
  status: EventStatus;
  statusLabel: string;
  scheduleLabel: string;
  /** Confirm ISO-8601 date with timezone offset (e.g. "2026-06-18T18:00:00-04:00") to unlock Google Event Rich Results */
  startDateIso?: string;
  /** Optional ISO-8601 end date with timezone offset */
  endDateIso?: string;
  /** Human-readable date + timezone displayed inside <time> when scheduled (e.g. "Jun 18, 2026 · 6:00 PM EDT") */
  dateDisplay?: string;
  durationLabel: string;
  formatLabel: string;
  poster: string;
  posterAlt: string;
  tagline: string;
  summary: string;
  whoShouldAttend: string[];
  keyTakeaways: string[];
  agenda: EventSession[];
  /** Slugs matching indexable speakers in web/src/data/speakers.ts */
  featuredSpeakerSlugs: string[];
  /** Ready-to-wire Eventbrite fields (populate when Eventbrite API/events go live) */
  eventbriteId?: string | null;
  eventbriteUrl?: string | null;
  /** Optional replay/recording URL for past editions (Stage 2) */
  replayUrl?: string | null;
  checkoutMode: 'eventbrite' | 'waitlist';
  /** Set numeric USD price only when confirmed (0 for free tickets); omit/null while TBA */
  priceUsd?: number | null;
  priceLabel: string;
}

export const speakUpEvents: SpeakUpEvent[] = [
  {
    slug: 'finance-virtual-summit',
    title: 'Finance Virtual Summit',
    shortTitle: 'Finance',
    category: 'Finance',
    status: 'tba',
    statusLabel: 'Next Date TBA',
    scheduleLabel: 'Online · Date Announced via Eventbrite',
    durationLabel: 'Live Talk & Open Q&A',
    formatLabel: 'Online Virtual Summit',
    poster: '/images/events/finance.webp',
    posterAlt: 'SpeakUp Virtual Summit Finance poster with glowing emerald ascending bars on dark textured background',
    tagline: 'Financial independence, investing education, and practical wealth frameworks from founders and operators.',
    summary:
      'A SpeakUp Express online summit featuring represented finance founders and investment educators sharing real frameworks on financial autonomy, trading discipline, and sustainable wealth building, followed by open audience Q&A.',
    whoShouldAttend: [
      'Founders and business owners exploring structured financial strategies beyond day-to-day operations',
      'Physicians, engineers, and professionals pursuing greater time freedom and financial autonomy',
      'Event organizers and podcast hosts looking to preview SpeakUp Express finance speakers live',
    ],
    keyTakeaways: [
      'Hear live signature topics from SpeakUp Express finance speakers in real time',
      'Explore practical, skill-based approaches to investing and financial prudence',
      'Ask direct questions during open Q&A and connect with speakers and attendees',
    ],
    agenda: [
      {
        title: 'Live Keynote Talks',
        description:
          'Featured finance founders and educators present their core frameworks on financial independence, precision investing, and sustainable performance.',
      },
      {
        title: 'Open Audience Q&A',
        description:
          'Attendees and event organizers bring live questions directly to the speakers in an unscripted room.',
      },
      {
        title: 'Networking & Direct Introductions',
        description:
          'Connect with featured voices, founders, and event hosts inside the SpeakUp Express community.',
      },
    ],
    featuredSpeakerSlugs: ['philip-jayhawk-chan', 'brandon-pitts'],
    eventbriteId: null,
    eventbriteUrl: null,
    replayUrl: null,
    checkoutMode: 'waitlist',
    priceUsd: null,
    priceLabel: 'Registration via Eventbrite',
  },
  {
    slug: 'leadership-virtual-summit',
    title: 'Leadership Virtual Summit',
    shortTitle: 'Leadership',
    category: 'Leadership',
    status: 'tba',
    statusLabel: 'Next Date TBA',
    scheduleLabel: 'Online · Date Announced via Eventbrite',
    durationLabel: 'Live Talk & Open Q&A',
    formatLabel: 'Online Virtual Summit',
    poster: '/images/events/leadership.webp',
    posterAlt: 'SpeakUp Virtual Summit Leadership poster with glowing cyan stepped summit on dark textured background',
    tagline: 'Organizational culture, transformational change, and executive leadership in action.',
    summary:
      'A SpeakUp Express online summit showcasing leadership speakers and advisors on organizational culture, leading through complexity, and challenging assumptions, paired with live executive Q&A.',
    whoShouldAttend: [
      'CEOs, founders, and senior executives responsible for company culture and long-term strategy',
      'Conference planners, HR teams, and podcast hosts evaluating leadership keynote speakers live',
      'Leaders navigating organizational transformation and high-stakes decisions',
    ],
    keyTakeaways: [
      'Hear how experienced leaders connect behavioral science, culture, and operational systems',
      'Explore nonconformist leadership perspectives for navigating complexity and change',
      'See SpeakUp Express leadership speakers command a live room before inviting them to your stage',
    ],
    agenda: [
      {
        title: 'Live Leadership Talks',
        description:
          'Featured speakers share real-world stories on culture turnarounds, leading from the inside out, and independent executive judgment.',
      },
      {
        title: 'Open Audience Q&A',
        description:
          'Bring leadership and culture questions directly to the speakers during the live floor session.',
      },
      {
        title: 'Organizer & Founder Introductions',
        description:
          'Meet the speakers behind the message and follow their work beyond a single session.',
      },
    ],
    featuredSpeakerSlugs: ['dr-phillip-meade', 'nick-rogers'],
    eventbriteId: null,
    eventbriteUrl: null,
    replayUrl: null,
    checkoutMode: 'waitlist',
    priceUsd: null,
    priceLabel: 'Registration via Eventbrite',
  },
  {
    slug: 'mindset-virtual-summit',
    title: 'Mindset Virtual Summit',
    shortTitle: 'Mindset',
    category: 'Mindset',
    status: 'tba',
    statusLabel: 'Next Date TBA',
    scheduleLabel: 'Online · Date Announced via Eventbrite',
    durationLabel: 'Live Talk & Open Q&A',
    formatLabel: 'Online Virtual Summit',
    poster: '/images/events/mindset.webp',
    posterAlt: 'SpeakUp Virtual Summit Mindset poster with glowing violet radial geometry on dark textured background',
    tagline: 'Reinvention, independent thinking, and purposeful pivots for founders and leaders.',
    summary:
      'An online summit focused on how leaders think through uncertainty, identity shifts, and major career pivots, featuring live talks and candid Q&A with SpeakUp Express voices.',
    whoShouldAttend: [
      'Founders and professionals navigating transitions, reinvention, or major business pivots',
      'Leaders open to questioning assumptions and thinking independently under pressure',
      'Event organizers and podcast hosts seeking compelling transformation stories',
    ],
    keyTakeaways: [
      'Learn from candid founder stories on purposeful pivots and navigating uncertainty',
      'Explore frameworks for resisting groupthink and building stronger self-trust',
      'Participate in live dialogue and direct Q&A with featured speakers',
    ],
    agenda: [
      {
        title: 'Live Mindset & Reinvention Talks',
        description:
          'Speakers unpack turning points, nonconformist thinking, and building direction without waiting for certainty.',
      },
      {
        title: 'Open Audience Q&A',
        description:
          'Unfiltered live conversation between speakers, founders, and attendees.',
      },
      {
        title: 'Community Networking',
        description:
          'Curated introductions across speakers, guests, and event hosts.',
      },
    ],
    featuredSpeakerSlugs: ['nick-rogers', 'philip-jayhawk-chan'],
    eventbriteId: null,
    eventbriteUrl: null,
    replayUrl: null,
    checkoutMode: 'waitlist',
    priceUsd: null,
    priceLabel: 'Registration via Eventbrite',
  },
  {
    slug: 'health-virtual-summit',
    title: 'Health Virtual Summit',
    shortTitle: 'Health',
    category: 'Health',
    status: 'tba',
    statusLabel: 'Next Date TBA',
    scheduleLabel: 'Online · Date Announced via Eventbrite',
    durationLabel: 'Live Talk & Open Q&A',
    formatLabel: 'Online Virtual Summit',
    poster: '/images/events/health.webp',
    posterAlt: 'SpeakUp Virtual Summit Health poster with glowing crimson heartbeat pulse on dark textured background',
    tagline: 'Burnout recovery, sustainable performance, and vitality for demanding careers.',
    summary:
      'A live online SpeakUp Express summit dedicated to health, burnout recovery, and sustainable high performance for founders, clinicians, and busy executives.',
    whoShouldAttend: [
      'Founders, physicians, and high-performing professionals navigating burnout or high-stress seasons',
      'Leaders looking for sustainable energy and balance alongside demanding careers',
      'Event planners sourcing authentic voices on resilience, well-being, and sustainable performance',
    ],
    keyTakeaways: [
      'Hear firsthand stories of stepping out of burnout into sustainable performance',
      'Discuss practical perspectives on vitality, focus, and protecting long-term health',
      'Engage directly with speakers during open Q&A and live community discussion',
    ],
    agenda: [
      {
        title: 'Live Health & Resilience Talks',
        description:
          'Featured speakers address burnout recovery, energy management, and building sustainable professional lives.',
      },
      {
        title: 'Open Audience Q&A',
        description:
          'Direct live questions and practical takeaways with the featured voices.',
      },
      {
        title: 'Community Connections',
        description:
          'Connect with speakers, attendees, and organizers focused on health and leadership.',
      },
    ],
    featuredSpeakerSlugs: ['philip-jayhawk-chan'],
    eventbriteId: null,
    eventbriteUrl: null,
    replayUrl: null,
    checkoutMode: 'waitlist',
    priceUsd: null,
    priceLabel: 'Registration via Eventbrite',
  },
  {
    slug: 'faith-virtual-summit',
    title: 'Faith Virtual Summit',
    shortTitle: 'Faith',
    category: 'Faith',
    status: 'tba',
    statusLabel: 'Next Date TBA',
    scheduleLabel: 'Online · Date Announced via Eventbrite',
    durationLabel: 'Live Talk & Open Q&A',
    formatLabel: 'Online Virtual Summit',
    poster: '/images/events/faith.webp',
    posterAlt: 'SpeakUp Virtual Summit Faith poster with glowing golden amber cross and arches on dark textured background',
    tagline: 'Purpose-driven leadership, conviction, and values-anchored voices on the live stage.',
    summary:
      'A SpeakUp Express online gathering bringing together purpose-driven founders, authors, and speakers who lead with conviction, service, and authenticity.',
    whoShouldAttend: [
      'Purpose-driven founders and executives aligning personal values with leadership and business',
      'Authors and speakers sharing faith-anchored stories of resilience and service',
      'Event organizers looking for grounded, authentic speakers for community and leadership rooms',
    ],
    keyTakeaways: [
      'Hear authentic stories of conviction, purpose, and values-led leadership',
      'Experience SpeakUp Express speakers live in an open, welcoming online room',
      'Connect directly with speakers, founders, and event organizers',
    ],
    agenda: [
      {
        title: 'Live Purpose & Leadership Talks',
        description:
          'Featured speakers share stories of faith, resilience, and leading with integrity.',
      },
      {
        title: 'Open Audience Q&A',
        description:
          'Live questions and conversation directly with the speakers.',
      },
      {
        title: 'Networking & Introductions',
        description:
          'Curated connections between speakers, attendees, and mission-aligned event hosts.',
      },
    ],
    featuredSpeakerSlugs: [],
    eventbriteId: null,
    eventbriteUrl: null,
    replayUrl: null,
    checkoutMode: 'waitlist',
    priceUsd: null,
    priceLabel: 'Registration via Eventbrite',
  },
];

export const eventPassModes = [
  {
    id: 'speaker',
    pillLabel: 'Featured Speaker',
    shortLabel: 'Speaker',
    icon: 'Mic' as const,
    badgeEyebrow: 'SPEAKER',
    badgeLine1: 'STAGE',
    badgeLine2: 'ACCESS',
    heading: 'Put your expertise in front of founders, guests, and organizers.',
    description:
      'Step onto a SpeakUp Express Virtual Summit as a featured voice. Share your signature topic live, build visible authority, and let event organizers and B2B prospects see you command a room.',
    highlights: [
      'Present your signature topic live inside your core vertical',
      'Engage attendees and decision-makers through open Q&A',
      'Backed by SpeakUp Express stage positioning and booking support',
    ],
    ctaLabel: 'Book a Strategy Call',
    ctaKind: 'speakerCalendly' as const,
    secondaryLabel: 'Explore stage booking',
    secondaryHref: '/services/speaker-booking',
  },
  {
    id: 'panelist',
    pillLabel: 'Organizer & Host',
    shortLabel: 'Organizer',
    icon: 'Users' as const,
    badgeEyebrow: 'ORGANIZER',
    badgeLine1: 'ROSTER',
    badgeLine2: 'PREVIEW',
    heading: 'See our speakers command a live room before you book them.',
    description:
      'Conference planners, corporate leaders, and podcast hosts use SpeakUp Express live stages to hear our represented founders speak, test their topic fit, and request a tailored shortlist.',
    highlights: [
      'Watch vetted speakers deliver real talks and handle live Q&A',
      'Meet founders and subject-matter experts across five verticals',
      'Request a curated speaker shortlist directly from our booking desk',
    ],
    ctaLabel: 'Request speaker recommendations',
    ctaKind: 'organizerCalendly' as const,
    secondaryLabel: 'For event organizers',
    secondaryHref: '/for-organizers',
  },
  {
    id: 'attendee',
    pillLabel: 'Live Attendee',
    shortLabel: 'Attendee',
    icon: 'Radio' as const,
    badgeEyebrow: 'ATTENDEE',
    badgeLine1: 'VIRTUAL',
    badgeLine2: 'PASS',
    heading: 'Join live talks, open Q&A rooms, and direct networking.',
    description:
      'Experience SpeakUp Express Virtual Summits online. Hear business leaders and speakers share practical ideas live, ask unfiltered questions, and connect with peers across our community.',
    highlights: [
      'Live talks across Finance, Leadership, Mindset, Health, and Faith',
      'Open Q&A rooms where you can interact directly with speakers',
      'Direct Eventbrite registration as each upcoming edition opens',
    ],
    ctaLabel: 'Explore virtual summits',
    ctaKind: 'summitsAnchor' as const,
    secondaryLabel: 'Free Speaking Masterclass',
    secondaryHref: 'freeMasterclass',
  },
] as const;

export const eventFormatPillars = [
  {
    title: 'Virtual Summits',
    description:
      'Themed online stages across Finance, Leadership, Mindset, Health, and Faith hosted by SpeakUp Express.',
    meta: '5 summit tracks',
    surface: 'obsidian' as const,
  },
  {
    title: 'Live Talks & Open Q&A',
    description:
      'Interactive online sessions where speakers test sharp ideas directly with founders, organizers, and guests.',
    meta: 'Live interactive rooms',
    surface: 'indigo' as const,
  },
  {
    title: 'Free Masterclass',
    description:
      'Live speaking masterclass hosted by founder Sebastián Uzcátegui for founders ready to get booked on stages.',
    meta: 'Reserve free seat',
    href: 'freeMasterclass' as const,
    surface: 'amber' as const,
  },
  {
    title: 'Networking & Showcases',
    description:
      'Curated rooms built for direct introductions between speakers, event organizers, founders, and attendees.',
    meta: 'Speakers & organizers',
    surface: 'paper' as const,
  },
] as const;

export const eventsFaqItems = [
  {
    q: 'How do I register for an upcoming SpeakUp Express Virtual Summit?',
    a: 'Open any summit track on this page to review its focus, featured roster voices, and registration status. When a live date is published on Eventbrite, the registration button connects directly to that Eventbrite event. While upcoming dates are being finalized, you can request event updates through our contact page.',
  },
  {
    q: 'Are SpeakUp Express Virtual Summits live online or in person?',
    a: 'SpeakUp Virtual Summits and the Free Speaking Masterclass run live online with open Q&A so founders, attendees, and event organizers can join from anywhere. SpeakUp Express also books represented speakers on in-person conferences, panels, and podcasts.',
  },
  {
    q: 'Can founders and executives apply to speak at a SpeakUp Virtual Summit?',
    a: 'Yes. Founders, CEOs, consultants, and business owners who want to build authority through speaking stages can book a strategy call with SpeakUp Express to explore representation, stage placement, and featured summit opportunities.',
  },
  {
    q: 'Can event organizers attend to preview speakers before booking them?',
    a: 'Yes. Attending a live session lets conference organizers, corporate teams, and podcast hosts see SpeakUp Express speakers deliver live and handle unscripted Q&A before requesting a formal booking or shortlist.',
  },
  {
    q: 'What happens to past events and recordings?',
    a: 'Past editions remain accessible as archive pages with event recaps and speaker links rather than disappearing. On-demand replay access for selected sessions is planned as a dedicated next phase.',
  },
];
