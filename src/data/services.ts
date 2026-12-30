import type { LucideIconName } from '../lib/icons';

export type ServicePillar = 'build' | 'grow';

export type ServiceVisualKind =
  | 'press-kit'
  | 'website-hub'
  | 'keynote-arc'
  | 'booking-pipeline'
  | 'sales-funnel'
  | 'content-engine';

export interface ServiceExample {
  label: string;
  client: string;
  role?: string;
  href: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  highlights?: string[];
}

export interface ServiceDeliverable {
  heading: string;
  detail: string;
  icon: LucideIconName;
  hoverIcon?: LucideIconName;
}

export interface ServiceProcessStep {
  phase: string;
  title: string;
  detail: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export interface ServiceProofCard {
  clientName: string;
  clientRole: string;
  headline: string;
  body: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  linkLabel?: string;
  linkHref?: string;
  external?: boolean;
}

export interface ServiceDetail {
  slug: string;
  pillar: ServicePillar;
  navLabel: string;
  shortDesc: string;
  eyebrow: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  audience: string;
  outcome: string;
  hero: {
    titlePrimary: string;
    titleItalic: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref: string;
  };
  risingAnswer: {
    question: string;
    answerLead: string;
    visualKind: ServiceVisualKind;
    highlights: {
      label: string;
      detail: string;
    }[];
  };
  bento: {
    heading: string;
    intro: string;
    deliverablesHeading: string;
    deliverablesCta?: {
      heading: string;
      subtext: string;
    };
    proof: ServiceProofCard;
    processHeading: string;
    process: ServiceProcessStep[];
    plansHeading: string;
    plansNote: string;
  };
  deliverables: ServiceDeliverable[];
  plans: {
    name: string;
    href: string;
    level: string;
  }[];
  faqs: ServiceFaqItem[];
  closingCta: {
    leadPhrase: string;
    keyPhrase: string;
    ctaLabel: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  example?: ServiceExample;
}

export const speakerServices: ServiceDetail[] = [
  {
    slug: 'keynote-coaching',
    pillar: 'build',
    navLabel: 'Offer, Signature Talk & Coaching',
    shortDesc: 'One-page offer, signature talk, slide outline, closing pitch, and private coaching.',
    eyebrow: 'Build & Pitch',
    title: 'Offer, Signature Talk & Coaching',
    seoTitle: 'Signature Talk & Keynote Coaching | SpeakUp Express',
    seoDescription:
      'Build your one-page offer, signature talk, slide outline, and closing pitch through structured 60-minute coaching sessions and live practice.',
    summary:
      'Structured coaching focused on your one-page offer, signature talk, slide outline, closing pitch, and stage rehearsal so every live room leads cleanly to your next step.',
    audience: 'Founders, executives, and new speakers building an offer and signature talk',
    outcome: 'Repeatable signature talk, one-page offer, and confident stage delivery',
    hero: {
      titlePrimary: 'Offer, signature talk',
      titleItalic: 'and private coaching.',
      subtitle:
        'Knowing your industry deeply does not automatically translate into a memorable talk. We help you shape a clear one-page offer, a repeatable signature talk with slide outline and closing pitch, and confident stage delivery.',
      primaryCta: 'Book a Strategy Call',
      secondaryCta: 'See Coaching Structure',
      secondaryHref: '#service-bento',
    },
    risingAnswer: {
      question: 'How do you turn founder expertise into a signature talk?',
      answerLead:
        'In our 3-month Launch program (Month 1 Build, Month 2 Practice, Month 3 Go live), you get six 60-minute coaching sessions, end-of-month progress checks, and a recorded group practice stage. Book and Convert continue with a monthly coaching session and debrief.',
      visualKind: 'keynote-arc',
      highlights: [
        {
          label: 'Strategy & one-page offer',
          detail: 'Clarify the exact problem you solve, who you serve, and the natural next step for listeners.',
        },
        {
          label: 'Signature talk & closing pitch',
          detail: 'Complete talk structure, slide outline, and natural closing bridge to your QR stage CTA.',
        },
        {
          label: 'Live rehearsal & debriefs',
          detail: 'Six 60-minute sessions plus a recorded group practice stage in Launch, or monthly debriefs in Book and Convert.',
        },
      ],
    },
    bento: {
      heading: 'Structured coaching built for working founders',
      intro:
        'No generic classroom theory. Every coaching session is built directly around your offer, real client stories, and upcoming rooms.',
      deliverablesHeading: 'Everything covered in talk coaching',
      deliverablesCta: {
        heading: 'Want to tailor your talk scope or coaching cadence?',
        subtext: 'Book a strategy call to review what fits your stage goals or build a custom scope.',
      },
      proof: {
        clientName: 'Nick Rogers',
        clientRole: 'Speaker, Host & Director of Curation at TEDxOrlando',
        headline: 'Clarity, pacing, and narrative restraint hold skeptical executive rooms',
        body: 'Across TEDx stages, public forums, and executive panels, structured storytelling and calm delivery turn complex ideas into talks audiences quote long after the event ends.',
        image: '/images/people/nick-rogers.webp',
        imageAlt: 'Portrait of Nick Rogers, keynote speaker and TEDxOrlando Director of Curation',
        imagePosition: 'object-[50%_18%]',
        linkLabel: 'View speaker profile',
        linkHref: '/speakers/nick-rogers',
      },
      processHeading: 'How your signature talk comes together',
      process: [
        {
          phase: '01',
          title: 'Strategy Session & One-Page Offer',
          detail: 'Align your business positioning, target room, and one-page offer before writing a single slide.',
        },
        {
          phase: '02',
          title: 'Signature Talk & Slide Outline',
          detail: 'Structure your opening hook, core teaching beats, slide outline, and closing pitch.',
        },
        {
          phase: '03',
          title: 'Six Coaching Sessions & Practice',
          detail: 'Refine pacing, vocal authority, transitions, and Q&A across 60-minute sessions and monthly checks.',
        },
        {
          phase: '04',
          title: 'Recorded Practice Stage & Debriefs',
          detail: 'Deliver on a recorded group practice stage at the end of Month 3, then stay sharp with monthly debriefs.',
        },
      ],
      plansHeading: 'How coaching fits each package',
      plansNote:
        'Launch is a structured 3-month program (Month 1 Build, Month 2 Practice, Month 3 Go live). Book and Convert include a monthly coaching session and debrief for ongoing stages.',
    },
    deliverables: [
      {
        heading: 'Strategy & One-Page Offer',
        detail: 'Clarify your core message and what audiences do after your talk.',
        icon: 'Briefcase',
        hoverIcon: 'Sparkles',
      },
      {
        heading: 'Signature Talk Architecture',
        detail: 'Repeatable talk flow adaptable for conferences, panels, and podcasts.',
        icon: 'BookOpen',
        hoverIcon: 'Layout',
      },
      {
        heading: 'Slide Outline & Visual Flow',
        detail: 'Clean slide outline aligned to your spoken beats and takeaways.',
        icon: 'Layout',
        hoverIcon: 'Clock',
      },
      {
        heading: 'Natural Closing Pitch',
        detail: 'Bridge cleanly into your stage QR call to action without hard selling.',
        icon: 'Mic',
        hoverIcon: 'Radio',
      },
      {
        heading: 'Six 60-Minute Coaching Sessions',
        detail: 'Direct rehearsal, pacing feedback, and end-of-month progress checks in Launch.',
        icon: 'Headset',
        hoverIcon: 'Users',
      },
      {
        heading: 'Recorded Practice Stage & Debriefs',
        detail: 'Recorded group practice stage in Month 3, plus monthly debriefs in Book and Convert.',
        icon: 'Award',
        hoverIcon: 'TrendingUp',
      },
    ],
    plans: [
      { name: 'Launch', href: '/pricing#launch', level: '6 coaching sessions, offer, talk & practice stage' },
      { name: 'Book', href: '/pricing#book', level: 'Monthly coaching session & debrief' },
      { name: 'Convert', href: '/pricing#convert', level: 'Monthly coaching session & debrief' },
    ],
    faqs: [
      {
        q: 'How is the 3-month Launch coaching program structured?',
        a: 'Launch runs as a structured 3-month program: Month 1 Build (strategy session, one-page offer, signature talk, slide outline, closing pitch), Month 2 Practice (coaching rehearsals and delivery polish), and Month 3 Go live (recorded group practice stage plus 10 podcast pitches with debrief).',
      },
      {
        q: 'I already have a talk and want to focus on bookings. Do I still get coaching?',
        a: 'Yes. Both Book and Convert include a monthly coaching session and debrief so you can keep tightening your delivery and closing pitch as new events come onto your calendar.',
      },
      {
        q: 'How is this different from a generic public speaking course?',
        a: 'Every session is tailored to your real business offer, target audience, and upcoming stages rather than generic classroom scripts.',
      },
      {
        q: 'What is the recorded group practice stage at the end of Month 3?',
        a: 'Launch finishes with a live recorded group practice stage so you test your talk, closing pitch, and Q&A in front of a real room and walk away with recorded footage.',
      },
      {
        q: 'Can I choose coaching as part of a custom modular scope?',
        a: 'Yes. All SpeakUp Express services are modular, so you can pick and choose the exact blocks you need on your strategy call.',
      },
    ],
    closingCta: {
      leadPhrase: 'Own every minute',
      keyPhrase: 'from opening hook to close.',
      ctaLabel: 'Book a Strategy Call',
      secondaryLabel: 'Compare packages',
      secondaryHref: '/pricing',
    },
  },
  {
    slug: 'speaker-media-kit',
    pillar: 'build',
    navLabel: 'Speaker Sheet & Media Kit',
    shortDesc: 'Organizer-ready speaker sheet plus free one-time press kit and speaker reel bonuses.',
    eyebrow: 'Build & Pitch',
    title: 'Speaker Sheet & Media Kit',
    seoTitle: 'Speaker Media & Press Kit Design | SpeakUp Express',
    seoDescription:
      'Get an organizer-ready speaker sheet plus a free one-time press kit bonus in all packages, and a free one-time speaker reel in Book and Convert.',
    summary:
      'Event organizers decide within seconds. We create a clean speaker sheet paired with our free one-time press kit bonus (and speaker reel bonus in Book and Convert when you provide usable footage).',
    audience: 'Founders, executives, and speakers preparing organizer-ready booking assets',
    outcome: 'Clear speaker sheet, free one-time press kit, and optional speaker reel bonus',
    hero: {
      titlePrimary: 'Speaker sheets and',
      titleItalic: 'press kits that win rooms.',
      subtitle:
        'Event directors review dozens of pitches every week. We put your executive bio, signature topics, takeaways, and booking path into one crisp speaker sheet, paired with a free one-time press kit bonus.',
      primaryCta: 'Book a Strategy Call',
      secondaryCta: 'See What Is Included',
      secondaryHref: '#service-bento',
    },
    risingAnswer: {
      question: 'What do event organizers check in the first ten seconds?',
      answerLead:
        'Event directors scan three things before replying: a sharp speaker sheet with clear topics, a downloadable press kit, and real video clips showing how you command a room. Every SpeakUp Express package includes a speaker sheet plus a free one-time press kit bonus; Book and Convert also include a free one-time speaker reel bonus once you provide usable footage.',
      visualKind: 'press-kit',
      highlights: [
        {
          label: 'Speaker sheet',
          detail: 'One-page organizer reference with your executive bio, talk topics, audience outcomes, and contact path.',
        },
        {
          label: 'FREE one-time press kit bonus',
          detail: 'Included as a free one-time bonus across Launch, Book, and Convert at no additional cost.',
        },
        {
          label: 'FREE one-time speaker reel bonus',
          detail: 'Included in Book and Convert using usable footage supplied by the client.',
        },
      ],
    },
    bento: {
      heading: 'Clean booking assets, built for fast organizer decisions',
      intro:
        'No scattered documents or outdated bios. Your speaker sheet, free one-time press kit, and speaker reel bonus align with your exact pitch angle.',
      deliverablesHeading: 'What is included in your speaker assets',
      deliverablesCta: {
        heading: 'Already have some speaker assets or need a custom media kit?',
        subtext: 'Walk through what you have on a strategy call and we will build only what is missing.',
      },
      proof: {
        clientName: 'Dr. Phillip T. Meade',
        clientRole: 'Transformational Leadership & Culture Change Expert · OPEX World Summit',
        headline: 'Clear positioning turns 30 years of expertise into clear talk topics',
        body: 'With structured talk titles, specific audience takeaways, and organizer-ready assets, event committees immediately understand your room value before getting on a call.',
        image: '/images/people/philip-meade.webp',
        imageAlt: 'Portrait of Dr. Phillip T. Meade, transformational leadership keynote speaker',
        imagePosition: 'object-[38%_18%]',
        linkLabel: 'View speaker profile',
        linkHref: '/speakers/dr-phillip-meade',
      },
      processHeading: 'How your assets move from interview to pitch ready',
      process: [
        {
          phase: '01',
          title: 'Positioning & Topic Framing',
          detail: 'Align on your target rooms, lived founder stories, and core speaking angles.',
        },
        {
          phase: '02',
          title: 'Speaker Sheet Creation',
          detail: 'Design a crisp organizer-ready speaker sheet with bio, topics, and takeaways.',
        },
        {
          phase: '03',
          title: 'FREE One-Time Press Kit Bonus',
          detail: 'Assemble your downloadable press kit with approved portraits, intro copy, and booking details.',
        },
        {
          phase: '04',
          title: 'FREE One-Time Speaker Reel Bonus',
          detail: 'In Book and Convert, cut a focused speaker reel from usable footage you provide.',
        },
      ],
      plansHeading: 'Speaker assets across packages',
      plansNote:
        'Press kit and speaker reel are free one-time bonuses that add nothing to package price, total value, or savings. The speaker reel requires usable footage from the client.',
    },
    deliverables: [
      {
        heading: 'Executive Speaker Bio',
        detail: 'Concise bios tailored for conference programs and podcast intros.',
        icon: 'Briefcase',
        hoverIcon: 'Sparkles',
      },
      {
        heading: 'One-Page Speaker Sheet',
        detail: 'Clean organizer summary with your core positioning, topics, and booking path.',
        icon: 'FileText',
        hoverIcon: 'BookOpen',
      },
      {
        heading: 'Signature Topic Framing',
        detail: 'Keynote titles and audience takeaways written for selection committees.',
        icon: 'BookOpen',
        hoverIcon: 'Sparkles',
      },
      {
        heading: 'FREE One-Time Press Kit',
        detail: 'Included as a free one-time bonus across Launch, Book, and Convert.',
        icon: 'Share2',
        hoverIcon: 'Check',
      },
      {
        heading: 'FREE One-Time Speaker Reel*',
        detail: 'Included in Book and Convert when you supply usable talk or interview footage.',
        icon: 'Film',
        hoverIcon: 'Play',
      },
      {
        heading: 'Slide Outline Alignment',
        detail: 'Launch pairs your assets with a signature talk slide outline and closing pitch.',
        icon: 'Layout',
        hoverIcon: 'Sparkles',
      },
    ],
    plans: [
      { name: 'Launch', href: '/pricing#launch', level: 'Speaker sheet + FREE one-time press kit' },
      { name: 'Book', href: '/pricing#book', level: 'Speaker sheet + FREE press kit & speaker reel*' },
      { name: 'Convert', href: '/pricing#convert', level: 'Speaker sheet + FREE press kit & speaker reel*' },
    ],
    faqs: [
      {
        q: 'Do the free press kit and speaker reel affect package pricing or savings?',
        a: 'No. The press kit and speaker reel are free one-time bonuses. They add nothing to your package price, 3-month total value, or 3-month savings.',
      },
      {
        q: 'What footage do I need for the free speaker reel bonus?',
        a: 'You need usable video footage from a past talk, panel, workshop, webinar, or recorded video interview. If you do not have footage yet, Launch ends Month 3 with a recorded group practice stage.',
      },
      {
        q: 'Is the speaker reel included in the Launch package?',
        a: 'Launch includes your speaker sheet and the free one-time press kit bonus. The free one-time speaker reel bonus is included in Book and Convert once usable footage is provided.',
      },
      {
        q: 'Do I own my finished speaker sheet and press kit files?',
        a: 'Yes. Every finished speaker sheet, press kit, and reel belongs to you and your business to share across conferences, podcasts, and media inquiries.',
      },
      {
        q: 'Can I pick only the assets I am missing?',
        a: 'Yes. All services are modular, so we review what you already have on your call and tailor your scope accordingly.',
      },
    ],
    closingCta: {
      leadPhrase: 'Walk into every pitch',
      keyPhrase: 'ready for the room.',
      ctaLabel: 'Book a Strategy Call',
      secondaryLabel: 'Compare packages',
      secondaryHref: '/pricing',
    },
    example: {
      label: 'Example: Speaker One-Sheet',
      client: 'Inside an organizer-ready speaker one-sheet',
      role: 'Client sample: Philip Jayhawk Chan, Lightspeed Investing',
      href: '/speakers/philip-jayhawk-chan',
      summary:
        'Every speaker sheet is built so a conference director can evaluate your bio, topics, signature talks, past appearances, and booking path in one quick scan.',
      image: '/images/services/client-philip-press-kit.webp',
      imageAlt:
        'Example speaker one-sheet designed by SpeakUp Express for client Philip Jayhawk Chan of Lightspeed Investing',
      imageWidth: 935,
      imageHeight: 1210,
      highlights: [
        'Clear executive positioning and scannable bio on one page',
        'Core speaking topics and signature talks structured for event planners',
        'Verified stage appearances and direct booking path built in',
      ],
    },
  },
  {
    slug: 'speaker-websites',
    pillar: 'build',
    navLabel: 'Landing Pages & Speaker Websites',
    shortDesc: 'Stage landing pages with tracking in Launch, funnel pages in Convert, and custom websites.',
    eyebrow: 'Build & Pitch',
    title: 'Landing Pages & Speaker Websites',
    seoTitle: 'Speaker Landing Pages & Websites | SpeakUp Express',
    seoDescription:
      'Stage landing pages with tracking in Launch, multi-step funnel pages in Convert, and custom speaker websites built for founders and authors.',
    summary:
      'From a focused stage landing page with tracking in Launch, to multi-step funnel pages in Convert, to custom speaker websites, we build fast pages designed to capture organizers and clients.',
    audience: 'Founders, authors, executives, and speakers capturing leads from stages',
    outcome: 'Focused stage landing page, funnel pages, or custom speaker hub',
    hero: {
      titlePrimary: 'Landing pages and',
      titleItalic: 'speaker websites that convert.',
      subtitle:
        'A general company homepage rarely converts listeners scanning a QR code from the audience or event directors vetting a keynote pitch. We build focused stage landing pages with tracking in Launch, funnel pages in Convert, and custom speaker hubs on request.',
      primaryCta: 'Book a Strategy Call',
      secondaryCta: 'See Client Example',
      secondaryHref: '#client-websites',
    },
    risingAnswer: {
      question: 'Landing page, funnel pages, or a full speaker website: which fits you?',
      answerLead:
        'Launch includes a dedicated stage landing page and tracking built to capture leads from your QR call to action. Convert expands into full funnel pages connected to five follow-up emails and a sales dashboard. Need a multi-section custom speaker and author hub like graceafterthegrave.com? We can scope that modularly on your call.',
      visualKind: 'website-hub',
      highlights: [
        {
          label: 'Stage landing page & tracking (Launch)',
          detail: 'One fast, focused capture page built for your QR code stage call to action and lead tracking.',
        },
        {
          label: 'Funnel pages (Convert)',
          detail: 'Connected conversion pages tied to your five-email sequence, sales dashboard, and monthly upkeep.',
        },
        {
          label: 'Custom speaker websites (Modular)',
          detail: 'Full custom speaker and author hubs built by SpeakUp Express, including Angie Pichardo at graceafterthegrave.com.',
        },
      ],
    },
    bento: {
      heading: 'Built around real audience and organizer actions',
      intro:
        'Whether you need a focused stage landing page for Launch, multi-step funnel pages for Convert, or a custom modular website, every build prioritizes speed, clarity, and tracking.',
      deliverablesHeading: 'What we build across landing pages and websites',
      deliverablesCta: {
        heading: 'Need a stage landing page, funnel, or a custom speaker website?',
        subtext: 'Book a quick call to review what each plan includes or scope a custom build.',
      },
      proof: {
        clientName: 'Angie Pichardo',
        clientRole: 'Speaker & Author · Grace After the Grave',
        headline: 'Live custom speaker and author hub: graceafterthegrave.com',
        body: 'Designed and developed by SpeakUp Express to present Angie Pichardo’s story, book, speaking presence, and audience experience in a clear, memorable digital home.',
        image: '/images/people/angie.webp',
        imageAlt: 'Portrait of Angie Pichardo, speaker and author of Grace After the Grave',
        imagePosition: 'object-[50%_42%]',
        linkLabel: 'Visit graceafterthegrave.com',
        linkHref: 'https://graceafterthegrave.com/',
        external: true,
      },
      processHeading: 'How your page moves from brief to live tracking',
      process: [
        {
          phase: '01',
          title: 'Goal & Page Scope Selection',
          detail: 'Match the build to your package: stage landing page (Launch), funnel pages (Convert), or custom modular website.',
        },
        {
          phase: '02',
          title: 'Copywriting & Offer Alignment',
          detail: 'Align headlines, lead capture, and calls to action with your signature talk and QR code.',
        },
        {
          phase: '03',
          title: 'Responsive Design & Tracking Setup',
          detail: 'Fast mobile-first build verified for listeners scanning live from conference rooms.',
        },
        {
          phase: '04',
          title: 'Launch & Ongoing Upkeep',
          detail: 'Publish cleanly on your domain, with monthly fixes and one improvement included in Convert.',
        },
      ],
      plansHeading: 'How pages map to each package',
      plansNote:
        'Launch includes a landing page and tracking; Book focuses purely on pitching without web pages; Convert includes funnel pages with monthly upkeep. Third-party software and hosting costs are extra.',
    },
    deliverables: [
      {
        heading: 'Stage Landing Page (Launch)',
        detail: 'Single focused page built to convert audience QR scans into warm leads.',
        icon: 'Layout',
        hoverIcon: 'SlidersHorizontal',
      },
      {
        heading: 'Funnel Pages (Convert)',
        detail: 'Connected conversion pages wired into five-email follow up and dashboard tracking.',
        icon: 'TrendingUp',
        hoverIcon: 'Check',
      },
      {
        heading: 'Mobile-First QR Readiness',
        detail: 'Instant mobile load speed for listeners scanning your slide in live rooms.',
        icon: 'Globe',
        hoverIcon: 'Check',
      },
      {
        heading: 'Conversion & Lead Tracking',
        detail: 'Clean tracking so you see scans, opt-ins, and calls generated per talk.',
        icon: 'Search',
        hoverIcon: 'TrendingUp',
      },
      {
        heading: 'Custom Speaker Copywriting',
        detail: 'Clear messaging, offer framing, and booking calls to action in your real voice.',
        icon: 'FileText',
        hoverIcon: 'BookOpen',
      },
      {
        heading: 'Direct Booking & Calendar Routing',
        detail: 'Frictionless routing into Calendly or your preferred inquiry workflow.',
        icon: 'CalendarCheck',
        hoverIcon: 'ArrowUpRight',
      },
    ],
    plans: [
      { name: 'Launch', href: '/pricing#launch', level: 'Landing page and tracking included' },
      { name: 'Book', href: '/pricing#book', level: 'Available as a modular add-on' },
      { name: 'Convert', href: '/pricing#convert', level: 'Funnel pages + monthly upkeep included' },
    ],
    faqs: [
      {
        q: 'What is the difference between Launch landing pages and Convert funnel pages?',
        a: 'Launch includes a focused landing page with tracking plus three email templates to capture leads from your stage QR code. Convert includes full funnel pages connected to a five-email sales sequence, a sales dashboard with monthly review, and monthly funnel upkeep.',
      },
      {
        q: 'Does the Book package include a landing page or website?',
        a: 'No. Book focuses on sending at least 80 pitches a month with agent support and includes your stage QR code CTA, speaker sheet, and free press kit and reel bonuses. You can add a landing page or custom website modularly if needed.',
      },
      {
        q: 'Are software and website hosting fees included in the package price?',
        a: 'No. Third-party costs including software, hosting, domain registration, and advertising are extra and owned directly by you.',
      },
      {
        q: 'Can you build a full multi-page speaker website like graceafterthegrave.com?',
        a: 'Because SpeakUp Express services are modular, we can review a full custom speaker website scope on your strategy call alongside or separately from Launch, Book, or Convert.',
      },
      {
        q: 'Will my landing page work smoothly on phones inside a conference auditorium?',
        a: 'Yes. Every stage landing page and funnel page is engineered mobile-first so attendees scanning a QR code from their seat can opt in within seconds.',
      },
    ],
    closingCta: {
      leadPhrase: 'Give every room a page',
      keyPhrase: 'built to capture action.',
      ctaLabel: 'Book a Strategy Call',
      secondaryLabel: 'Compare packages',
      secondaryHref: '/pricing',
    },
    example: {
      label: 'Grace After the Grave',
      client: 'Angie Pichardo',
      href: 'https://graceafterthegrave.com/',
      summary:
        'Custom speaker and author website designed and developed by SpeakUp Express to present Angie Pichardo’s message, story, and audience experience.',
    },
  },
  {
    slug: 'speaker-booking',
    pillar: 'grow',
    navLabel: 'Stage & Podcast Booking',
    shortDesc: 'At least 80 monthly pitches with agent support, calendar management, and briefings.',
    eyebrow: 'Book & Convert',
    title: 'Stage & Podcast Booking',
    seoTitle: 'Stage & Podcast Booking Services | SpeakUp Express',
    seoDescription:
      'At least 80 tailored event and podcast pitches every month, with agent support, calendar management, event briefings, and monthly reporting.',
    summary:
      'Consistent monthly outreach to conferences, summits, higher value stages, and targeted podcasts, backed by agent support, calendar management, personal assistance, event briefings, and monthly performance reports.',
    audience: 'Founders, executives, authors, and speakers ready to be booked consistently',
    outcome: 'At least 80 pitches/mo (est. 2 to 5 events or podcasts/mo, not guaranteed)',
    hero: {
      titlePrimary: 'Stage & podcast booking',
      titleItalic: 'built on monthly pitch volume.',
      subtitle:
        'Researching conferences, tracking Call for Speakers windows, and following up with hosts takes hours every week. Book and Convert deliver at least 80 tailored pitches a month, with full agent support, calendar coordination, and event briefings.',
      primaryCta: 'Book a Strategy Call',
      secondaryCta: 'See How Pitching Works',
      secondaryHref: '#service-bento',
    },
    risingAnswer: {
      question: 'How does SpeakUp Express pitch and coordinate stages every month?',
      answerLead:
        'We map conferences, summits, higher value stages, and B2B podcasts aligned to your buyers, then send at least 80 tailored pitches every month (including 10 to higher value stages in Convert). While bookings are estimated at 2 to 5 events or podcasts a month and never guaranteed, our monthly pitch volume and operational support stay consistent.',
      visualKind: 'booking-pipeline',
      highlights: [
        {
          label: 'At least 80 pitches a month',
          detail: 'Targeted LinkedIn and email outreach across Book and Convert, with 10 pitches to higher value stages in Convert.',
        },
        {
          label: 'Estimated 2 to 5 bookings/mo (not guaranteed)',
          detail: 'Transparent booking estimates based on topic fit and organizer timelines, never false promises.',
        },
        {
          label: 'Full operational support',
          detail: 'Agent support, calendar management, personal assistance, event briefings, and monthly performance reports.',
        },
      ],
    },
    bento: {
      heading: 'Consistent monthly pitching without chasing organizers yourself',
      intro:
        'Not random microphones. We prioritize conferences, virtual summits, executive panels, and niche podcasts where your ideal buyers already listen.',
      deliverablesHeading: 'Everything our booking support handles',
      deliverablesCta: {
        heading: 'Want to map out your target stages and podcast pipeline?',
        subtext: 'Book a strategy call to review monthly pitching depth or tailor a custom booking scope.',
      },
      proof: {
        clientName: 'Philip Jayhawk Chan',
        clientRole: 'CEO & President, Lightspeed Investing · Dallas TAG Talks',
        headline: '“Today I have more publicity than I could have imagined, and they continue to book me for bigger stages.”',
        body: 'From Dallas TAG Talks and Jets & Capital to finance and leadership podcasts, consistent monthly pitching turns founder expertise into visible market authority.',
        image: '/images/people/philip-jayhawk-chan.jpg',
        imageAlt: 'Portrait of Philip Jayhawk Chan, CEO and President of Lightspeed Investing',
        imagePosition: 'object-[0%_18%]',
        linkLabel: 'View Philip’s speaker profile',
        linkHref: '/speakers/philip-jayhawk-chan',
      },
      processHeading: 'How monthly pitching turns into confirmed rooms',
      process: [
        {
          phase: '01',
          title: 'Ideal Room & Topic Calibration',
          detail: 'Lock in your target industries, audience profiles, speaking formats, and calendar windows.',
        },
        {
          phase: '02',
          title: 'Active Event & CFP Discovery',
          detail: 'Track niche conferences, higher value stages, Call for Speakers deadlines, and verified podcast hosts.',
        },
        {
          phase: '03',
          title: 'At Least 80 Monthly Pitches',
          detail: 'Send agenda-matched pitches with your speaker sheet and press kit, plus 10 higher value stage pitches in Convert.',
        },
        {
          phase: '04',
          title: 'Briefings, Calendar & Monthly Report',
          detail: 'Coordinate scheduling, deliver event briefings before each talk, and review progress in a monthly report.',
        },
      ],
      plansHeading: 'Pitching volume across packages',
      plansNote:
        'Bookings are estimates only; we do not promise bookings, leads, sales, or revenue. Third-party costs such as travel and event fees are extra.',
    },
    deliverables: [
      {
        heading: 'At Least 80 Monthly Pitches',
        detail: 'Consistent outreach every month in Book and Convert (plus 10 higher value pitches in Convert).',
        icon: 'Mail',
        hoverIcon: 'ArrowUpRight',
      },
      {
        heading: 'Dedicated Agent Support',
        detail: 'Human outreach, organizer replies, and follow ups handled cleanly on your behalf.',
        icon: 'Users',
        hoverIcon: 'Briefcase',
      },
      {
        heading: 'Calendar Management',
        detail: 'Keep confirmed talks, prep calls, and podcast recordings synced cleanly to your schedule.',
        icon: 'CalendarCheck',
        hoverIcon: 'Check',
      },
      {
        heading: 'Personal Assistance',
        detail: 'Day-to-day coordination with hosts so logistics never pull you away from your company.',
        icon: 'Headset',
        hoverIcon: 'Check',
      },
      {
        heading: 'Pre-Event Briefings',
        detail: 'Concise room context, audience profile, and host expectations ahead of every appearance.',
        icon: 'FileText',
        hoverIcon: 'BookOpen',
      },
      {
        heading: 'Monthly Performance Report',
        detail: 'Transparent monthly summary of pitches sent, responses, and confirmed dates.',
        icon: 'TrendingUp',
        hoverIcon: 'Award',
      },
    ],
    plans: [
      { name: 'Launch', href: '/pricing#launch', level: '10 podcast pitches in Month 3, with debrief' },
      { name: 'Book', href: '/pricing#book', level: '80+ pitches/mo · Est. 2 to 5/mo (not guaranteed)' },
      { name: 'Convert', href: '/pricing#convert', level: '80+ pitches/mo (10 higher value) + full funnel' },
    ],
    faqs: [
      {
        q: 'Are the 2 to 5 monthly bookings guaranteed?',
        a: 'No. We never promise bookings, leads, sales, or revenue. Our commitment is sending at least 80 targeted pitches per month in Book and Convert; 2 to 5 events or podcasts a month is an estimate based on fit and organizer calendars.',
      },
      {
        q: 'What is the difference between pitching in Book vs. Convert?',
        a: 'Both Book and Convert send at least 80 pitches a month with full agent support, calendar management, personal assistance, event briefings, and monthly reporting. Convert specifically directs 10 of those monthly pitches toward higher value stages and adds a full stage-to-client sales funnel.',
      },
      {
        q: 'Do I have final approval over every event and podcast?',
        a: 'Yes. You approve the rooms and shows that fit your audience, calendar, and business goals before anything is locked in.',
      },
      {
        q: 'What happens in Launch before moving into full monthly pitching?',
        a: 'Launch is a 3-month program focused on building your offer, signature talk, assets, and landing page first, finishing Month 3 with 10 podcast pitches and a coaching debrief.',
      },
      {
        q: 'Are travel or event registration fees included?',
        a: 'No. Third-party costs including travel, event fees, software, hosting, and advertising are extra.',
      },
    ],
    closingCta: {
      leadPhrase: 'Stop chasing microphones.',
      keyPhrase: 'Run a real monthly pitch engine.',
      ctaLabel: 'Book a Strategy Call',
      secondaryLabel: 'Compare packages',
      secondaryHref: '/pricing',
    },
  },
  {
    slug: 'speaker-sales-funnel',
    pillar: 'grow',
    navLabel: 'Stage-to-Client Sales Funnels',
    shortDesc: 'Stage QR CTA, funnel pages, 5-email follow up, sales dashboard, and monthly upkeep.',
    eyebrow: 'Book & Convert',
    title: 'Stage-to-Client Sales Funnels',
    seoTitle: 'Stage-to-Client Sales Funnels for Speakers | SpeakUp Express',
    seoDescription:
      'Turn speaking appearances into qualified leads with a stage QR call to action, funnel pages, 5-email follow up, sales dashboard, and monthly upkeep.',
    summary:
      'Built for speakers who want a real sales system behind their talks. Connect every stage appearance to a QR code call to action, dedicated funnel pages, five follow-up emails, a sales dashboard with monthly review, and ongoing monthly funnel upkeep.',
    audience: 'Founders, consultants, and speakers turning live talks into client pipeline',
    outcome: 'Connected QR-to-funnel lead capture, 5-email follow up, and monthly dashboard reviews',
    hero: {
      titlePrimary: 'Turn every talk',
      titleItalic: 'into a sales system.',
      subtitle:
        'Applause fades fast when listeners have no structured way to take the next step. In Convert, we wire your stage QR call to action into dedicated funnel pages, five follow-up emails, a sales dashboard, and monthly optimization.',
      primaryCta: 'Book a Strategy Call',
      secondaryCta: 'See Funnel Deliverables',
      secondaryHref: '#service-bento',
    },
    risingAnswer: {
      question: 'How do you capture and follow up with leads directly from stage?',
      answerLead:
        'Every package includes a stage call to action with a QR code. Launch adds a landing page with tracking and three follow-up email templates. Convert upgrades that into a full system: dedicated funnel pages, a five-email sales sequence, a sales dashboard with monthly review, and monthly funnel upkeep (fixes plus one improvement every month).',
      visualKind: 'sales-funnel',
      highlights: [
        {
          label: 'Stage CTA with QR code',
          detail: 'Give listeners a zero-friction scan directly from your closing slide on live and virtual stages.',
        },
        {
          label: 'Funnel pages & 5-email follow up',
          detail: 'Capture warm audience interest and follow up automatically with a five-email sales sequence.',
        },
        {
          label: 'Sales dashboard & monthly upkeep',
          detail: 'Review performance monthly on your dashboard while we handle fixes and one funnel improvement every month.',
        },
      ],
    },
    bento: {
      heading: 'A structured path from audience seat to booked conversation',
      intro:
        'Instead of hoping attendees look you up days later, your closing slide feeds directly into a tracked funnel built for your offer. We build and maintain the system without making false promises on leads, sales, or revenue.',
      deliverablesHeading: 'Everything included in your stage sales funnel',
      deliverablesCta: {
        heading: 'Have questions about your funnel setup or need a custom flow?',
        subtext: 'Walk through your offer on a strategy call and we will match the right funnel scope to your plan.',
      },
      proof: {
        clientName: 'Philip Jayhawk Chan',
        clientRole: 'CEO & President, Lightspeed Investing · Dallas TAG Talks',
        headline: 'Teaching first on stage opens warm conversations for the business behind the mic',
        body: 'When a founder steps off a finance or leadership stage with a clear next step, engaged listeners already trust the expertise behind the company.',
        image: '/images/people/philip-jayhawk-chan.jpg',
        imageAlt: 'Portrait of Philip Jayhawk Chan, CEO and President of Lightspeed Investing',
        imagePosition: 'object-[0%_18%]',
        linkLabel: 'View speaker profile',
        linkHref: '/speakers/philip-jayhawk-chan',
      },
      processHeading: 'How your stage-to-client system launches and improves',
      process: [
        {
          phase: '01',
          title: 'Stage QR & Offer Alignment',
          detail: 'Connect your closing slide QR code directly to the offer and resource your audience wants most.',
        },
        {
          phase: '02',
          title: 'Funnel Pages & Tracking Build',
          detail: 'Build mobile-ready funnel pages and tracking so every room and podcast is measurable.',
        },
        {
          phase: '03',
          title: 'Five-Email Follow-Up Sequence',
          detail: 'Write and connect five structured follow-up emails that nurture scans into strategy calls.',
        },
        {
          phase: '04',
          title: 'Monthly Dashboard Review & Upkeep',
          detail: 'Review your sales dashboard together each month while we complete fixes and one targeted improvement.',
        },
      ],
      plansHeading: 'Funnel depth across packages',
      plansNote:
        'Convert includes a one-time setup fee to build the full funnel, dashboard, and tracking (see full details on our pricing page). Third-party software, hosting, and advertising costs are extra. Leads, sales, and revenue are never guaranteed.',
    },
    deliverables: [
      {
        heading: 'Stage CTA with QR Code',
        detail: 'Clean closing-slide QR call to action included across Launch, Book, and Convert.',
        icon: 'Share2',
        hoverIcon: 'Sparkles',
      },
      {
        heading: 'Dedicated Funnel Pages',
        detail: 'Multi-step mobile-ready funnel pages built to capture stage and podcast traffic.',
        icon: 'Layout',
        hoverIcon: 'Globe',
      },
      {
        heading: 'Five-Email Sales Follow Up',
        detail: 'Structured five-email sequence turning warm audience scans into conversations.',
        icon: 'Mail',
        hoverIcon: 'Check',
      },
      {
        heading: 'Sales Dashboard & Monthly Review',
        detail: 'Clear visibility on funnel activity reviewed with you every single month.',
        icon: 'TrendingUp',
        hoverIcon: 'SlidersHorizontal',
      },
      {
        heading: 'Monthly Funnel Upkeep',
        detail: 'Monthly technical fixes plus one concrete conversion improvement every month.',
        icon: 'SlidersHorizontal',
        hoverIcon: 'TrendingUp',
      },
      {
        heading: 'Higher Value Stage Alignment',
        detail: 'Convert pairs your funnel with 80+ monthly pitches, including 10 to higher value stages.',
        icon: 'Mic',
        hoverIcon: 'ArrowUpRight',
      },
    ],
    plans: [
      { name: 'Launch', href: '/pricing#launch', level: 'Stage QR CTA, landing page & 3 email templates' },
      { name: 'Book', href: '/pricing#book', level: 'Stage QR CTA included (funnel optional modularly)' },
      { name: 'Convert', href: '/pricing#convert', level: 'Funnel pages, 5 emails, dashboard & monthly upkeep' },
    ],
    faqs: [
      {
        q: 'Do you guarantee a specific number of leads, sales, or revenue from the funnel?',
        a: 'No. We never promise bookings, leads, sales, or revenue. We build a clean capture and follow-up system, track performance transparently in your monthly sales dashboard, and ship one improvement every month.',
      },
      {
        q: 'Why does Convert include a one-time setup fee?',
        a: 'The one-time setup fee covers architecting and building your dedicated funnel pages, QR tracking, five-email follow-up automation, and sales dashboard before monthly optimization begins.',
      },
      {
        q: 'What does monthly funnel upkeep include?',
        a: 'Every month in Convert, we handle technical fixes plus one focused funnel improvement informed by your monthly sales dashboard review.',
      },
      {
        q: 'Are funnel software, email tools, or hosting included?',
        a: 'No. Third-party costs such as software subscriptions, hosting, and paid advertising are extra and billed directly in your accounts so you keep full ownership.',
      },
      {
        q: 'Can I start in Launch or Book and add the full funnel later?',
        a: 'Yes. Launch already gives you a stage QR CTA, landing page with tracking, and three email templates. You can upgrade into Convert or add funnel modules whenever you are ready.',
      },
    ],
    closingCta: {
      leadPhrase: 'Stop leaving warm rooms',
      keyPhrase: 'without a follow-up system.',
      ctaLabel: 'Book a Strategy Call',
      secondaryLabel: 'Compare packages',
      secondaryHref: '/pricing',
    },
  },
  {
    slug: 'linkedin-content-growth',
    pillar: 'grow',
    navLabel: 'Content Editing & LinkedIn',
    shortDesc: 'Optional monthly add-on: content editing and LinkedIn management (4 to 8 posts/mo).',
    eyebrow: 'Add-on Module',
    title: 'Content Editing & LinkedIn Management',
    seoTitle: 'LinkedIn Content Growth for Speakers | SpeakUp Express',
    seoDescription:
      'Add content editing and LinkedIn management (4 to 8 posts a month) to any SpeakUp Express package to grow authority between stages.',
    summary:
      'Keep executive visibility compounding between talks. Add content editing and LinkedIn management to any package, covering 4 to 8 posts a month shaped in your voice.',
    audience: 'Founders and speakers adding consistent LinkedIn authority to any package',
    outcome: '4 to 8 edited LinkedIn posts per month (optional add-on)',
    hero: {
      titlePrimary: 'Content editing and',
      titleItalic: 'LinkedIn management.',
      subtitle:
        'Event directors and buyers check your LinkedIn profile before replying to a pitch. Add content editing and LinkedIn management to Launch, Book, or Convert to publish 4 to 8 sharp posts every month.',
      primaryCta: 'Book a Strategy Call',
      secondaryCta: 'See What Is Included',
      secondaryHref: '#service-bento',
    },
    risingAnswer: {
      question: 'How does the LinkedIn add-on support your speaking pipeline?',
      answerLead:
        'A single talk reaches one room for an hour. Repurposed into 4 to 8 edited LinkedIn posts and clips each month, that same expertise keeps your profile active when event directors, podcast hosts, and B2B buyers look you up.',
      visualKind: 'content-engine',
      highlights: [
        {
          label: 'Optional add-on to any package',
          detail: 'Combine cleanly with Launch, Book, or Convert, or review full add-on details on our pricing page.',
        },
        {
          label: '4 to 8 LinkedIn posts a month',
          detail: 'Consistent editorial posts and edited talk clips shaped from your real ideas and appearances.',
        },
        {
          label: 'Content editing included',
          detail: 'Turn recorded podcasts, panels, and talks into clean, executive-ready social media pieces.',
        },
      ],
    },
    bento: {
      heading: 'One live appearance turned into monthly LinkedIn momentum',
      intro:
        'Because this module is an optional add-on, you only include LinkedIn management and content editing if you want us running it alongside your package.',
      deliverablesHeading: 'Everything handled in the LinkedIn add-on',
      deliverablesCta: {
        heading: 'Want to pair LinkedIn management with your current plan?',
        subtext: 'Book a strategy call to review add-on options or build a custom content scope.',
      },
      proof: {
        clientName: 'Dr. Phillip T. Meade',
        clientRole: 'Transformational Leadership Expert · OPEX World Summit',
        headline: '“They have been instrumental in growing my LinkedIn presence and getting me booked for podcasts and stages.”',
        body: 'Pairing consistent LinkedIn posts with active monthly pitching creates a flywheel where organizers and B2B clients already recognize your expertise.',
        image: '/images/speakers/keynote-stage.webp',
        imageAlt: 'SpeakUp Express speakers commanding a live keynote room',
        imagePosition: 'object-[50%_14%]',
        linkLabel: 'View speaker profile',
        linkHref: '/speakers/dr-phillip-meade',
      },
      processHeading: 'How your monthly LinkedIn rhythm runs',
      process: [
        {
          phase: '01',
          title: 'Voice & LinkedIn Alignment',
          detail: 'Align your profile positioning, core themes, and executive tone around your target audience.',
        },
        {
          phase: '02',
          title: 'Talk & Podcast Clip Capture',
          detail: 'Pull strong moments from your recorded talks, podcasts, practice stages, and Q&A answers.',
        },
        {
          phase: '03',
          title: 'Content Editing & Writing',
          detail: 'Edit clips and draft 4 to 8 monthly LinkedIn posts in your voice for quick review.',
        },
        {
          phase: '04',
          title: 'Consistent Monthly Publishing',
          detail: 'Publish steadily across LinkedIn so organizers and buyers see active authority every week.',
        },
      ],
      plansHeading: 'Available with every package',
      plansNote:
        'Add content editing and social media (LinkedIn) management to any package for 4 to 8 posts a month, or select it modularly on our pricing page.',
    },
    deliverables: [
      {
        heading: '4 to 8 LinkedIn Posts / Month',
        detail: 'Steady weekly publishing cadence that keeps your executive profile active.',
        icon: 'Calendar',
        hoverIcon: 'Check',
      },
      {
        heading: 'Talk & Podcast Content Editing',
        detail: 'Clean video cuts and social clips pulled from your real talks and interviews.',
        icon: 'Clapperboard',
        hoverIcon: 'Film',
      },
      {
        heading: 'Founder-Voice Copywriting',
        detail: 'Posts drawn from your real operating stories rather than generic motivational templates.',
        icon: 'FileText',
        hoverIcon: 'Sparkles',
      },
      {
        heading: 'Executive LinkedIn Positioning',
        detail: 'Keep your headline and featured proof aligned with the stages you are pitching.',
        icon: 'Briefcase',
        hoverIcon: 'Award',
      },
      {
        heading: 'Stage & Podcast Amplification',
        detail: 'Highlight upcoming appearances and share takeaways right after each event.',
        icon: 'Radio',
        hoverIcon: 'Mic',
      },
      {
        heading: 'Flexible Monthly Add-On',
        detail: 'Attach to Launch, Book, or Convert anytime without rebuilding your core plan.',
        icon: 'SlidersHorizontal',
        hoverIcon: 'TrendingUp',
      },
    ],
    plans: [
      { name: 'Launch + Add-on', href: '/pricing#launch', level: 'Launch foundation + 4 to 8 LinkedIn posts/mo' },
      { name: 'Book + Add-on', href: '/pricing#book', level: 'Active stage booking + 4 to 8 LinkedIn posts/mo' },
      { name: 'Convert + Add-on', href: '/pricing#convert', level: 'Full booking & funnel + 4 to 8 LinkedIn posts/mo' },
    ],
    faqs: [
      {
        q: 'What is included in the social media add-on?',
        a: 'It includes content editing and LinkedIn management covering 4 to 8 posts a month, addable to Launch, Book, or Convert.',
      },
      {
        q: 'Will the LinkedIn posts actually sound like me instead of generic AI copy?',
        a: 'Yes. We pull directly from your talks, podcast answers, and coaching notes rather than inventing generic quotes, and you review posts before publishing.',
      },
      {
        q: 'How does LinkedIn management help with getting booked on stages?',
        a: 'Before confirming a speaker, event organizers frequently inspect LinkedIn. Seeing consistent authority posts and real stage clips lowers perceived risk when they evaluate your pitch.',
      },
      {
        q: 'Can I skip the LinkedIn add-on if I already have an internal content team?',
        a: 'Yes. Because content editing and LinkedIn management is an optional add-on, you never pay for it unless you want SpeakUp Express handling it. See our pricing page for full package options.',
      },
      {
        q: 'Does the add-on guarantee inbound leads or follower milestones?',
        a: 'No. We commit to delivering 4 to 8 edited LinkedIn posts per month consistently, without promising leads, sales, or revenue.',
      },
    ],
    closingCta: {
      leadPhrase: 'Let one live stage',
      keyPhrase: 'compound all month on LinkedIn.',
      ctaLabel: 'Book a Strategy Call',
      secondaryLabel: 'Compare packages',
      secondaryHref: '/pricing',
    },
  },
];
