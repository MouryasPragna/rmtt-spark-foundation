import { useState, useEffect, useCallback, useRef, type JSX } from "react";
import { useCarouselPlayback } from "../hooks/useCarouselPlayback";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "./ProductShowcase.module.css";
import { rangePhotos } from "../data/rangePhotos";

// ── TYPES ────────────────────────────────────────────────────────────────────
interface Slide {
  id: string;
  image: string;
  mobileImage?: string; // optional smaller file for narrow screens
  mobileFit?: "contain"; // phones: show the whole photo on `mobileBackdrop` instead of filling the frame
  mobileBackdrop?: string; // studio gradient the phone photo sits on (continues the photo's own backdrop)
  mobileRatio?: number; // width / height of the phone photo (default 16:9); the phone frame takes this shape so nothing is cropped
  imageSrcSet?: string; // optional widths of the same photo, so phones download a smaller file
  imageAlt: string;
  category: string;
  title: string;
  subtitle: string;
  tag: string;
  href: string;
  brand?: boolean; // dark company-intro slide (white/orange text)
  focus?: string; // object-position keeping the tool in frame on the photo side
  ratio?: number; // photo width / height (default 16:9); lines the blurred copy up with the sharp crop
  titleAccent?: string; // trailing part of the title, shown in orange
  toolName?: string; // product slides: the range name shown on the slide
  blurb?: string; // product slides: one plain-language sentence under the name (wording from approved site copy)
  linkText?: string;
  backdrop?: string; // composed studio image: plain backdrop behind the text panel instead of the blurred photo
}

// ── DATA — factory photography from the company PDF ──────────────────────────
const slides: Slide[] = [
  {
    id: "brand",
    brand: true,
    image: `${import.meta.env.BASE_URL}images/hero/home-hero-brand.webp`,
    imageSrcSet: `${import.meta.env.BASE_URL}images/hero/home-hero-brand-900.webp 900w, ${import.meta.env.BASE_URL}images/hero/home-hero-brand.webp 1672w`,
    imageAlt: "Grinding wheel sending up sparks as it regrinds a precision cutting tool",
    category: "Precision Cutting Tool Manufacturer",
    title: "Riddhi Machine Tool Technology",
    titleAccent: "Machine Tool Technology",
    subtitle: "Engineering confidence in every cut",
    tag: "Solid Carbide Tools · PCD Tools · Brazed Carbide Tools · Reconditioning",
    href: "/products",
    linkText: "Explore products",
  },
  {
    id: "solid-carbide-drills",
    // Close-up from the client's Nov 2026 solid carbide studio photo, re-set on the same grey studio
    // gradient as the PCD and Brazed slides (16:9, blurred continuation behind the text).
    focus: "50% 45%",
    image: `${import.meta.env.BASE_URL}images/hero/sc-tools.webp`,
    // Phones show the whole studio photo (all three tools), not the close-up crop.
    mobileImage: rangePhotos['solid-carbide'].src,
    mobileFit: "contain",
    mobileBackdrop: rangePhotos['solid-carbide'].backdrop,
    mobileRatio: 4 / 3,
    imageAlt:
      "Four RIDDHI solid carbide tools: a coated tapered ball-nose end mill, a step tool, a multi-flute end mill and a coated T-slot cutter",
    category: "Solid Carbide Tool",
    toolName: "Solid Carbide Tools",
    blurb: "Solid carbide tools for milling, drilling and precision bores, shaped to suit your application.",
    title: "Step Drills & Solid Carbide Drills",
    subtitle:
      "High-polish flute geometry for single-pass multi-diameter drilling. Internal coolant options available for aluminium die casting and steel.",
    tag: "Aluminium · Steel · Multi-diameter",
    href: "/products/solid-carbide",
  },
  {
    id: "pcd-hsk-reamer",
    focus: "70% 50%",
    image: `${import.meta.env.BASE_URL}images/hero/pcd-closeup.webp`,
    // Phones show the whole studio photo (all three tools), not the close-up crop.
    mobileImage: rangePhotos['pcd'].src,
    mobileFit: "contain",
    mobileBackdrop: rangePhotos['pcd'].backdrop,
    mobileRatio: 4 / 3,
    imageAlt:
      "Close-up of RIDDHI PCD tools: a PCD milling cutter, form tools and a boring tool with brazed PCD cutting edges",
    category: "PCD Tools",
    toolName: "PCD Tools",
    blurb: "PCD tools for machining aluminium, including precision boring, reaming and milling.",
    title: "PCD Form Grooving Cutters",
    subtitle: "Purpose-designed PCD form geometry for accurate profiles and long machining cycles.",
    tag: "Two-wheeler · Aluminium die casting",
    href: "/products/pcd",
  },
  {
    id: "brazed-tools",
    focus: "55% 55%",
    image: `${import.meta.env.BASE_URL}images/hero/brazed-closeup.webp`,
    // Phones show the whole studio photo (all three tools), not the close-up crop.
    mobileImage: rangePhotos['brazed'].src,
    mobileFit: "contain",
    mobileBackdrop: rangePhotos['brazed'].backdrop,
    mobileRatio: 4 / 3,
    imageAlt: "Close-up of RIDDHI brazed carbide-tipped tools, with carbide tips brazed onto heat-treated steel bodies",
    category: "Brazed Carbide Tools",
    toolName: "Brazed Carbide Tools",
    blurb: "Carbide-tipped tools on steel bodies, including T-slot cutters, reamers and forms made to your drawing.",
    title: "Special Brazed Tools",
    subtitle:
      "Carbide-tipped tools on steel bodies — T-slot cutters, reamers and customer-specific forms engineered for your component.",
    tag: "T-slot cutters · Reamers · Custom forms",
    href: "/products/brazed",
  },
  {
    id: "tool-reconditioning",
    // Composed from the client's before/after re-tipping studio shots (Nov 2026): the same PCD tool
    // with its worn, chipped tip and after re-tipping, each with a close-up of the cutting edge. The
    // layout is built for the slide's photo area (1.2:1) with everything inside a central safe zone, so the
    // cover crop keeps tools, close-ups and labels whole from near-square to wide frames.
    ratio: 1800 / 1500,
    focus: "50% 50%",
    backdrop: "linear-gradient(180deg, #D4D6D8 0%, #ECEDEE 68%, #F6F6F6 100%)",
    image: `${import.meta.env.BASE_URL}images/hero/regrind-hero.webp`,
    mobileImage: `${import.meta.env.BASE_URL}images/hero/regrind-hero-mobile.webp`,
    mobileRatio: 960 / 835,
    imageAlt:
      "A RIDDHI PCD tool before and after re-tipping, with close-ups of the worn, chipped PCD tip and the new tip",
    category: "Tool Reconditioning",
    toolName: "Regrinding & Reconditioning",
    blurb: "We regrind and recondition worn tools to restore the cutting edge and extend tool life.",
    title: "Regrinding & Reconditioning",
    subtitle:
      "Worn solid carbide, PCD and brazed tools reground and reconditioned to restore cutting geometry and extend tool life.",
    tag: "Regrinding · Edge preparation · Inspection",
    href: "/services",
  },
];

