import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Check } from 'lucide-react';
import ContentPending from './ContentPending';
import PhotoPlaceholder from './PhotoPlaceholder';
import CountUpText from './CountUpText';
import { caseStudies, caseStudiesSection, type CasePhoto } from '../data/caseStudies';
import { SHOW_PENDING } from '../lib/contentPending';
import styles from './CaseStudies.module.css';

function Photo({ photo, label }: { photo: CasePhoto; label: string }) {
  return (
    <figure className={styles.photo}>
      {photo.src
        ? <img src={photo.src} alt={photo.alt} width={1500} height={500} loading="lazy" decoding="async" draggable={false} />
        : <div className={styles.placeholder}><PhotoPlaceholder icon={Camera} /></div>}
      <figcaption className={styles.photoLabel}>{label}</figcaption>
    </figure>
  );
}

/**
 * Services page case studies, laid out like the Solid Carbide family pages: a full-width studio
 * band with the before and after photos, then the story on the left (challenge, solution, result)
 * and a results card on the right. Copy and approval state live in src/data/caseStudies.ts.
 */
export default function CaseStudies() {
  return (
    <section className={styles.section} aria-labelledby="case-studies-heading">
      <div className="container">
        <div className={`section-heading ${styles.head}`}>
          <h2 id="case-studies-heading">{caseStudiesSection.heading}</h2>
          <p>{caseStudiesSection.intro}</p>
        </div>
      </div>
      {caseStudies.map((study, index) => {
        const hasPhotos = Boolean(study.images.before.src && study.images.after.src);
        const pendingFigures = [...study.result, ...study.chips].filter(item => !item.approved);
        const chips = study.chips.filter(chip => chip.approved);
        return (
          <article key={study.id} className={styles.study} aria-labelledby={`case-${study.id}`}>
            {(hasPhotos || SHOW_PENDING) && (
              <div className={`container ${styles.band}`}>
                <div className={styles.photos}>
                  <Photo photo={study.images.before} label="Before" />
                  <Photo photo={study.images.after} label="After" />
                </div>
              </div>
            )}
            <div className={`container ${styles.detail}`}>
              {!hasPhotos && <ContentPending note="Before and after photos will be added once the original images are supplied." />}
              <div className={styles.grid}>
                <div className={styles.text}>
                  <p className={styles.tag}>Case study {index + 1} · {study.tag}</p>
                  <h3 id={`case-${study.id}`} className={`section-heading-title ${styles.title}`}>{study.title}</h3>
                  <h4 className={styles.subhead}>The challenge</h4>
                  <p className={styles.para}>{study.challenge}</p>
                  <h4 className={styles.subhead}>Our solution</h4>
                  <p className={styles.para}>{study.solution}</p>
                  <h4 className={styles.subhead}>The result</h4>
                  <p className={styles.para}>{study.result.filter(r => r.approved).map(r => r.text).join(' ')}</p>
                </div>
                <aside className={styles.card} aria-label={`${study.title}: results`}>
                  {chips.length > 0 && <>
                    <h4 className={styles.cardHead}>Key results</h4>
                    <ul className={styles.keyResults}>
                      {chips.map(chip => (
                        <li key={chip.text}><Check size={16} aria-hidden="true" /><span><CountUpText text={chip.text} count={chip.count} /></span></li>
                      ))}
                    </ul>
                  </>}
                  {pendingFigures.length > 0 && (
                    <ContentPending note={`Figures awaiting client approval: ${pendingFigures.map(item => item.text).join(' · ')}`} />
                  )}
                  <h4 className={styles.cardHead}>Customer benefit</h4>
                  <p className={styles.benefit}>{study.customerBenefit}</p>
                  <h4 className={styles.cardHead}>Related tools</h4>
                  <Link to={study.relatedLink.to} className={styles.sectionLink}>
                    {study.relatedLink.label} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </aside>
              </div>
            </div>
          </article>
        );
      })}
      <div className="container">
        <Link to={caseStudiesSection.cta.to} className={styles.primaryCta}>
          {caseStudiesSection.cta.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
