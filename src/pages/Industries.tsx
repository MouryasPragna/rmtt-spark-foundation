import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Breadcrumbs from '../components/Breadcrumbs';
import NotFound from './NotFound';
import heroPhoto from '../assets/factory-hero-machining.jpg.asset.json';
import { industries } from '../data/industries';
import { industryMaterials, industryPage, industryPages, industryTools } from '../data/industryPages';
import { materialLabel } from '../lib/materials';
import styles from './Industries.module.css';

function Closing() {
  return (
    <section className={styles.closing}>
      <div className="container">
        <h2>Send your drawing</h2>
        <p>Send us your drawing and application details, and tell us about your component material, machine and quantity.</p>
        <Link to="/contact#enquiry" className={styles.primaryCta}>Send an enquiry</Link>
      </div>
    </section>
  );
}

/** /industries — every industry served; those with approved content link to their own page. */
export function IndustriesOverview() {
  return (
    <div className={styles.main}>
      <PageHero image={heroPhoto.url} alt="A RIDDHI tool machining a component under coolant">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Industries', to: '/industries' }]} />
          <h1 className={styles.pageTitle}>Industries</h1>
          {/* Source: About page, Vision. */}
          <p>To be a trusted and reliable one-stop solution for advanced precision cutting tools across automotive, aerospace, and engineering industries.</p>
        </div>
      </PageHero>
      <section className={styles.section} aria-labelledby="industries-heading">
        <div className="container">
          <div className="section-heading">
            <h2 id="industries-heading">Explore by industry</h2>
          </div>
          <ul className={styles.industryCards}>
            {/* Only industries with their own page get a card. */}
            {industryPages.map(page => {
              const industry = industries.find(entry => entry.label === page.label);
              const Icon = industry?.icon;
              return (
                <li key={page.slug}>
                  <Link to={`/industries/${page.slug}`} className={`${styles.industryCard} ${styles.industryCardLink}`}>
                    {Icon && <Icon size={28} aria-hidden="true" className={styles.industryIcon} />}
                    <h3 className={styles.industryName}>{page.label}<ChevronRight size={18} aria-hidden="true" /></h3>
                    <p className={styles.industryText}>{page.heroLine}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <Closing />
    </div>
  );
}

/** /industries/:slug — approved intro, the tools tagged for the industry and the materials they cut. */
export function IndustryDetail() {
  const { slug } = useParams();
  const page = industryPage(slug);
  if (!page) return <NotFound />;
  const tools = industryTools(page.label);
  const materials = industryMaterials(page.label);
  const lower = page.label.toLowerCase();
  return (
    <div className={styles.main}>
      <PageHero image={page.heroImage} alt={page.heroAlt} focus={page.heroFocus}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Industries', to: '/industries' }, { label: page.label, to: `/industries/${page.slug}` }]} />
          <h1 className={styles.pageTitle}>{page.label}</h1>
          <p className={styles.heroLine}>{page.heroLine}</p>
        </div>
      </PageHero>

      <section className={styles.section}>
        <div className={`container ${styles.introGrid}`}>
          <div className={styles.introText}>
            {page.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {materials.length > 0 && (
            <aside className={styles.materials} aria-labelledby="materials-heading">
              <h2 id="materials-heading" className={styles.materialsTitle}>Workpiece materials</h2>
              <ul className={styles.materialList}>
                {materials.map(material => <li key={material}>{materialLabel(material)}</li>)}
              </ul>
            </aside>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.toolsSection}`} aria-labelledby="tools-heading">
        <div className="container">
          <div className="section-heading">
            <h2 id="tools-heading">Tools for {lower} machining</h2>
          </div>
          <ul className={styles.productCards}>
            {tools.map(tool => (
              <li key={tool.href}>
                <Link to={tool.href} className={styles.toolCard}>
                  <div className={styles.toolImage} style={tool.backdrop ? { background: tool.backdrop } : undefined}>
                    {tool.image && <img src={tool.image} alt={tool.imageAlt} width={640} height={480} loading="lazy" decoding="async" />}
                  </div>
                  <div className={styles.toolBody}>
                    <h3 className={styles.toolTitle}>{tool.title}</h3>
                    <p className={styles.toolText}>{tool.text}</p>
                    <span className={styles.toolLink}>View tools <ArrowRight size={14} aria-hidden="true" /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.featured && (
        <section className={styles.section} aria-labelledby="featured-heading">
          <div className={`container ${styles.featured}`}>
            <div className={styles.featuredPhoto}>
              <img src={page.featured.src} alt={page.featured.alt} width={960} height={1200} loading="lazy" decoding="async" />
            </div>
            <div>
              <div className="section-heading">
                <div className="section-eyebrow">Featured tool</div>
                <h2 id="featured-heading">{page.featured.title}</h2>
              </div>
              <p className={styles.featuredCaption}>{page.featured.caption}</p>
              <Link to="/contact#enquiry" className={styles.textLink}>Send your component drawing <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}

      {page.highlight && (
        <section className={styles.section} aria-labelledby="highlight-heading">
          <div className={`container ${styles.highlight}`}>
            <div className="section-heading">
              <h2 id="highlight-heading">{page.highlight.title}</h2>
            </div>
            <p className={styles.highlightBody}>{page.highlight.body}</p>
            <Link to={page.highlight.link.to} className={styles.textLink}>{page.highlight.link.label} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
      )}

      <Closing />
    </div>
  );
}

export default function Industries() {
  const { slug } = useParams();
  return slug ? <IndustryDetail /> : <IndustriesOverview />;
}
