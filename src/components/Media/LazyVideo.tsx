import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { asset } from '../../lib/asset';
import { onFirstGesture } from '../../lib/autoplay';
import styles from './LazyVideo.module.css';

interface LazyVideoProps {
  /** File names inside /public/videos without extension (mp4 + webm are expected) */
  name: string;
  /** Poster path inside /public */
  poster: string;
  width: number;
  height: number;
  /** Accessible description of what the video shows */
  label: string;
  className?: string;
}

/**
 * Secondary muted looping video. The file is requested only when the element
 * is about to enter the viewport and playback pauses once it leaves it.
 * Decorative: no visible controls. Reduced-motion users get the poster only;
 * if the browser blocks autoplay, playback starts on the first tap.
 */
export function LazyVideo({ name, poster, width, height, label, className }: LazyVideoProps) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false); // close enough to start downloading
  const allowed = !reduce; // autoplay permitted
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setNear(true);
      return;
    }
    const load = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          load.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    load.observe(el);
    return () => load.disconnect();
  }, []);

  // Pause when scrolled away, resume when back (saves CPU / battery)
  useEffect(() => {
    const el = wrapRef.current;
    const v = videoRef.current;
    if (!el || !v || !allowed || !('IntersectionObserver' in window)) return;
    v.muted = true;
    let stopGesture = () => undefined as void;
    const play = () =>
      void v.play().catch(() => {
        stopGesture();
        stopGesture = onFirstGesture(() => void v.play().catch(() => undefined));
      });
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
      else v.pause();
    });
    watch.observe(el);
    return () => {
      stopGesture();
      watch.disconnect();
    };
  }, [near, allowed]);

  const base = `videos/${name}`;
  return (
    <div
      ref={wrapRef}
      className={[styles.wrap, className].filter(Boolean).join(' ')}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <img
        className={styles.poster}
        src={asset(poster)}
        width={width}
        height={height}
        alt={label}
        loading="lazy"
        decoding="async"
      />
      {near && allowed && (
        <video
          ref={videoRef}
          className={styles.video}
          data-ready={ready}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          width={width}
          height={height}
          onPlaying={() => setReady(true)}
        >
          <source src={asset(`${base}.mp4`)} type="video/mp4" />
          <source src={asset(`${base}.webm`)} type="video/webm" />
        </video>
      )}
    </div>
  );
}
