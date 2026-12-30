import { SITE } from './site';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department?: string;
  linkedin?: string;
  portrait: string;
  cutout: string;
  founder: boolean;
  blobPath: string;
  clipPath: string;
  imgX: number;
  imgY: number;
  imgW: number;
  imgH: number;
}

/**
 * Single source of truth for the SpeakUp Express team displayed in `/about`
 * (Tower Floor 1 and static mobile fallback).
 *
 * Pre-launch TODO:
 * - Replace `role: 'SpeakUp Express Team'` with confirmed job titles, last names,
 *   and verified LinkedIn URLs for Daniel, Enyerberth, Everth, Hugo, Jhon, and Oriana
 *   once signed off by Sebastián Uzcátegui.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'daniel',
    name: 'Daniel',
    role: 'SpeakUp Express Team',
    portrait: '/images/team/daniel.webp',
    cutout: '/images/team/cutouts/daniel.webp',
    founder: false,
    blobPath:
      'M98,44 C138,34 192,66 196,116 C200,168 164,216 108,218 C54,220 18,176 26,120 C32,76 58,54 98,44 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,116 L196,116 C200,168 164,216 108,218 C54,220 18,176 26,120 L-40,120 Z',
    imgX: 18,
    imgY: 2,
    imgW: 184,
    imgH: 230,
  },
  {
    id: 'sebastian-uzcategui',
    name: SITE.founderName,
    role: SITE.founderRole,
    linkedin: SITE.social.founderLinkedIn,
    portrait: '/images/team/sebastian.webp',
    cutout: '/images/team/cutouts/sebastian.webp',
    founder: true,
    blobPath:
      'M118,48 C158,38 188,68 186,118 C184,166 154,212 104,218 C54,224 24,186 30,136 C36,88 72,59 118,48 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,118 L186,118 C184,166 154,212 104,218 C54,224 24,186 30,136 L-40,136 Z',
    imgX: 16,
    imgY: 2,
    imgW: 188,
    imgH: 235,
  },
  {
    id: 'enyerberth',
    name: 'Enyerberth',
    role: 'SpeakUp Express Team',
    portrait: '/images/team/enyerberth.webp',
    cutout: '/images/team/cutouts/enyerberth.webp',
    founder: false,
    blobPath:
      'M108,42 C152,36 184,74 188,124 C192,172 158,214 112,218 C62,222 26,184 32,130 C38,78 68,48 108,42 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,124 L188,124 C192,172 158,214 112,218 C62,222 26,184 32,130 L-40,130 Z',
    imgX: 18,
    imgY: 4,
    imgW: 184,
    imgH: 230,
  },
  {
    id: 'everth',
    name: 'Everth',
    role: 'SpeakUp Express Team',
    portrait: '/images/team/everth.webp',
    cutout: '/images/team/cutouts/everth.webp',
    founder: false,
    blobPath:
      'M112,46 C158,42 192,76 186,128 C180,178 148,216 102,218 C54,220 22,182 28,132 C34,82 70,50 112,46 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,128 L186,128 C180,178 148,216 102,218 C54,220 22,182 28,132 L-40,132 Z',
    imgX: 10,
    imgY: -26,
    imgW: 200,
    imgH: 250,
  },
  {
    id: 'hugo',
    name: 'Hugo',
    role: 'SpeakUp Express Team',
    portrait: '/images/team/hugo.webp',
    cutout: '/images/team/cutouts/hugo.webp',
    founder: false,
    blobPath:
      'M104,44 C148,38 186,70 190,120 C194,170 160,216 106,218 C56,220 22,180 28,128 C34,78 64,50 104,44 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,120 L190,120 C194,170 160,216 106,218 C56,220 22,180 28,128 L-40,128 Z',
    imgX: 16,
    imgY: 6,
    imgW: 188,
    imgH: 235,
  },
  {
    id: 'jhon',
    name: 'Jhon',
    role: 'SpeakUp Express Team',
    portrait: '/images/team/jhon.webp',
    cutout: '/images/team/cutouts/jhon.webp',
    founder: false,
    blobPath:
      'M114,44 C156,40 190,72 186,122 C182,174 146,216 98,218 C50,220 20,180 28,126 C36,74 72,48 114,44 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,122 L186,122 C182,174 146,216 98,218 C50,220 20,180 28,126 L-40,126 Z',
    imgX: 18,
    imgY: 4,
    imgW: 184,
    imgH: 230,
  },
  {
    id: 'oriana',
    name: 'Oriana',
    role: 'SpeakUp Express Team',
    portrait: '/images/team/oriana.webp',
    cutout: '/images/team/cutouts/oriana.webp',
    founder: false,
    blobPath:
      'M106,46 C150,36 186,68 190,122 C194,174 156,218 106,218 C56,218 22,178 28,124 C34,76 66,56 106,46 Z',
    clipPath:
      'M-40,-80 L260,-80 L260,122 L190,122 C194,174 156,218 106,218 C56,218 22,178 28,124 L-40,124 Z',
    imgX: 10,
    imgY: -22,
    imgW: 200,
    imgH: 250,
  },
];
