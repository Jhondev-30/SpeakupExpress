import type { LucideIconName } from '../lib/icons';

export interface ComparisonRow {
  dimension: string;
  bureau: string;
  speakup: string;
}

export interface MissionProgramCard {
  id: string;
  name: string;
  valueProp: string;
  href: string;
  bullets: string[];
}

export interface VisionPrinciple {
  title: string;
  detail: string;
}

export interface OperatingStandard {
  title: string;
  detail: string;
}

export interface NextStepCard {
  title: string;
  description: string;
  icon: LucideIconName;
  hoverIcon: LucideIconName;
  highlights: string[];
  cta: string;
  href: string;
}

export const bureauComparison: ComparisonRow[] = [
  {
    dimension: 'Primary client',
    bureau: 'Event planners renting celebrity or motivational talent for one-off dates.',
    speakup: 'B2B founders, CEOs, consultants, and authors using stages to grow their business.',
  },
  {
    dimension: 'Assets built',
    bureau: 'Lists an existing bio in a directory with minimal positioning support.',
    speakup: 'One-page offer, signature talk, speaker sheet, landing or funnel pages, plus free one-time press kit and reel bonuses.',
  },
  {
    dimension: 'Outreach model',
    bureau: 'Waits for inbound requests from corporate committees.',
    speakup: 'Sends 80+ tailored event and podcast pitches every month in Book and Convert (including 10 higher-value stage pitches in Convert).',
  },
  {
    dimension: 'After the applause',
    bureau: 'The engagement ends when the speaker walks off stage.',
    speakup: 'Stage QR calls to action, follow-up emails, optional LinkedIn management, and sales dashboards tie talks to leads.',
  },
];

export const towerFloors = {
  exterior: {
    heading: 'Four floors behind every booked stage.',
    body: 'Scroll through our headquarters to see our mission, our point of view on earned rooms, our operating standards, and the team running the desk.',
  },
  mission: {
    heading: 'Stage infrastructure for working businesses.',
    body: 'After speaking at the United Nations and on TED stages, Sebastián Uzcátegui saw how many capable founders lacked the dedicated desk needed to keep getting booked. SpeakUp Express exists to build that infrastructure through focused, modular programs.',
    programs: [
      {
        id: 'launch',
        name: 'Launch',
        valueProp: 'Build your pitch',
        href: '/pricing#launch',
        bullets: [
          'One-page offer & signature talk',
          'Speaker sheet + free press kit bonus',
          'Landing page & 10 podcast pitches',
        ],
      },
      {
        id: 'book',
        name: 'Book',
        valueProp: 'Get on stage',
        href: '/pricing#book',
        bullets: [
          '80+ tailored pitches every month',
          'Agent support, calendar & briefings',
          'Est. 2 to 5 bookings/mo (not guaranteed)',
        ],
      },
      {
        id: 'convert',
        name: 'Convert',
        valueProp: 'Turn talks into customers',
        href: '/pricing#convert',
        bullets: [
          '10 pitches/mo to higher-value stages',
          'Dedicated sales funnel & 5 emails',
          'Sales dashboard & monthly upkeep',
        ],
      },
      {
        id: 'linkedin-modular',
        name: 'LinkedIn',
        valueProp: 'Extend every talk',
        href: '/pricing#linkedin-addon',
        bullets: [
          '4 to 8 LinkedIn posts/mo add-on',
          'Content editing from stage clips',
          'Modular blocks you can add anytime',
        ],
      },
    ] satisfies MissionProgramCard[],
  },
  vision: {
    heading: 'Earned rooms outlast cold outreach.',
    body: 'A founder explaining a real problem from a conference stage, executive panel, or niche podcast earns buyer trust in thirty minutes that cold email sequences take months to approximate.',
    evergreenNote:
      'We represent CEOs, founders, consultants, and authors across finance, leadership, and entrepreneurship whose expertise belongs in front of decision-makers.',
    principles: [
      {
        title: 'Authority in context',
        detail: 'Audiences hear how you think and solve real problems before a sales conversation ever starts.',
      },
      {
        title: 'Compounding assets',
        detail: 'One well-prepared talk feeds podcast episodes, press kits, and optional LinkedIn posts for months.',
      },
      {
        title: 'Direct business path',
        detail: 'Every talk carries a natural next step through a stage QR call to action and follow-up sequence.',
      },
    ] satisfies VisionPrinciple[],
  },
  standards: {
    heading: 'Four operating standards we hold.',
    items: [
      {
        title: 'Consistent monthly pitch volume, zero false guarantees',
        detail: 'Book and Convert commit to 80+ tailored pitches every month. Booking 2 to 5 events or podcasts a month is an estimate based on fit and organizer calendars, never a guarantee.',
      },
      {
        title: 'Brand assets you keep',
        detail: 'Your signature talk, speaker sheet, stage landing page, and free one-time press kit and speaker reel bonuses belong to your business. The reel bonus requires usable footage from the client.',
      },
      {
        title: 'Modular scope with monthly reporting',
        detail: 'Services are modular so you pick what fits your stage. You approve every room before confirmation and receive a monthly performance report. Third-party costs stay separate.',
      },
      {
        title: 'Organizer-ready execution',
        detail: 'Clean one-sheets, verified event briefs, and coordinated logistics save conference directors and podcast hosts time from pitch to soundcheck.',
      },
    ] satisfies OperatingStandard[],
  },
  team: {
    heading: 'Meet the Team',
    body: 'The people managing outreach, strategy, brand assets, and speaker coordination across every active account.',
  },
} as const;

export const nextStepsCards: NextStepCard[] = [
  {
    title: 'Represented Speakers',
    description:
      'Review full profiles, keynote topics, past appearances, and real stage reels from the founders and leaders on our roster.',
    icon: 'Users',
    hoverIcon: 'Award',
    highlights: ['Full bios & signature talks', 'Real stage reels & past rooms'],
    cta: 'View speaker roster',
    href: '/speakers',
  },
  {
    title: 'Programs & Modular Scope',
    description:
      'Compare Launch, Book, Convert, and the optional LinkedIn add-on side by side before scheduling your strategy call.',
    icon: 'SlidersHorizontal',
    hoverIcon: 'TrendingUp',
    highlights: ['Launch, Book & Convert side by side', 'Optional LinkedIn management add-on'],
    cta: 'Compare monthly plans',
    href: '/pricing',
  },
  {
    title: 'For Event Organizers',
    description:
      'Hosting a conference, executive summit, or B2B podcast? Share one brief to receive a vetted shortlist from our roster.',
    icon: 'Mic',
    hoverIcon: 'Radio',
    highlights: ['Curated keynote & panel shortlists', 'Direct availability coordination'],
    cta: 'Request a speaker shortlist',
    href: '/for-organizers',
  },
];
