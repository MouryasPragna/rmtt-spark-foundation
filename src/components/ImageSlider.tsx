import { useEffect, useState } from 'react';
import { useCarouselPlayback } from '../hooks/useCarouselPlayback';
import styles from './ImageSlider.module.css';

export interface Slide { src: string; alt: string; label: string }

const SLIDE_MS = 4000;

/**
 * Cross-fading image slider used beside product copy (PCD Tools, Brazed Carbide): a new image every
 * 4 s, with a label and dots. Pauses on hover, keyboard focus or touch; no autoplay under reduced
 * motion. Every slide sits in one fixed frame (`ratio`, e.g. "495 / 840") so nothing jumps.
 */
export default function ImageSlider({ slides, ratio, width, height, background = '#fafafa', label, eager = false }: {
  slides: Slide[]; ratio: string; width: number; height: number; background?: string; label: string; eager?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const { playing, interactionProps } = useCarouselPlayback(slides.length);
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex(i => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [playing, index, slides.length]);
  return (
    <div className={styles.slider} {...interactionProps} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className={styles.slides} style={{ aspectRatio: ratio, background }}>
        {slides.map((slide, i) => (
          <img key={slide.label} src={slide.src} alt={slide.alt} width={width} height={height}
            loading={eager && i === 0 ? 'eager' : 'lazy'} decoding="async" draggable={false}
            className={i === index ? styles.active : undefined} aria-hidden={i === index ? undefined : true} />
        ))}
      </div>
      <p className={styles.label} aria-live="polite">{slides[index].label}</p>
      <div className={styles.dots}>
        {slides.map((slide, i) => (
          <button key={slide.label} type="button" className={styles.dot} aria-label={`Show image ${i + 1}: ${slide.label}`}
            aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
