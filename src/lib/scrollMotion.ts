/**
 * Site-wide scroll motion (website build standards, "Motion & scroll"):
 * - Section headings: the heading text rises into place line by line (each line slides up from
 *   behind a mask, 110ms apart) while the eyebrow, intro and link fade up after it. Other single
 *   blocks and closing bands fade in with a 36px rise (800ms, once).
 * - Photos (product photos, studio bands, split photos) are revealed by a left-to-right clip wipe
 *   while the picture inside drifts from 106% to 100% scale.
 * - Groups (card grids, lists, spec table rows) reveal their children 120ms apart (six steps).
 * - Reveals start when an element is 15% of the screen height into view, so the motion happens
 *   where the visitor is looking rather than at the bottom edge.
 * - Lazy images fade in when they finish loading instead of popping in.
 *
 * Elements are tagged here, client-side, after hydration — never in the markup — so the
 * pre-rendered HTML stays fully visible without JavaScript. Anything already on screen when
 * it is tagged is marked shown straight away, so nothing above the fold flickers. Visitors who
 * ask for reduced motion get no hiding and no transitions at all.
 *
 * Opt-in is by selector (below) rather than per-page wiring, so a new page that uses the shared
 * section heading or one of these grids gets the same motion for free.
 */

/** Blocks that reveal as one piece. */
const SINGLE = [
  '.section-heading',
  'h2.section-heading-title',
  '[class*="_ctaSection_"] > .container',
  '[class*="_ctaInner_"]',
  '[class*="_bottomCta_"]',
  '[class*="_philosophyQuote_"]',
  '[class*="_locationGrid_"]',
  '[class*="_timeline_"]',
  '[class*="_techLeft_"]',
  '[class*="_storyText_"]',
  '[class*="_studioDetailText_"]',
  '[class*="_legalSection_"]',
  '[class*="_breakerTool_"]',
  '[class*="_breakerText_"]',
  '[class*="_mapalClosing_"]',
  '[class*="_zigText_"]',
  '[class*="_productIntro_"] + section [class*="_catIntro_"]',
].map(s => `#main-content ${s}`).join(',');

/** Photos: revealed as one piece with a gentle settle from 97% scale. */
const PHOTO = [
  '[data-studio-photo]',
  '[class*="_detailImage_"]',
  '[class*="_locationImgWrap_"]',
  '[class*="_splitPhoto_"]',
  '[class*="_processPhoto_"]',
  '[class*="_photos_"]',
  '[class*="_photoBand_"]',
  '[class*="_mapalPhoto_"]',
  '[class*="_featuredPhoto_"]',
  '[class*="_zigPhoto_"]',
].map(s => `#main-content ${s}`).join(',');

/** Groups whose direct children reveal in sequence. */
const GROUP = [
  'factsGrid', 'missionVisionGrid', 'principlesGrid', 'valuesGrid',
  'contactCards', 'nextSteps',
  'industryTags', 'industryCards', 'prodGrid', 'svcGrid', 'techRight',
  'solutionTiles', 'familiesGrid', 'capGrid', 'productCards', 'figures',
  'servicesGrid', 'processSteps', 'machinesGrid', 'keyResults',
  'solutionsList', 'splitList', 'mapalList', 'techBlocks', 'drawingToToolPair', 'applicationList', 'list', 'mvPoints',
].map(name => `#main-content [class*="_${name}_"]`).concat('#main-content [class*="_specTable_"] tbody').join(',');

/** Rows that animate even when already on screen at load (below the hero, so no flicker). */
const ALWAYS_ANIMATE = '[class*="_zigPhoto_"], [class*="_zigText_"]';

/** How long to keep the transition rules after a reveal, so card hover transitions take over. */
const SETTLE_MS = 1700;

