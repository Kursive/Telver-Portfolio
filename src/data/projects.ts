/**
 * Portfolio data. Add a project = add an object to PROJECTS + its texts to
 * both locale files under `projects.<slug>` (see README → «Добавление проектов»).
 * A project is a cover: it has no case-study page, the cover leads to `dprofileUrl`.
 * Only real, provided materials belong here.
 */

export type CategoryId = 'branding' | 'graphic' | 'marketing' | 'digital' | 'uiux' | 'web';

/** Filter order on the Work page. Categories without projects are hidden automatically. */
export const CATEGORY_ORDER: CategoryId[] = ['branding', 'graphic', 'marketing', 'digital', 'uiux', 'web'];

export interface ProjectImage {
  /** Unique within the project; also the key of its alt text: projects.<slug>.alt.<id> */
  id: string;
  /** Path inside /public without width suffix and extension */
  base: string;
  /** Available widths: files are `${base}-${width}.webp` */
  widths: number[];
  /** Intrinsic size of the largest file (prevents layout shift) */
  width: number;
  height: number;
}

export type Block =
  /** One wide image. `size` limits the width of tall / small images; `frameless` drops the outline for
   *  images that bring their own rounded frame or background. */
  | { id: string; type: 'full'; image: ProjectImage; size?: 'medium' | 'narrow'; frameless?: boolean }
  /** A row of portrait screens or banners (2 → centred pair, 3+ → wraps in a grid). */
  | { id: string; type: 'phones'; images: ProjectImage[] };

export interface Project {
  id: string;
  slug: string;
  /** Brand / project name — never translated */
  title: string;
  categories: CategoryId[];
  /** Key of projectTypes.* in locales */
  projectType: 'landing' | 'site-screens' | 'homepage' | 'creatives' | 'banners' | 'banners-site' | 'email';
  /** Leave empty when "desktop / mobile" does not apply (e.g. banners) — the row is hidden */
  versions: Array<'desktop' | 'mobile'>;
  /** Shown in «Кейсы» on the home page; every project is listed on /work */
  featured?: boolean;
  /** Wide image for cards */
  cover: ProjectImage;
  /** Optional phone screen that peeks over the cover */
  coverPhone?: ProjectImage;
  /** Case on Dprofile. The cover opens it in a new tab; without it the cover is just a picture
   *  (the link for the remaining projects will be added later). */
  dprofileUrl?: string;
  /** Case-study body, rendered top to bottom. Texts: projects.<slug>.blocks.<block.id> */
  blocks: Block[];
  /** Set only if confirmed: 'concept' | 'personal' */
  status?: 'concept' | 'personal';
}

const img = (
  slug: string,
  name: string,
  widths: number[],
  width: number,
  height: number,
  id = name,
): ProjectImage => ({ id, base: `images/projects/${slug}/${name}`, widths, width, height });

// --- Riga-Life ---------------------------------------------------------------
const RL = 'riga-life';
const rlDesktop = [960, 1600, 1920];
const rlMobile = [375, 750];
const rlHero = img(RL, 'desktop-hero', rlDesktop, 1920, 1070);
const rlReasons = img(RL, 'desktop-reasons', rlDesktop, 1920, 1070);
const rlDocs = img(RL, 'desktop-documents', rlDesktop, 1920, 1106);
const rlMobHero = img(RL, 'mobile-b-hero', rlMobile, 750, 1860, 'mobile-hero');

// --- Hasko -------------------------------------------------------------------
const HK = 'hasko';
const hkWidths = [960, 1600, 2400];
const hkHero = img(HK, 'hero', hkWidths, 3200, 1800);
const hkEstimate = img(HK, 'estimate', hkWidths, 3200, 1800);
const hkEstimate2 = img(HK, 'estimate-2', hkWidths, 3840, 1858);
const hkApp = img(HK, 'app', [960, 1600, 1920], 1920, 960);

// --- LAD: 9:16 creatives -----------------------------------------------------
const LD = 'lad';
const ldCover = img(LD, 'cover', [960, 1600, 1920], 1920, 1080);
const ldBoard = img(LD, 'formats', [1200, 2000, 3014], 3014, 3834);
const ldBanner = (n: number) => img(LD, `banner-${n}`, [380, 570], 570, 1015);
const ldMockup = img(LD, 'mockup', [640, 1025], 1025, 1571);

// --- Ели-Estate: horizontal 2:1 banners + the first screen of the site -----------
const EL = 'eli-estate';
const elCover = img(EL, 'cover', [960, 1600, 1920], 2290, 1288);
const elBest = img(EL, 'banner-best', [960, 1600, 2576], 2576, 1288);
const elAward = img(EL, 'banner-award', [640, 1064], 1064, 532);
const elBanner800 = img(EL, 'banner-800m', [960, 1600, 2576], 2576, 1288);
const elSite = img(EL, 'site-first-screen', [960, 1339], 1339, 754);

