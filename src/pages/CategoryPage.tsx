import Breadcrumbs from '../components/Breadcrumbs';
import ImageSlider from '../components/ImageSlider';
import PCDToolsSection from './PCDTools';
import PCDTechnologySection from './PCDTechnology';
import SectionNav from '../components/SectionNav';

const PCD_SECTIONS = [{ id: 'pcd-tooling', label: 'PCD Tools' }, { id: 'pcd-technology', label: 'PCD Technology' }];
import { useEffect } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import { ArrowRight, CircleCheck } from 'lucide-react';
import styles from './Products.module.css';
import { areaName, categories, type Category } from './productsData';
import ContentPending from '../components/ContentPending';
import PageHero from '../components/PageHero';
import StudioPhoto from '../components/StudioPhoto';
import { SHOW_PENDING } from '../lib/contentPending';

/**
 * Competence page in the MAPAL information pattern: hero intro, product-family
 * brief cards, key capability blocks, then product-family sections with the actual tools.
 */
export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { hash } = useLocation();
  const cat: Category | undefined = categories.find(c => c.id === categoryId);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top: y, behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [hash, categoryId]);

  if (!cat) return <Navigate to="/products" replace />;

  return (
    <div className={styles.main}>
      {cat.heroImage && cat.studio ? (
        <section className={styles.studioHero} data-page-hero>
          <div className={`container ${styles.studioHeroHead}`}>
            <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: areaName(cat.id), to: `/products/${cat.id}` }]} />
            <h1 className={styles.pageTitle}>{cat.headline}</h1>
          </div>
          <StudioPhoto src={cat.heroImage} alt={cat.heroAlt ?? ''} eager maxWidth={1280} backdrop={cat.studioBackdrop} />
        </section>
      ) : cat.heroImage ? (
        <PageHero image={cat.heroImage} alt={cat.heroAlt ?? ''} tools>
          <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: areaName(cat.id), to: `/products/${cat.id}` }]} />
          <h1 className={styles.pageTitle}>{cat.headline}</h1>
        </PageHero>
      ) : null}
      <section className={styles.productIntro}>
        <div className="container">
          {cat.heroImage ? null : (
            <>
              <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: areaName(cat.id), to: `/products/${cat.id}` }]} />
              <h1 className={styles.pageTitle}>{cat.headline}</h1>
            </>
          )}
          {cat.story ? <h2 className={`section-heading-title ${styles.storyHeading}`}>{cat.story.heading}</h2> : null}
          <p className={styles.pageSubtitle}>{cat.intro}</p>
          {cat.intro2 && cat.id !== 'pcd' ? <p className={styles.pageSubtitleSecond}>{cat.intro2}</p> : null}
        </div>
      </section>

      {/* Single-page categories: construction (drawing next to the finished tool), then solutions */}
      {cat.story && <section className={styles.storySection} aria-labelledby="construction-heading">
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storySlider}>
              <ImageSlider
                label="From the customer's drawing to the finished tool"
                ratio="2 / 3" width={700} height={1050} background="#f1f2f4"
                slides={[
                  { src: cat.story.drawingToTool.drawing, alt: cat.story.drawingToTool.drawingAlt, label: "Customer's drawing" },
                  { src: cat.story.drawingToTool.tool, alt: cat.story.drawingToTool.toolAlt, label: `Finished tool: RIDDHI ${cat.story.drawingToTool.model}` },
                ]}
              />
            </div>
            <div>
              <h2 id="construction-heading" className={`section-heading-title ${styles.catTitle}`}>{cat.story.construction.heading}</h2>
              {cat.story.construction.paragraphs.map(text => <p key={text} className={styles.storyText}>{text}</p>)}
            </div>
          </div>
        </div>
      </section>}
      {cat.story && <section className={styles.capSection} aria-labelledby="solutions-heading">
        <div className="container">
          <div className={`section-heading ${styles.sectionHeadRow}`}>
            <h2 id="solutions-heading" className={styles.catTitle}>{cat.story.solutions.heading}</h2>
          </div>
          <ul className={styles.solutionsList}>
            {cat.story.solutions.items.map(item => <li key={item}><CircleCheck size={20} aria-hidden="true" /><span>{item}</span></li>)}
          </ul>
        </div>
      </section>}

      {/* Product families — brief cards linking to each family page */}
      {cat.id !== 'pcd' && cat.subcategories.length > 0 && <section id={cat.id} className={styles.catSection} aria-labelledby="families-heading">
        <div className="container">
          <div className={`section-heading ${styles.sectionHeadRow}`}>
            <h2 id="families-heading" className={styles.catTitle}>Product families</h2>
            <p className={styles.sectionHeadSub}>Each tool category has its own page with the tools in that programme.</p>
          </div>
          <div className={styles.familiesGrid}>
            {cat.subcategories.map(sub => (
              <Link key={sub.id} to={`/products/${cat.id}/${sub.id}`} className={`${styles.familyCard} ${sub.cardImage ? styles.familyCardPhoto : ''}`}>
                {sub.cardImage ? (
                  <div className={styles.familyCardMedia}>
                    <img src={sub.cardImage} alt={sub.cardImageAlt ?? ''} width={800} height={450} loading="lazy" decoding="async" />
                  </div>
                ) : null}
                <div className={styles.familyCardBody}>
                  <h3 className={styles.familyTitle}>{sub.title}</h3>
                  <p className={styles.familyBlurb}>{sub.blurb}</p>
                  <span className={styles.solutionLink} style={{ color: cat.color }}>
                    View the family <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>}

      {/* PCD: the PCD Tools and PCD Technology content lives on this page (the old sub-pages redirect here). */}
      {/* Wrapper bounds the sticky tabs: they let go once the PCD Technology section ends. */}
      {cat.id === 'pcd' && <div>
        <SectionNav sections={PCD_SECTIONS} />
        <PCDToolsSection />
        <PCDTechnologySection />
      </div>}

      {/* Key capability blocks — MAPAL key-info pattern */}
      {/* PCD: every capability is already said once in the PCD Tools or PCD Technology section above. */}
      {cat.capabilities.length > 0 && cat.id !== 'pcd' && <section className={styles.capSection} aria-labelledby="capabilities-heading">
        <div className="container">
          <div className={`section-heading ${styles.sectionHeadRow}`}>
            <h2 id="capabilities-heading" className={styles.catTitle}>Key capabilities</h2>
            <p className={styles.sectionHeadSub}>What defines the tools in this programme.</p>
          </div>
          <div className={styles.capGrid}>
            {cat.capabilities.filter(block => SHOW_PENDING || !block.pending).map(block => (
              <div key={block.id} className={styles.capBlock}>
                <h3 className={styles.capTitle}>{block.title}</h3>
                {block.body ? <p className={styles.capBody}>{block.body}</p> : null}
                {block.pending ? <ContentPending tone="inline" what="This capability" /> : block.pendingNote ? <ContentPending tone="inline" note={block.pendingNote} /> : null}
              </div>
            ))}
          </div>
        </div>
      </section>}

      {/* Other product families: placed at the end so it reads as "what next", not as a filter on this page. */}
      <section className={styles.otherFamilies} aria-labelledby="other-families-heading">
        <div className="container">
          <h2 id="other-families-heading" className={`section-heading-title ${styles.otherFamiliesTitle}`}>Other product families</h2>
          <ul className={styles.otherFamiliesGrid}>
            {categories.filter(c => c.id !== cat.id).map(c => (
              <li key={c.id}>
                <Link to={`/products/${c.id}`} className={styles.otherFamilyCard}>
                  <c.icon size={22} aria-hidden="true" className={styles.otherFamilyIcon} />
                  <span className={styles.otherFamilyText}>
                    <span className={styles.otherFamilyName}>{areaName(c.id)}</span>
                    {c.headline !== areaName(c.id) ? <span className={styles.otherFamilyLine}>{c.headline}</span> : null}
                  </span>
                  <ArrowRight size={18} aria-hidden="true" className={styles.otherFamilyArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Don't see what you need?</h2>
          <p className={styles.ctaSub}>
            Special machining tasks require special tools. We manufacture custom tools individually
            tailored to the customer's requirements — share your drawing or describe your challenge.
          </p>
          <Link to="/contact" className={styles.ctaBtn}>
            Describe your requirement <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
