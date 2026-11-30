import { Link } from 'react-router-dom';
import { ArrowRight, Camera } from 'lucide-react';
import ContentPending from './ContentPending';
import PhotoPlaceholder from './PhotoPlaceholder';
import CountUpText from './CountUpText';
import { caseStudies, caseStudiesSection, type CasePhoto } from '../data/caseStudies';
import { SHOW_PENDING } from '../lib/contentPending';
import styles from './CaseStudies.module.css';

function Photo({ photo, label }: { photo: CasePhoto; label: string }) {
  return (
    <figure className={styles.photo}>
      <div className={styles.photoFrame}>
        {photo.src
          ? <img src={photo.src} alt={photo.alt} width={1500} height={500} loading="lazy" decoding="async" draggable={false} />
          : <PhotoPlaceholder icon={Camera} />}
      </div>
      <figcaption className={styles.photoLabel}>{label}</figcaption>
    </figure>
  );
}

/** Services page case studies; copy and approval state live in src/data/caseStudies.ts. */
export default function CaseStudies() {
  return (
    <section className={styles.section} aria-labelledby="case-studies-heading">
      <div className="container">
        <div className={`section-heading ${styles.head}`}>
          <h2 id="case-studies-heading">{caseStudiesSection.heading}</h2>
          <p>{caseStudiesSection.intro}</p>
        </div>
        <div className={styles.caseGrid}>
          {caseStudies.map(study => {
            const hasPhotos = Boolean(study.images.before.src && study.images.after.src);
            const pendingFigures = [...study.result, ...study.chips].some(item => !item.approved);
            const chips = study.chips.filter(chip => chip.approved);
            return (
              <article key={study.id} className={styles.card} aria-labelledby={`case-${study.id}`}>
                {(hasPhotos || SHOW_PENDING) && (
                  <div className={styles.photos}>
                    <Photo photo={study.images.before} label="Before" />
                    <Photo photo={study.images.after} label="After" />
                  </div>
                )}
                {!hasPhotos && <ContentPending note="Before and after photos will be added once the original images are supplied." />}
                <div className={styles.body}>
                  <p className={styles.tag}>{study.tag}</p>
                  <h3 id={`case-${study.id}`} className={styles.title}>{study.title}</h3>
                  <dl className={styles.story}>
                    <dt>Challenge</dt>
                    <dd>{study.challenge}</dd>
                    <dt>Solution</dt>
                    <dd>{study.solution}</dd>
                    <dt>Result</dt>
                    <dd>{study.result.filter(r => r.approved).map(r => r.text).join(' ')}</dd>
                  </dl>
                  {chips.length > 0 && (
                    <ul className={styles.chips} aria-label="Results">
                      {chips.map(chip => <li key={chip.text}><CountUpText text={chip.text} count={chip.count} /></li>)}
                    </ul>
                  )}
                  {pendingFigures && (
                    <ContentPending note={`Figures awaiting client approval: ${[...study.result, ...study.chips].filter(item => !item.approved).map(item => item.text).join(' · ')}`} />
                  )}
                  <p className={styles.benefit}><strong>Customer benefit:</strong> {study.customerBenefit}</p>
                  <Link to={study.relatedLink.to} className={styles.sectionLink}>
                    {study.relatedLink.label} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <Link to={caseStudiesSection.cta.to} className={styles.primaryCta}>
          {caseStudiesSection.cta.label} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