// --- МЕДСИ SmartMed: e-mail newsletters -------------------------------------------------
const MS = 'medsi-smartmed';
const msCover = img(MS, 'cover', [960, 1600, 1920], 1920, 1080);
const msPayment = img(MS, 'email-payment', [400, 659], 659, 3405);
const msVitamin = img(MS, 'email-vitamin-d', [400, 659], 659, 2913);

// --- Brand&Agency: a long one-page website -------------------------------------
const BA = 'brand-agency';
const baCover = img(BA, 'cover', [960, 1600, 1920], 2253, 1267);
const baPage = img(BA, 'page', [800, 1400, 2349], 2349, 6432);

export const PROJECTS: Project[] = [
  {
    id: 'riga-life',
    slug: 'riga-life',
    title: 'Riga-Life',
    categories: ['web', 'uiux', 'digital'],
    projectType: 'landing',
    versions: ['desktop', 'mobile'],
    featured: true,
    dprofileUrl: 'https://dprofile.ru/case/198234/riga-laif',
    cover: rlHero,
    coverPhone: rlMobHero,
    blocks: [
      { id: 'desktop-hero', type: 'full', image: rlHero },
      { id: 'desktop-reasons', type: 'full', image: rlReasons },
      { id: 'desktop-documents', type: 'full', image: rlDocs },
      { id: 'mobile-hero', type: 'phones', images: [rlMobHero] },
      {
        id: 'mobile-reasons',
        type: 'phones',
        images: [
          img(RL, 'mobile-a-reasons', rlMobile, 750, 1566),
          img(RL, 'mobile-b-reasons', rlMobile, 750, 1566),
        ],
      },
      {
        id: 'mobile-documents',
        type: 'phones',
        images: [
          img(RL, 'mobile-a-documents', rlMobile, 750, 2132),
          img(RL, 'mobile-b-documents', rlMobile, 750, 2132),
        ],
      },
    ],
  },
  {
    id: 'hasko',
    slug: 'hasko',
    title: 'Hasko',
    categories: ['web', 'digital'],
    projectType: 'site-screens',
    versions: ['desktop'],
    featured: true,
    dprofileUrl: 'https://dprofile.ru/case/197500/hasko-sait-premialnogo-zagorodnogo-stroitelstva',
    cover: hkHero,
    blocks: [
      { id: 'hero', type: 'full', image: hkHero },
      { id: 'estimate', type: 'full', image: hkEstimate },
      { id: 'estimate-2', type: 'full', image: hkEstimate2 },
      { id: 'app', type: 'full', image: hkApp },
    ],
  },
  {
    id: 'eli-estate',
    slug: 'eli-estate',
    title: 'Ели-Estate',
    categories: ['graphic', 'marketing', 'web'],
    projectType: 'banners-site',
    versions: [],
    featured: true,
    cover: elCover,
    blocks: [
      { id: 'site-first-screen', type: 'full', image: elSite, size: 'medium' },
      { id: 'banner-best', type: 'full', image: elBest },
      { id: 'banner-800m', type: 'full', image: elBanner800 },
      { id: 'banner-award', type: 'full', image: elAward, size: 'medium' },
    ],
  },
  {
    id: 'medsi-smartmed',
    slug: 'medsi-smartmed',
    title: 'SmartMed',
    categories: ['graphic', 'digital', 'marketing'],
    projectType: 'email',
    versions: [],
    featured: true,
    cover: msCover,
    blocks: [{ id: 'emails', type: 'phones', images: [msPayment, msVitamin] }],
  },
  {
    id: 'lad',
    slug: 'lad',
    title: 'LAD',
    categories: ['marketing', 'graphic', 'digital'],
    projectType: 'creatives',
    versions: ['mobile'],
    featured: true,
    dprofileUrl: 'https://dprofile.ru/case/196889/reklamnye-kreativy-dlia-targeta-kompaniia-lad',
    cover: ldCover,
    blocks: [
      { id: 'formats', type: 'full', image: ldBoard, size: 'medium', frameless: true },
      { id: 'selected', type: 'phones', images: [1, 2, 3, 4].map(ldBanner) },
      { id: 'mockup', type: 'full', image: ldMockup, size: 'narrow', frameless: true },
    ],
  },
  {
    id: 'brand-agency',
    slug: 'brand-agency',
    title: 'Brand&Agency',
    categories: ['web', 'uiux', 'digital'],
    projectType: 'homepage',
    versions: ['desktop'],
    cover: baCover,
    blocks: [{ id: 'page', type: 'full', image: baPage, size: 'medium', frameless: true }],
  },
];

/** Projects for the «Кейсы» section on the home page. */
export const FEATURED_PROJECTS = (): Project[] => PROJECTS.filter((p) => p.featured);

/** Categories that actually contain projects, in display order. */
export const usedCategories = (): CategoryId[] =>
  CATEGORY_ORDER.filter((c) => PROJECTS.some((p) => p.categories.includes(c)));
