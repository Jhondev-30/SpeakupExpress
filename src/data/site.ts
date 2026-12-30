/**
 * Single source of truth for SpeakUp Express site metadata,
 * verified Calendly URLs, official social profiles, and contact details.
 *
 * Pre-launch TODO:
 * - Confirm final domain (update `fallbackOrigin` here and `site` in `astro.config.mjs`).
 * - Set `contact.email` and `contact.phone*` once verified: Footer, Contact, Legal,
 *   and JSON-LD `Organization` will render them automatically.
 */
export const SITE = {
  name: 'SpeakUp Express',
  founderName: 'Sebastián Uzcátegui',
  founderRole: 'Founder & Keynote Speaker',
  fallbackOrigin: 'https://speakupexpress.com',

  calendly: {
    speaker: 'https://calendly.com/stocksuniversity/speak-up',
    organizer:
      'https://calendly.com/stocksuniversity/speak-up-express-event-organizer-collaboration',
    freeMasterclass:
      'https://calendly.com/stocksuniversity/speaking-masterclass-sebastian-uzcategui',
  },

  // Business phone is verified and active. Email stays null until final domain inbox is confirmed.
  contact: {
    email: null as string | null,
    emailHref: null as string | null,
    eventsEmailHref: null as string | null,
    bookingRecipients: ['jhon@speakup.express', 'sebastian@speakup.express'] as const,
    phone: '+1-407-952-4871' as string | null,
    phoneHref: 'tel:+14079524871' as string | null,
    phoneDisplay: '+1 (407) 952-4871' as string | null,
  },

  social: {
    companyLinkedIn: 'https://www.linkedin.com/company/speakup.express/',
    founderLinkedIn: 'https://www.linkedin.com/in/sebastiandeltoro/',
    founderInstagram: 'https://www.instagram.com/sebastian.uzcate/',
  },

  organizationSameAs: [
    'https://www.linkedin.com/company/speakup.express/',
  ] as string[],

  founderSameAs: [
    'https://www.linkedin.com/in/sebastiandeltoro/',
    'https://www.instagram.com/sebastian.uzcate/',
  ] as string[],
} as const;
