export interface Testimonial {
  name: string;
  role: string | null;
  quote: string;
  portrait: string;
  pos: string;
  href: string | null;
  external?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Philip Jayhawk Chan',
    role: 'CEO & President, Lightspeed Investing · Dallas TAG Talks',
    quote:
      'Today I have more publicity than I could have imagined, and they continue to book me for bigger stages.',
    portrait: '/images/people/philip-jayhawk-chan.jpg',
    pos: 'object-center',
    href: '/speakers/philip-jayhawk-chan',
  },
  {
    name: 'Angie Pichardo',
    role: 'Motivational Speaker & Life Coach · Founder, Grace After the Grave',
    quote:
      'They really made me feel like I have a dedicated team behind me as I continue to grow and build my brand.',
    portrait: '/images/people/angie.webp',
    pos: 'object-[50%_36%]',
    href: 'https://graceafterthegrave.com/',
    external: true,
  },
  {
    name: 'Dr. Phillip T. Meade',
    role: 'CEO of Gallaher Edge · OPEX World Summit',
    quote:
      "They've been instrumental in growing my LinkedIn presence and getting me booked for podcasts and stages I wouldn't have had access to on my own.",
    portrait: '/images/people/philip-meade.webp',
    pos: 'object-[38%_18%]',
    href: '/speakers/dr-phillip-meade',
  },
];
