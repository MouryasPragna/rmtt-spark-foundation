import PageHero from '../components/PageHero';
import breakerTool from '../assets/about-breaker-tslot.webp';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck as CheckCircle2, MapPin, Factory, Camera } from 'lucide-react';
import styles from './About.module.css';
import JourneyTimeline from './JourneyTimeline';
import factoryCollage from '../assets/factory-hero-collage.jpg.asset.json';
import missionPhoto from '../assets/about-mission-saacke.webp';
import visionPhoto from '../assets/about-vision-helicheck.webp';
import type { CSSProperties } from 'react';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import purposeImg from '../assets/about-purpose.webp';
import valuesImg from '../assets/about-values.webp';
import { SHOW_PENDING } from '../lib/contentPending';
import { siteConfig } from '../lib/siteConfig';
import { facts } from '../data/facts';

// Panel backgrounds: client photos (Drive "FOR WEBSITE / Slide/cover images"), cropped to the panel shape.
const missionVision = [
  {
    type: 'mission',
    photo: missionPhoto,
    title: 'Advancing Make in India through world-class precision tools',
    desc: 'To advance the Make in India vision by manufacturing world-class precision cutting tools that meet global standards of quality and performance.',
    points: [
      'Global quality benchmarks achieved locally',
      'German manufacturing standards, Indian manufacturing',
      'Reducing import dependency in precision tooling',
    ],
  },
  {
    type: 'vision',
    photo: visionPhoto,
    title: 'One-stop partner for advanced precision cutting tools',
    desc: 'To be a trusted and reliable one-stop solution for advanced precision cutting tools across automotive, aerospace, and engineering industries.',
    points: [
      'Trusted partner, not just a supplier',
      'Full-spectrum tooling across industries',
      'Long-term relationships built on performance',
    ],
  },
];


const principles = [
  {
    title: 'Customer-oriented thinking',
    desc: 'We begin every engagement by deeply understanding the real application need — the material, the machine, the tolerance, and the production challenge. Solutions follow from genuine listening, not a catalogue.',
  },
  {
    title: 'Technology-driven solutions',
    desc: 'We invest continuously in advanced global machinery — SAACKE 5-axis grinding, VOLLMER Wire EDM, Walter Helicheck measurement — to push the boundary of what Indian manufacturing can deliver.',
  },
  {
    title: 'Service excellence',
    desc: 'Precision tools must perform consistently on the shop floor. We provide long-term support, rapid responsiveness, and technical partnership — before, during, and after every order.',
  },
];

const values = [
  {
    title: 'Precision',
    desc: 'Every tool meets the tightest tolerance. No compromise on accuracy.',
  },
  {
    title: 'Reliability',
    desc: 'Consistent performance batch after batch, application after application.',
  },
  {
    title: 'Innovation',
    desc: 'Adopting the latest processes and materials to solve harder problems.',
  },
  {
    title: 'Partnership',
    desc: 'Long-term relationships grounded in technical support and trust.',
  },
];

/** Client photos for Purpose and Values (to be supplied); leave undefined until then. */
const purposePhoto: { src: string; alt: string } | undefined = { src: purposeImg, alt: 'A PCD tip being brazed onto a tool body by hand at the RIDDHI facility' };
const valuesPhoto: { src: string; alt: string } | undefined = { src: valuesImg, alt: 'A solid carbide drill held in a precision tool holder on a RIDDHI machine' };

const ABOUT_SECTIONS = [
  { id: 'who-we-are', label: 'Who we are' },
  { id: 'journey', label: 'Our journey' },
  { id: 'goals', label: 'Our goals' },
  { id: 'purpose', label: 'Our purpose' },
  { id: 'values', label: 'Our values' },
  { id: 'find-us', label: 'Find us' },
];

