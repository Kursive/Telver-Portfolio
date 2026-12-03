/**
 * Hero media sets. The site ships one Hero per build:
 *   studio  — the main Hero: the dark studio story (sits, stands, walks to the camera, close-up), default
 *   classic — the earlier street-portrait alternative, kept for reference: `npm run build:classic`
 * The variant is chosen at build time (VITE_HERO_VARIANT=classic for the alternative),
 * so every deployed site contains exactly one Hero.
 */
export type HeroVariant = 'classic' | 'studio';

export const HERO_VARIANT: HeroVariant = import.meta.env.VITE_HERO_VARIANT === 'classic' ? 'classic' : 'studio';

export interface HeroSource {
  /** Files in /public/videos, MP4 first, WebM as the fallback for browsers without H.264 */
  videos: Array<{ file: string; type: 'video/mp4' | 'video/webm' }>;
}

export interface HeroSet {
  /** i18n key of the poster's alt text */
  altKey: string;
  poster: { mobile: string; desktop: string };
  posterSize: { mobile: [number, number]; desktop: [number, number] };
  mobile: HeroSource;
  desktop: HeroSource;
  /** ≥ 1900 px wide screens */
  wide: HeroSource;
}

const mp4 = (file: string) => ({ file: `${file}.mp4`, type: 'video/mp4' as const });
const webm = (file: string) => ({ file: `${file}.webm`, type: 'video/webm' as const });

export const HERO_SETS: Record<HeroVariant, HeroSet> = {
  classic: {
    altKey: 'hero.mediaAlt',
    poster: { mobile: 'images/posters/hero-mobile.webp', desktop: 'images/posters/hero-1920.webp' },
    posterSize: { mobile: [960, 1440], desktop: [1920, 1080] },
    mobile: { videos: [mp4('hero-mobile'), webm('hero-mobile')] },
    desktop: { videos: [mp4('hero-1920'), webm('hero-1920')] },
    wide: { videos: [mp4('hero-2560'), webm('hero-1920')] },
  },
  studio: {
    altKey: 'hero.mediaAltStudio',
    poster: { mobile: 'images/posters/hero-studio-mobile.webp', desktop: 'images/posters/hero-studio-1920.webp' },
    posterSize: { mobile: [960, 1440], desktop: [1920, 1080] },
    mobile: { videos: [mp4('hero-studio-mobile'), webm('hero-studio-mobile')] },
    desktop: { videos: [mp4('hero-studio-1920'), webm('hero-studio-1920')] },
    // the master is 4K, so very wide screens get a 2560×1440 encode
    wide: { videos: [mp4('hero-studio-2560'), webm('hero-studio-1920')] },
  },
};

export const HERO = HERO_SETS[HERO_VARIANT];
