import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HERO, type HeroSource } from '../../data/hero';
import { asset } from '../../lib/asset';
import { onFirstGesture } from '../../lib/autoplay';
import styles from './HeroVideo.module.css';

/** Breakpoint shared with the CSS and the <picture> poster below. */
const NARROW = '(max-width: 899px)';

/**
 * Chooses the file set once on mount:
 *  - phones get a portrait crop of the same footage,
 *  - normal screens get 1920×1080,
 *  - very wide screens get the largest file the variant has.
 */
function pickSource(): HeroSource {
  if (window.matchMedia(NARROW).matches) return HERO.mobile;
  return window.innerWidth >= 1900 ? HERO.wide : HERO.desktop;
}

const saveDataOn = (): boolean => {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(c?.saveData);
};

/**
 * Playback state of the decorative Hero video. There is no visible control: the video is muted,
 * looping and `aria-hidden`. Users who ask for less motion (or enable data saving) get the poster
 * only; if the browser blocks autoplay (e.g. iOS Low Power Mode) playback starts on the first tap.
 */
export function useHeroPlayback() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source] = useState<HeroSource>(pickSource);
  const [ready, setReady] = useState(false);
  const enabled = !reduce && !saveDataOn();

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !enabled) return;
    v.muted = true; // must be set as a property for autoplay to be allowed in every browser
    let stopGesture = () => undefined as void;
    const start = () => {
      void v.play().catch(() => {
        stopGesture();
        stopGesture = onFirstGesture(() => void v.play().catch(() => undefined));
      });
    };
    start();

    // Save CPU and battery: play only while the Hero is on screen
    let watch: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      watch = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else v.pause();
      });
      watch.observe(v);
    }
    return () => {
      stopGesture();
      watch?.disconnect();
    };
  }, [enabled]);

  return { videoRef, source, enabled, ready, setReady };
}

export type HeroPlayback = ReturnType<typeof useHeroPlayback>;

/**
 * The centrepiece of the Hero: a full-bleed muted looping video.
 * The poster is the video's own first frame, so the video fades in without a jump.
 */
export function HeroVideo({ playback }: { playback: HeroPlayback }) {
  const { t } = useTranslation();
  const { videoRef, source, enabled, ready, setReady } = playback;
  const [mw, mh] = HERO.posterSize.mobile;
  const [dw, dh] = HERO.posterSize.desktop;

  return (
    <div className={styles.media}>
      <picture>
        <source media={NARROW} srcSet={asset(HERO.poster.mobile)} width={mw} height={mh} />
        <img
          className={styles.poster}
          src={asset(HERO.poster.desktop)}
          width={dw}
          height={dh}
          alt={t(HERO.altKey)}
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      {enabled && (
        <video
          ref={videoRef}
          className={styles.video}
          data-ready={ready}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
        >
          {source.videos.map((s) => (
            <source key={s.file} src={asset(`videos/${s.file}`)} type={s.type} />
          ))}
        </video>
      )}
    </div>
  );
}