/** Section tabs like the product pages' family tabs; sticky under the header, the current section is marked. */
function AboutSectionNav() {
  const [current, setCurrent] = useState(ABOUT_SECTIONS[0].id);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setCurrent(visible.target.id);
    }, { rootMargin: '-140px 0px -55% 0px' });
    ABOUT_SECTIONS.forEach(section => { const el = document.getElementById(section.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className={styles.sectionNav} aria-label="On this page">
      <div className={`container ${styles.sectionNavInner}`}>
        {ABOUT_SECTIONS.map(section => (
          <a key={section.id} href={`#${section.id}`} className={styles.sectionNavLink} aria-current={current === section.id ? 'true' : undefined} onClick={event => {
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

export default function About() {
  const [facilityPhotoUnavailable, setFacilityPhotoUnavailable] = useState(false);
  return (
    <div className={styles.main}>
      <PageHero image={`${import.meta.env.BASE_URL}images/hero/about-hero.webp`} alt="An RMTT engineer setting up a cylindrical grinding machine on the Bengaluru shop floor" focus="50% 16%">
        <div className="section-eyebrow">Who we are</div>
        <h1>Precision cutting tool manufacturer in Bengaluru</h1>
        <p className={styles.heroTagline}>Transforming raw materials into finer tools</p>
      </PageHero>

      <AboutSectionNav />

      {/* At a glance: the hero's supporting copy plus key facts */}
      <section id="who-we-are" className={styles.factsSection} aria-labelledby="facts-heading">
        <div className="container">
          <h2 id="facts-heading" className="visually-hidden">At a glance</h2>
          <div className={styles.factsIntro}>
            <p>Riddhi Machine Tool Technology is a precision metal-cutting tools manufacturer delivering solid carbide and PCD solutions through advanced and innovative technologies. The company designs and manufactures tools using state-of-the-art CNC, 5-axis SAACKE grinding, and VOLLMER Wire EDM machines, serving the automotive, aerospace, and precision engineering industries, in line with the vision of <strong>“Make in India.”</strong></p>
          </div>
          <dl className={styles.factsGrid}>
            {facts.map(f => (
              <div key={f.label} className={styles.fact}>
                <dt className={styles.factLabel}>{f.label}</dt>
                <dd className={styles.factValue}>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <JourneyTimeline />

      {/* Mission & Vision */}
      <section id="goals" className={styles.missionVisionSection}>
        <div className="container">
          <div className={`section-heading ${styles.missionVisionHead}`}>
            <div className="section-eyebrow">Our goals</div>
            <h2 className={styles.missionVisionTitle}>Mission & vision</h2>
            <p className={styles.missionVisionSub}>
              Two commitments that guide every product we manufacture and every partnership we build.
            </p>
          </div>
          <div className={styles.missionVisionGrid}>
            {missionVision.map(item => (
              <div key={item.type} className={`${styles.mvCard} ${styles[item.type]}`} style={{ '--mv-photo': `url(${item.photo})` } as CSSProperties}>
                <div className={styles.mvLabel}>{item.type === 'mission' ? 'Our mission' : 'Our vision'}</div>
                <h3 className={styles.mvTitle}>{item.title}</h3>
                <p className={styles.mvDesc}>{item.desc}</p>
                <ul className={styles.mvPoints}>
                  {item.points.map(point => (
                    <li key={point} className={styles.mvPoint}>
                      <CheckCircle2 size={16} className={styles.mvPointIcon} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose & philosophy and Our values: MAPAL "key values" pattern — a photo beside plain text,
          no icons, numbers or cards. Photos come from the client (set purposePhoto / valuesPhoto below);
          until then previews show a placeholder and the live site shows the text alone. */}
      <section id="purpose" className={styles.purposeSection}>
        <div className={`container ${styles.mapalSplit} ${purposePhoto || SHOW_PENDING ? '' : styles.mapalTextOnly}`}>
          {(purposePhoto || SHOW_PENDING) && (
            <div className={styles.mapalPhoto}>
              {purposePhoto ? <img src={purposePhoto.src} alt={purposePhoto.alt} width={960} height={1200} loading="lazy" decoding="async" /> : <PhotoPlaceholder icon={Camera} />}
            </div>
          )}
          <div className={styles.mapalText}>
            <div className="section-heading">
              <div className="section-eyebrow">Our purpose</div>
              <h2>Purpose &amp; philosophy</h2>
              <p>Our approach is guided by three core principles.</p>
            </div>
            <ul className={styles.mapalList}>
              {principles.map(p => (
                <li key={p.title}>
                  <h3 className={styles.mapalItemTitle}>{p.title}</h3>
                  <p className={styles.mapalItemText}>{p.desc}</p>
                </li>
              ))}
            </ul>
            <p className={styles.mapalClosing}>These principles shape every product, every process and every partnership we build — making RMTT more than a supplier: a trusted manufacturing and technology partner.</p>
          </div>
        </div>
      </section>

      <section id="values" className={styles.valuesSection}>
        <div className={`container ${styles.mapalSplit} ${styles.mapalReverse} ${valuesPhoto || SHOW_PENDING ? '' : styles.mapalTextOnly}`}>
          {(valuesPhoto || SHOW_PENDING) && (
            <div className={styles.mapalPhoto}>
              {valuesPhoto ? <img src={valuesPhoto.src} alt={valuesPhoto.alt} width={960} height={1200} loading="lazy" decoding="async" /> : <PhotoPlaceholder icon={Camera} />}
            </div>
          )}
          <div className={styles.mapalText}>
            <div className="section-heading">
              <div className="section-eyebrow">What we stand for</div>
              <h2>Our values</h2>
            </div>
            <ul className={`${styles.mapalList} ${styles.mapalValues}`}>
              {values.map(v => (
                <li key={v.title}>
                  <h3 className={styles.mapalItemTitle}>{v.title}</h3>
                  <p className={styles.mapalItemText}>{v.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section breaker: the client's T-slot cutter studio shot with the brand line (footer copy). */}
      <section className={styles.breaker} aria-labelledby="breaker-heading">
        <div className={`container ${styles.breakerInner}`}>
          <div className={styles.breakerText}>
            <div className={`section-heading ${styles.breakerDrift}`}>
              <h2 id="breaker-heading" className={styles.breakerTitle}>Engineering Confidence in Every Cut.</h2>
              <p className={styles.breakerSub}>Solid carbide, PCD and brazed carbide cutting tools, made in Bengaluru.</p>
            </div>
          </div>
          <div className={styles.breakerTool}>
            <img className={styles.breakerImg} src={breakerTool} alt="A RIDDHI T-slot cutter with a coated head on a parallel shank" width={1400} height={727} loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="find-us" className={styles.locationSection}>
        <div className="container">
          <div className={styles.locationGrid}>
            <div className={styles.locationBody}>
              <header className="section-heading"><div className="section-eyebrow">Find us</div>
              <h2 className={styles.locationTitle}>Bengaluru facility</h2>
              <p className={styles.locationText}>
                Our manufacturing facility is located in GNC Industrial Estate, Bengaluru — India's manufacturing hub for automotive, two-wheeler, aerospace and precision engineering.
              </p></header>
              <ul className={styles.locationDetails}>
                <li>
                  <MapPin size={16} aria-hidden="true" style={{ color: 'var(--blue)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <span className="visually-hidden">Address: </span>
                    <span>{siteConfig.address.street}, {siteConfig.address.cityLine}</span>
                  </div>
                </li>
              </ul>
              <Link to="/contact" className={styles.locationCta}>
                Request a meeting <ArrowRight size={15} />
              </Link>
            </div>
            <div className={styles.locationImgWrap}>
              {facilityPhotoUnavailable ? <PhotoPlaceholder icon={Factory} /> : <img
                src={factoryCollage.url}
                alt="SAACKE 5-axis CNC tool grinding at the RMTT Bengaluru facility: an operator at the machine, grinding in progress and a tool under coolant"
                width={1600} height={756} loading="lazy" className={styles.locationImg}
                onError={() => setFacilityPhotoUnavailable(true)}
              />}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to work with us?</h2>
          <p className={styles.ctaSub}>Share your machining challenge and we'll engineer the right solution.</p>
          <Link to="/contact" className={styles.ctaBtn}>
            Get started <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