export function startScrollMotion(): () => void {
  const main = document.getElementById('main-content');
  if (!main || typeof IntersectionObserver === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const timers = new Set<number>();
  const clones = new Set<HTMLElement>();
  const restores = new Map<HTMLElement, () => void>();
  const hostUse = new Map<HTMLElement, { count: number; inline: string | null }>();

  /** The heading inside a section heading (or the heading itself) when it holds plain text only. */
  const lineTarget = (el: HTMLElement): HTMLElement | null => {
    const h = el.matches('h1, h2') ? el : el.querySelector<HTMLElement>(':scope > h2, :scope > div > h2');
    return h && h.childElementCount === 0 && h.textContent?.trim() ? h : null;
  };

  /**
   * Line-by-line rise. React owns the heading's text, so it is never touched: an aria-hidden copy
   * is laid over it (same font, width and position), split into its rendered lines, and each line
   * slides up inside a mask. The real heading stays in place (hidden, so layout never changes) and
   * is shown again, with the copy removed, once the last line has landed.
   */
  const riseLines = (h: HTMLElement) => {
    // The copy lives inside the heading's own parent, so it moves with any ancestor that is still
    // rising or settling (a closing band, a revealing block) instead of staying where it started.
    const host = h.parentElement ?? document.body;
    // Several headings can share one parent: position it once and restore it after the last copy.
    if (!hostUse.has(host)) {
      hostUse.set(host, { count: 0, inline: getComputedStyle(host).position === 'static' ? host.style.position : null });
      if (hostUse.get(host)!.inline !== null) host.style.position = 'relative';
    }
    hostUse.get(host)!.count += 1;
    const r = h.getBoundingClientRect();
    const hr = host.getBoundingClientRect();
    const cs = getComputedStyle(h);
    const copy = document.createElement('div');
    copy.setAttribute('aria-hidden', 'true');
    copy.className = 'motion-lines';
    Object.assign(copy.style, {
      left: `${r.left - hr.left - host.clientLeft}px`, top: `${r.top - hr.top - host.clientTop}px`, width: `${r.width}px`,
      fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, fontStyle: cs.fontStyle,
      lineHeight: cs.lineHeight, letterSpacing: cs.letterSpacing, wordSpacing: cs.wordSpacing,
      color: cs.color, textAlign: cs.textAlign, textTransform: cs.textTransform,
    });
    copy.style.setProperty('text-wrap', cs.getPropertyValue('text-wrap'));
    const words = (h.textContent ?? '').trim().split(/\s+/);
    copy.append(...words.flatMap((word, i) => { const span = document.createElement('span'); span.textContent = word; return i ? [' ', span] : [span]; }));
    host.append(copy);
    restores.set(copy, () => {
      const use = hostUse.get(host);
      if (!use || --use.count > 0) return;
      if (use.inline !== null) host.style.position = use.inline;
      hostUse.delete(host);
    });
    const lines: string[][] = [];
    let top = -Infinity;
    copy.querySelectorAll('span').forEach(span => {
      if (span.offsetTop > top + 2) { lines.push([]); top = span.offsetTop; }
      lines[lines.length - 1].push(span.textContent ?? '');
    });
    copy.textContent = '';
    const inners = lines.map((line, i) => {
      const mask = document.createElement('span');
      mask.className = 'motion-line';
      const inner = document.createElement('span');
      inner.textContent = line.join(' ');
      inner.style.transitionDelay = `${i * 110}ms`;
      mask.append(inner);
      copy.append(mask);
      return inner;
    });
    clones.add(copy);
    h.dataset.lines = 'run';
    void copy.offsetHeight;
    inners.forEach(inner => { inner.style.transform = 'none'; });
    const id = window.setTimeout(() => {
      delete h.dataset.lines;
      copy.remove();
      restores.get(copy)?.();
      restores.delete(copy);
      clones.delete(copy);
      timers.delete(id);
    }, 900 + lines.length * 110);
    timers.add(id);
  };
  const settle = (el: HTMLElement, attr: 'reveal' | 'revealGroup') => {
    const id = window.setTimeout(() => { el.dataset[attr] = 'done'; timers.delete(id); }, SETTLE_MS);
    timers.add(id);
  };

  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      io.unobserve(el);
      const attr = el.dataset.revealGroup !== undefined ? 'revealGroup' : 'reveal';
      el.dataset[attr] = 'in';
      if (el.dataset.revealKind === 'heading') { const h = lineTarget(el); if (h) riseLines(h); }
      settle(el, attr);
    }
  }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });

  const onScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;

  const tag = (el: HTMLElement, attr: 'reveal' | 'revealGroup') => {
    if (el.dataset.reveal !== undefined || el.dataset.revealGroup !== undefined) return;
    // A block inside a group (e.g. a heading in a revealing card) moves with its group.
    if (attr === 'reveal' && el.closest('[data-reveal-group]')) return;
    // Alternating photo/text rows always play their entrance, even the first one on screen at load.
    if (onScreen(el) && !el.matches(ALWAYS_ANIMATE)) { el.dataset[attr] = 'done'; return; }
    if (attr === 'reveal' && lineTarget(el)) el.dataset.revealKind = 'heading';
    el.dataset[attr] = 'hidden';
    io.observe(el);
  };

  const fadeImage = (img: HTMLImageElement) => {
    if (img.dataset.img !== undefined || img.complete || img.fetchPriority === 'high') return;
    img.dataset.img = 'loading';
    const done = () => { img.dataset.img = 'loaded'; };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  };

  const scan = () => {
    main.querySelectorAll<HTMLElement>(GROUP).forEach(el => tag(el, 'revealGroup'));
    main.querySelectorAll<HTMLElement>(SINGLE).forEach(el => tag(el, 'reveal'));
    main.querySelectorAll<HTMLElement>(PHOTO).forEach(el => { if (el.dataset.reveal === undefined && !el.closest('[data-reveal-group]')) el.dataset.revealKind = 'photo'; tag(el, 'reveal'); });
    main.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach(fadeImage);
  };

  // Scroll-linked drift for section breakers: --drift goes from -1 (band entering at the bottom)
  // to 1 (band leaving at the top); CSS turns it into a gentle parallax.
  let driftFrame = 0;
  const drift = () => {
    driftFrame = 0;
    main.querySelectorAll<HTMLElement>('[class*="_breaker_"]').forEach(band => {
      const r = band.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const p = 1 - 2 * ((r.top + r.height) / (window.innerHeight + r.height));
      band.style.setProperty('--drift', Math.max(-1, Math.min(1, p)).toFixed(3));
    });
  };
  const onScroll = () => { if (!driftFrame) driftFrame = requestAnimationFrame(drift); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Routes load lazily and swap content, so rescan whenever #main-content changes.
  let frame = 0;
  const mo = new MutationObserver(() => {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; scan(); drift(); });
  });
  mo.observe(main, { childList: true, subtree: true });
  scan();
  drift();

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (driftFrame) cancelAnimationFrame(driftFrame);
    mo.disconnect();
    io.disconnect();
    if (frame) cancelAnimationFrame(frame);
    timers.forEach(id => clearTimeout(id));
    clones.forEach(copy => { copy.remove(); restores.get(copy)?.(); });
    main.querySelectorAll<HTMLElement>('[data-lines]').forEach(h => { delete h.dataset.lines; });
  };
}
