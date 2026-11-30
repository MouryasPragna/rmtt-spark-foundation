import type { ReactNode } from 'react';
import styles from './PageHero.module.css';

type Props = {
  image: string;
  alt: string;
  children: ReactNode;
  tools?: boolean;
  /** object-position for the photo, e.g. '75% 50%' to keep a tool on the right in frame. */
  focus?: string;
  /** Darken the left (text) side only and let the photo show on the right. */
  fade?: boolean;
};

/** Shared image hero; tool photographs stay fully visible without cropping. */
export default function PageHero({ image, alt, children, tools = false, focus, fade = false }: Props) {
  const src = /^(https?:|data:|\/)/.test(image) ? image : `${import.meta.env.BASE_URL}${image}`;
  const photo = <img className={styles.photo} src={src} alt={alt} width={1600} height={600} fetchPriority="high" decoding="async" style={focus ? { objectPosition: focus } : undefined} />;
  return (
    <section className={`${styles.hero} ${tools ? styles.tools : ''} ${fade ? styles.fade : ''}`} data-page-hero>
      {fade && <img className={styles.photoBlur} src={src} alt="" aria-hidden="true" width={1600} height={600} decoding="async" />}
      {!tools && photo}
      <div className={`container ${styles.content}`}>{fade ? <div className={styles.glass}>{children}</div> : children}</div>
      {tools && photo}
    </section>
  );
}