import { useEffect, useRef, useState } from 'react';

/**
 * Text with one figure that counts up from zero the first time it scrolls into view, e.g.
 * text "35% lower basic tool cost", count "35%". The pre-rendered HTML and the first client render
 * show the final text, so nothing changes without JavaScript. A figure already on screen when the
 * page opens, or with reduced motion, stays as it is (same rule as the site's scroll motion).
 */
export default function CountUpText({ text, count }: { text: string; count?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<string | null>(null);
  const at = count ? text.indexOf(count) : -1;
  const match = count ? /^(\d+(?:\.\d+)?)(.*)$/.exec(count) : null;

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || at < 0 || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const target = parseFloat(match[1]);
    const decimals = match[1].split('.')[1]?.length ?? 0;
    const format = (v: number) => v.toFixed(decimals) + match[2];
    setShown(format(0));
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1000);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(t < 1 ? format(target * eased) : null);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!count || at < 0 || !match) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>{shown ?? count}</span>
      {text.slice(at + count.length)}
    </>
  );
}
