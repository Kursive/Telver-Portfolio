import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * One site, two possible Hero videos (they differ only in the Hero):
 *   npm run build          → dist/          (studio: dark studio story — the main Hero)
 *   npm run build:classic  → dist-classic/  (the earlier street portrait, `--mode classic` → .env.classic)
 * Variant-specific media of the other variant is removed from the output, so each build ships one Hero only.
 *
 * Optional absolute-URL meta tags (canonical, og:url, og:image) are only emitted when
 * VITE_SITE_URL is set, e.g. VITE_SITE_URL=https://telver.pages.dev
 */
const VARIANT_FILES = {
  classic: [
    'videos/hero-1920.mp4',
    'videos/hero-1920.webm',
    'videos/hero-2560.mp4',
    'videos/hero-mobile.mp4',
    'videos/hero-mobile.webm',
    'images/posters/hero-1920.webp',
    'images/posters/hero-mobile.webp',
    'og-image-classic.jpg',
  ],
  studio: [
    'videos/hero-studio-1920.mp4',
    'videos/hero-studio-1920.webm',
    'videos/hero-studio-2560.mp4',
    'videos/hero-studio-mobile.mp4',
    'videos/hero-studio-mobile.webm',
    'images/posters/hero-studio-1920.webp',
    'images/posters/hero-studio-mobile.webp',
    'og-image.jpg',
  ],
} as const;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');
  const variant: 'classic' | 'studio' = env.VITE_HERO_VARIANT === 'classic' ? 'classic' : 'studio';
  const other = variant === 'studio' ? 'classic' : 'studio';
  const outDir = variant === 'studio' ? 'dist' : 'dist-classic';
  const poster =
    variant === 'studio'
      ? { mobile: 'images/posters/hero-studio-mobile.webp', desktop: 'images/posters/hero-studio-1920.webp' }
      : { mobile: 'images/posters/hero-mobile.webp', desktop: 'images/posters/hero-1920.webp' };
  const og = variant === 'studio' ? 'og-image.jpg' : 'og-image-classic.jpg';

  return {
    plugins: [
      react(),
      {
        name: 'site-meta',
        transformIndexHtml(html: string) {
          const block = /[ \t]*<!--site-url:start-->[\s\S]*?<!--site-url:end-->\n?/;
          const withHero = html
            .replaceAll('__HERO_POSTER_MOBILE__', poster.mobile)
            .replaceAll('__HERO_POSTER_DESKTOP__', poster.desktop)
            .replaceAll('__OG_IMAGE__', og);
          return siteUrl ? withHero.replaceAll('__SITE_URL__', siteUrl) : withHero.replace(block, '');
        },
      },
      {
        name: 'prune-other-variant',
        apply: 'build',
        closeBundle() {
          for (const file of VARIANT_FILES[other]) rmSync(resolve(outDir, file), { force: true });
        },
      },
    ],
    server: { host: true, port: 5173 },
    preview: { host: true, port: 4173 },
    build: { outDir, target: 'es2020', sourcemap: false, chunkSizeWarningLimit: 700 },
  };
});
