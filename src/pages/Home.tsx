import { Link } from 'react-router-dom';
import { ArrowRight, Settings, Gem, Layers, Sparkles } from 'lucide-react';
import styles from './Home.module.css';
import ProductShowcase from './ProductShowcase';
import { serviceBlocks } from '../data/services';
import ContentPending from '../components/ContentPending';
import { industries, industryHref } from '../data/industries';
import ZoomImage from '../components/ZoomImage';
import equipmentHero from '../assets/equipment-hero.webp';
import { rangePhotos } from '../data/rangePhotos';
import specialTool from '../assets/brazed-tool-8.webp.asset.json';
import { SHOW_PENDING } from '../lib/contentPending';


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
    imageAlt: 'Special carbide tool with a long cylindrical body',
    color: 'var(--cat-specialized)',
    bg: 'var(--cat-specialized-bg)',
    image: specialTool.url,
    backdrop: undefined as string | undefined,
  },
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

      {/* Services */}
      <section className={styles.section} aria-labelledby="home-services-heading">
        <div className="container">
          <div
            className={`section-heading ${styles.sectionHead}`}
          >
            <div>
              <div className="section-eyebrow">Beyond manufacturing</div>
              <h2 id="home-services-heading" className={styles.sectionTitle}>Services</h2>
              <p className={styles.sectionSub}>
                Support around the tools themselves, from the first enquiry to long-term supply.
              </p>
            </div>
            <Link to="/services" className={styles.sectionLink}>
              All services <ArrowRight size={14} />
            </Link>
          </div>
          <div
            className={`${styles.svcGrid}`}
          >
            {serviceBlocks.filter(block => SHOW_PENDING || !block.pending).map(block => (
              <div key={block.id} className={styles.svcBlock}>
                <h3 className={styles.svcTitle}>{block.title}</h3>
                {block.pending
                  ? <ContentPending tone="inline" what="This service" />
                  : <p className={styles.svcBody}>{block.body}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology highlight */}
      <section className={styles.techSection}>
        <div className="container">
          <div className={styles.techGrid}>
            <div
              className={`${styles.techLeft}`}
            >
              <header className="section-heading"><div className="section-eyebrow" style={{ background: 'var(--blue-xlight)', color: 'var(--steel)' }}>
                Key capabilities
              </div>
              <h2 className={styles.techTitle}>What defines our tools</h2></header>
              <div className={styles.capBlocks}>
                <div className={styles.capBlock}>
                  <h3 className={styles.capBlockTitle}>Latest production equipment</h3>
                  <p className={styles.capBlockBody}>The Bengaluru facility includes SAACKE grinding, VOLLMER Wire EDM and Walter Helicheck optical measurement.</p>
                </div>
                <div className={styles.capBlock}>
                  <h3 className={styles.capBlockTitle}>For every workpiece material</h3>
                  <p className={styles.capBlockBody}>Geometries for cast iron, alloyed and stainless steels, titanium, Inconel and aluminium, with application-specific PVD wear-resistant coatings.</p>
                </div>
                <div className={styles.capBlock}>
                  <h3 className={styles.capBlockTitle}>Customer-specific solutions</h3>
                  <p className={styles.capBlockBody}>Special machining tasks require special tools — solutions are engineered individually from the customer's component and production requirements.</p>
                </div>
              </div>
              <Link to="/services" className={styles.techLink}>
                See all technology <ArrowRight size={14} />
              </Link>
            </div>
            <div
              className={`${styles.techRight}`}
            >
              <img
                src={equipmentHero}
                alt="SAACKE grinding, VOLLMER Wire EDM and Walter measurement machines at the RMTT facility"
                className={styles.techPhoto}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaSection}>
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
