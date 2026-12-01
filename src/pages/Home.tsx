import { Link } from 'react-router-dom';
import { ArrowRight, Settings, Gem, Layers, Sparkles } from 'lucide-react';
import styles from './Home.module.css';
import ProductShowcase from './ProductShowcase';
import { serviceBlocks } from '../data/services';
import { industries, industryHref } from '../data/industries';
import ZoomImage from '../components/ZoomImage';
import splitPhoto from '../assets/home-split-finishing.webp';
import ctaPhoto from '../assets/cta-cutter-end.webp';
import { facts } from '../data/facts';
import CountUpText from '../components/CountUpText';
import { rangePhotos } from '../data/rangePhotos';


const products = [
  {
    id: 'solid-carbide',
    icon: Settings,
    category: 'Solid Carbide',
    name: 'End Mills, Reamers & Drills',
    description:
      'Solid carbide tools for milling, precision bores and drilling, with application-specific geometries.',
    imageAlt: rangePhotos['solid-carbide'].alt,
    color: 'var(--cat-solid)',
    bg: 'var(--cat-solid-bg)',
    image: rangePhotos['solid-carbide'].src,
    backdrop: rangePhotos['solid-carbide'].backdrop as string | undefined,
  },
  {
    id: 'pcd',
    icon: Gem,
    category: 'PCD Tools',
    name: 'PCD Tools and Technology',
    description:
      'PCD tools for aluminium machining, including precision boring, reaming and milling solutions.',
    imageAlt: rangePhotos['pcd'].alt,
    color: 'var(--cat-pcd)',
    bg: 'var(--cat-pcd-bg)',
    image: rangePhotos['pcd'].src,
    backdrop: rangePhotos['pcd'].backdrop as string | undefined,
  },
  {
    id: 'brazed',
    icon: Layers,
    category: 'Brazed Carbide',
    name: 'Special Brazed Tools',
    description:
      'Carbide-tipped tools on steel bodies, including T-slot cutters, reamers and customer-specific forms.',
    imageAlt: rangePhotos['brazed'].alt,
    color: 'var(--cat-brazed)',
    bg: 'var(--cat-brazed-bg)',
    image: rangePhotos['brazed'].src,
    backdrop: rangePhotos['brazed'].backdrop as string | undefined,
  },
  {
    id: 'specialized',
    icon: Sparkles,
    category: 'Specialized Solutions',
    name: 'Special & Combination Tools',
    description:
      'Application-engineered special, form and combination tools manufactured to customer-specific requirements.',
    imageAlt: rangePhotos['specialized'].alt,
    color: 'var(--cat-specialized)',
    bg: 'var(--cat-specialized-bg)',
    image: rangePhotos['specialized'].src,
    backdrop: rangePhotos['specialized'].backdrop as string | undefined,
  },
];

// Approved copy from the former Services cards (services.ts) and Key capabilities blocks.
const splitPoints = [
  ...serviceBlocks.filter(block => block.id === 'engineering' || block.id === 'custom').map(block => ({ title: block.title, body: block.body })),
  { title: 'Latest production equipment', body: 'The Bengaluru facility includes SAACKE grinding, VOLLMER Wire EDM and Walter Helicheck optical measurement.' },
  { title: 'For every workpiece material', body: 'Geometries for cast iron, alloyed and stainless steels, titanium, Inconel and aluminium, with application-specific PVD wear-resistant coatings.' },
];