// ── COMPONENT ────────────────────────────────────────────────────────────────
export default function ProductShowcase(): JSX.Element {
  const [current, setCurrent] = useState(0);
  // Auto-rotates every 6s (client decision, 1 Dec 2026); the visible Pause button,
  // hover, keyboard focus, touch and reduced motion all stop it.
  const playback = useCarouselPlayback(slides.length);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const count = slides.length;

  const goTo = useCallback(
    (idx: number, dir: "next" | "prev" = "next") => {
      if (animating) return;
      if (playback.reducedMotion) {
        setCurrent(idx);
        return;
      }
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(idx);
        setAnimating(false);
      }, 550);
    },
    [animating, playback.reducedMotion],
  );

  const next = useCallback(() => goTo((current + 1) % count, "next"), [current, count, goTo]);

  const prev = useCallback(() => goTo((current - 1 + count) % count, "prev"), [current, count, goTo]);

  // Auto-advance
  useEffect(() => {
    if (!playback.playing) return;
    timerRef.current = setInterval(next, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playback.playing, next]);

  const slide = slides[current];

  return (
    <section
      className={`${styles.showcase} ${slide.brand ? styles.showcaseBrand : ""}`}
      style={{ "--hero-ar": String(slide.mobileRatio ?? 16 / 9) } as React.CSSProperties}
      role="region"
      aria-roledescription="carousel"
      {...playback.interactionProps}
      aria-label="Product highlights carousel"
    >
      {/* Background images — all preloaded, active one is visible */}
      <div className={styles.bgLayer}>
        {slides.map((s, i) => (
          <div
            key={s.id}
            aria-hidden={i !== current}
            className={`
              ${styles.bgSlide}
              ${i === current ? styles.bgSlideActive : ""}
              ${animating && i === current ? (direction === "next" ? styles.bgEnterNext : styles.bgEnterPrev) : ""}
            `}
          >
            {/* Split slides: behind the translucent text panel, the photo continues to the left of the
                sharp crop (a blurred copy aligned to the same scale and position), over a softer full
                fill for any area wider than the photo itself. */}
            {!s.brand && s.backdrop && (
              <div aria-hidden="true" className={styles.bgBackdrop} style={{ background: s.backdrop }} />
            )}
            {!s.brand && !s.backdrop && (
              <img
                src={s.image}
                alt=""
                aria-hidden="true"
                className={styles.bgBlurFill}
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
              />
            )}
            {!s.brand && !s.backdrop && (
              <img
                src={s.image}
                alt=""
                aria-hidden="true"
                className={styles.bgBlur}
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                style={{
                  ["--fx" as string]: String(parseFloat(s.focus ?? "50%") / 100),
                  ["--fy" as string]: (s.focus ?? "50% 50%").split(" ")[1] ?? "50%",
                  ["--ar" as string]: String(s.ratio ?? 16 / 9),
                }}
              />
            )}
            {s.mobileBackdrop && <div aria-hidden="true" className={styles.bgMobileBackdrop} style={{ background: s.mobileBackdrop }} />}
            <div className={s.brand ? styles.photoFull : styles.photoSide}>
              <picture>
                {s.mobileImage && <source media="(max-width: 768px)" srcSet={s.mobileImage} />}
                <img
                  src={s.image}
                  srcSet={s.imageSrcSet}
                  sizes={s.imageSrcSet ? "100vw" : undefined}
                  alt={s.imageAlt}
                  className={`${styles.bgImg} ${s.mobileFit ? styles.bgImgContain : ""}`}
                  style={s.focus ? { objectPosition: s.focus } : undefined}
                  width={1600}
                  height={900}
                  fetchPriority={i === 0 ? "high" : undefined}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </picture>
            </div>
            {/* Dark vignette — strong at edges, lighter centre so product pops */}
            <div className={`${styles.vignette} ${s.brand ? styles.vignetteDark : styles.vignetteSplit}`} />
          </div>
        ))}
      </div>

      {/* Content overlay */}
      <div className={styles.contentWrap}>
        {/* Left — page headline (fixed) above the rotating slide text */}
        <div className={`${styles.copyColumn} ${slide.brand ? "" : styles.copyColumnSplit}`}>
          {/* Not shown on screen at client request (4 Dec 2026); kept for search engines and screen readers as the page's one h1. */}
          <h1 className="visually-hidden">
            Precision cutting tools: solid carbide, PCD and brazed carbide, made in Bengaluru
          </h1>
          <div
            className={`${styles.textBlock} ${slide.brand ? styles.textBlockBrand : ""} ${animating ? styles.textHide : styles.textShow}`}
            key={current}
            aria-live={playback.playing ? "off" : "polite"}
          >
            {slide.brand ? (
              <>
                <p className={styles.brandPill}>{slide.category}</p>
                <h2 className={styles.title}>
                  {slide.titleAccent ? (
                    <>
                      {slide.title.slice(0, slide.title.length - slide.titleAccent.length)}
                      <span className={styles.brandAccent}>{slide.titleAccent}</span>
                    </>
                  ) : (
                    slide.title
                  )}
                </h2>
                <p className={styles.brandTagline}>{slide.subtitle}</p>
              </>
            ) : (
              // Product slides show only the tool range's name (client request, 4 Dec 2026); the
              // range page behind the button carries the detail.
              <>
                <h2 className={styles.title}>{slide.toolName ?? slide.category}</h2>
                {slide.blurb && <p className={styles.blurb}>{slide.blurb}</p>}
              </>
            )}
            {slide.brand && (
              <div className={styles.tag}>
                <span>{slide.tag}</span>
              </div>
            )}
            <Link to={slide.href} className={styles.rangeCta}>
              {slide.linkText ?? "View range"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right — slide counter + dots */}
        <div className={styles.controls}>
          {!playback.reducedMotion && (
            <button
              type="button"
              data-carousel-toggle
              className={styles.playToggle}
              aria-label={playback.paused ? "Play carousel" : "Pause carousel"}
              onClick={playback.toggle}
            >
              {playback.paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
          )}
          <div className={styles.dots}>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
                onClick={() => goTo(i, i > current ? "next" : "prev")}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Arrow buttons */}
      <button
        type="button"
        aria-label="Previous product"
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={prev}
      >
        <ChevronLeft size={22} />
      </button>
      <button type="button" aria-label="Next product" className={`${styles.arrow} ${styles.arrowRight}`} onClick={next}>
        <ChevronRight size={22} />
      </button>
    </section>
  );
}
