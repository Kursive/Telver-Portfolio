/**
 * Contact details and identity. Everything here is confirmed by the designer —
 * do not add phone numbers, addresses or other socials that are not.
 */
export const SITE = {
  name: 'Vladimir Telver',
  telegramUrl: 'https://t.me/telverx',
  telegramHandle: '@telverx',
  telegramChannelUrl: 'https://t.me/design_v_plus',
  telegramChannelHandle: '@design_v_plus',
  instagramUrl: 'https://www.instagram.com/vova.telver/',
  instagramHandle: '@vova.telver',
  email: 'vovatelver@gmail.com',
  emailUrl: 'mailto:vovatelver@gmail.com',
  dprofileUrl: 'https://dprofile.ru/telverx',
  dprofileHandle: 'dprofile.ru/telverx',
} as const;

/** Everyone the designer has worked with, in display order (About → «Мои клиенты»). Names live in locales (clients.*). */
export const CLIENT_IDS = [
  'vseinstrumenti',
  'rigalife',
  'elistate',
  'hasko',
  'lad',
  'medsi',
  'hardcore',
  'greek',
  'momi',
  'e1card',
  'targetpoint',
  'vsesorta',
] as const;
export type ClientId = (typeof CLIENT_IDS)[number];

/** The shorter list shown on the Hero card. */
export const HERO_CLIENT_IDS = ['vseinstrumenti', 'rigalife', 'elistate', 'hasko', 'lad', 'medsi'] as const satisfies readonly ClientId[];