export default function Home() {

  

  return (
    <div>
      <ProductShowcase />
      
      {/* Industry strip */}
      <section className={styles.industryStrip}>
        <div className={`container ${styles.industryInner}`}>
          <span className={styles.industryLabel}>Industries served</span>
          <div
            className={`${styles.industryTags}`}
          >
            {industries.map(ind => {
              const href = industryHref(ind.label);
              const content = <><ind.icon size={14} aria-hidden="true" />{ind.label}</>;
              return href
                ? <Link key={ind.label} to={href} className={styles.industryTag}>{content}</Link>
                : <div key={ind.label} className={styles.industryTag}>{content}</div>;
            })}
          </div>
        </div>
      </section>



      {/* Products */}
      <section className={styles.section}>
        <div className="container">
          <div
            className={`section-heading ${styles.sectionHead}`}
          >
            <div>
              <div className="section-eyebrow">What we make</div>
              <h2 className={styles.sectionTitle}>Product range</h2>
              <p className={styles.sectionSub}>
                Three tool technologies, one manufacturing standard — all ground on German machinery in Bengaluru.
              </p>
            </div>
            <div className={styles.sectionLinks}>
              <Link to="/tool-finder" className={styles.sectionLink}>
                Find a tool <ArrowRight size={14} />
              </Link>
              <Link to="/products" className={styles.sectionLink}>
                View all products <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div
            className={`${styles.prodGrid}`}
          >
            {products.map(p => (
              <article key={p.id} className={styles.prodCard}>
                <div className={`${styles.prodCardImg} ${p.backdrop ? styles.prodCardStudio : ''}`} style={p.backdrop ? { background: p.backdrop } : undefined}>
                  {p.backdrop ? (
                    <img src={p.image} alt={p.imageAlt} width={1000} height={1000} loading="lazy" decoding="async" draggable={false} className={styles.prodStudioImg} />
                  ) : p.image ? (
                    <ZoomImage src={p.image} alt={p.imageAlt} width={640} height={1600} />
                  ) : (
                    <p.icon size={40} color={p.color} strokeWidth={1.5} />
                  )}
                </div>
                <div className={styles.prodCardBody}>
                  <div className={styles.prodCat} style={{ color: 'var(--cat-solid)' }}>{p.category}</div>
                  <h3 className={styles.prodName}>{p.name}</h3>
                  <p className={styles.prodDesc}>{p.description}</p>
                  <Link to={`/products/${p.id}`} className={styles.prodLink} style={{ color: 'var(--cat-solid)' }}>
                    Explore range <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers band: figures already published on the About page (src/data/facts.ts). */}
      <section className={styles.numbersBand} data-surface="dark" aria-label="Riddhi in numbers">
        <div className="container">
          <dl className={styles.figures}>
            {facts.map(fact => (
              <div key={fact.label} className={styles.figure}>
                <dt className={styles.figureLabel}>{fact.label}</dt>
                <dd className={styles.figureValue}><CountUpText text={fact.value} count={fact.count} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services and capabilities: one image-and-text split (approved copy from both former sections). */}
      <section className={styles.splitSection} aria-labelledby="home-split-heading">
        <div className={`container ${styles.split}`}>
          <div className={styles.splitPhoto}>
            <img src={splitPhoto} alt="A PCD tool in the finishing operation on a cylindrical grinding machine, under coolant" width={960} height={1439} loading="lazy" decoding="async" />
          </div>
          <div className={styles.splitText}>
            <div className="section-heading">
              <div className="section-eyebrow">Beyond manufacturing</div>
              <h2 id="home-split-heading">What defines our tools</h2>
              <p>Support around the tools themselves, from the first enquiry to long-term supply.</p>
            </div>
            <ul className={styles.splitList}>
              {splitPoints.map(point => (
                <li key={point.title}>
                  <h3 className={styles.splitTitle}>{point.title}</h3>
                  <p className={styles.splitBody}>{point.body}</p>
                </li>
              ))}
            </ul>
            <div className={styles.splitLinks}>
              <Link to="/services" className={styles.sectionLink}>Services &amp; technology <ArrowRight size={14} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaSection} data-surface="dark" style={{ ['--cta-photo' as string]: `url(${ctaPhoto})` }}>
        <div className="container">
          <div
            className={`${styles.ctaInner}`}
          >
            <div className={styles.ctaText}>
              <h2 className={styles.ctaTitle}>Ready to optimise your machining process?</h2>
              <p className={styles.ctaSub}>
                Share your application details and we'll engineer the right tool for your requirements.
              </p>
            </div>
            <Link to="/contact" className={styles.ctaBtnPrimary}>
              Send an enquiry <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
