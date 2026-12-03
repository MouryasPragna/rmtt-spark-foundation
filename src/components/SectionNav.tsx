import { useEffect, useState } from 'react';
import styles from './SectionNav.module.css';

/**
 * "On this page" tabs, sticky under the header, marking the section in view (same look as the About
 * page's section tabs). A tab scrolls smoothly to its section and keeps the #section in the address.
 */
export default function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setCurrent(visible.target.id);
    }, { rootMargin: '-140px 0px -55% 0px' });
    sections.forEach(section => { const el = document.getElementById(section.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [sections]);
  return (
    <nav className={styles.nav} aria-label="On this page">
      <div className={`container ${styles.inner}`}>
        {sections.map(section => (
          <a key={section.id} href={`#${section.id}`} className={styles.link} aria-current={current === section.id ? 'true' : undefined} onClick={event => {
            const target = document.getElementById(section.id);
            if (!target) return;
            event.preventDefault();
            const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
            history.replaceState(null, '', `#${section.id}`);
            setCurrent(section.id);
          }}>{section.label}</a>
        ))}
      </div>
    </nav>
  );
}
