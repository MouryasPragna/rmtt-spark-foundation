import PageHero from '../components/PageHero';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import styles from './Technology.module.css';
import ZoomImage from '../components/ZoomImage';
import ContentPending from '../components/ContentPending';
import CaseStudies from '../components/CaseStudies';
import { equipment } from '../data/equipment';
import { serviceBlocks } from '../data/services';
import { SHOW_PENDING } from '../lib/contentPending';
import analysisDrawing from '../assets/process-analysis.webp';
import designPhoto from '../assets/process-design.webp';
import vollmerClosePhoto from '../assets/process-vollmer.webp';
import inspectionPhoto from '../assets/process-inspection.webp';

// Each process step sits beside one client image; rows alternate photo left / photo right.
// focus keeps the subject in frame when a 3:4 process photo is shown in the 4:3 frame.
const processSteps = [
  { title: 'Application analysis', desc: 'You share the part drawing, material, machine type and cycle requirements. We analyse and design the optimal tool geometry.', image: analysisDrawing, alt: 'Engineering drawing of a RIDDHI shell cutter, section and end view', focus: '50% 50%', contain: true },
  { title: 'Tool design & DFM', desc: 'Our engineers create the tool design optimised for your application. We apply Design for Manufacturability to balance performance and cost.', image: designPhoto, alt: 'End view of a multi-flute RIDDHI PCD tool showing its cutting geometry', focus: '50% 50%', contain: false },
  { title: 'Manufacturing', desc: 'Tool is manufactured on SAACKE grinding or VOLLMER EDM, with edge preparation and appropriate coating applied.', image: vollmerClosePhoto, alt: 'Close-up of a PCD tool being machined on the VOLLMER under coolant', focus: '50% 55%', contain: false },
  { title: 'Inspection & dispatch', desc: 'The facility includes Walter Helicheck measurement equipment.', image: inspectionPhoto, alt: 'A tool under the ring light of the quality-checking machine', focus: '50% 30%', contain: false },
];

export default function Technology() {
  return (
    <div className={styles.main}>
      <PageHero image={`${import.meta.env.BASE_URL}images/hero/services-hero.webp`} alt="RIDDHI solid carbide drill and a PCD tool on a dark reflective surface" focus="75% 55%">
        <div className="section-eyebrow">Our capabilities</div>
        <h1>Technology & services</h1>
        <p>The Bengaluru facility includes SAACKE grinding, VOLLMER Wire EDM and Walter Helicheck measurement equipment — supporting customers from application analysis to dispatch.</p>
      </PageHero>

      {/* Services — MAPAL information pattern with pending-evidence placeholders */}
      <section className={styles.servicesSection} aria-labelledby="services-heading">
        <div className="container">
          <div className={`section-heading ${styles.servicesHead}`}>
            <div className="section-eyebrow">Beyond manufacturing</div>
            <h2 id="services-heading" className={styles.servicesTitle}>Services</h2>
            <p className={styles.servicesSub}>Support around the tools themselves, from the first enquiry to long-term supply.</p>
          </div>
          <div className={styles.zigzag}>
            {serviceBlocks.filter(block => SHOW_PENDING || !block.pending).map((block, i) => (
              <article key={block.id} className={`${styles.zigRow} ${i % 2 ? styles.zigReverse : ''}`}>
                <div className={styles.zigPhoto} data-wipe={i % 2 ? 'rtl' : undefined}>
                  <img src={block.image} alt={block.imageAlt} width={1200} height={900} loading="lazy" decoding="async" />
                </div>
                <div className={styles.zigText} data-from={i % 2 ? 'left' : 'right'}>
                  <h3 className={styles.zigTitle}>{block.title}</h3>
                  {block.pending
                    ? <ContentPending tone="inline" what="This service" />
                    : <p className={styles.zigBody}>{block.body}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CaseStudies />

      {/* Process */}
      <section className={styles.processSection} data-surface="dark">
        <div className="container">
          <div className={`section-heading ${styles.processHead}`}>
            <div className="section-eyebrow">From enquiry to delivery</div>
            <h2 className={styles.processTitle}>Our manufacturing process</h2>
            <p className={styles.processSub}>Transparent, fast and technical — from your requirement to a precision tool at your machine.</p>
          </div>
          <ol className={`${styles.zigzag} ${styles.zigDark}`}>
            {processSteps.map((p, i) => (
              <li key={p.title} className={`${styles.zigRow} ${i % 2 ? styles.zigReverse : ''}`}>
                <div className={`${styles.zigPhoto} ${p.contain ? styles.zigPaper : ''}`} data-wipe={i % 2 ? 'rtl' : undefined}>
                  <img src={p.image} alt={p.alt} width={1200} height={900} loading="lazy" decoding="async" style={{ objectPosition: p.focus }} />
                </div>
                <div className={styles.zigText} data-from={i % 2 ? 'left' : 'right'}>
                  <h3 className={styles.zigTitle}>{p.title}</h3>
                  <p className={styles.zigBody}>{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Machines */}
      <section className={styles.machinesSection}>
        <div className="container">
          <h2 className="section-heading-title">Equipment</h2>
          <div className={styles.machinesGrid}>
            {equipment.map(m => (
              <article key={m.num} className={`${styles.machineCard} ${m.image ? '' : styles.machineCardText}`}>
                {m.image && (
                  <div className={styles.machineImg}>
                    <ZoomImage src={m.image} alt={m.imageAlt} width={1000} height={700} />
                  </div>
                )}
                <div className={styles.machineBody}>
                  <h2 className={styles.machineName}>{m.name}</h2>
                  <p className={styles.machineDetail}>{m.detail}</p>
                  {m.uses && (
                    <ul className={styles.machineSpecs}>
                      {m.uses.map(u => (
                        <li key={u} className={styles.machineSpec}>
                          <Check size={15} className={styles.specIcon} aria-hidden="true" />
                          {u}
                        </li>
                      ))}
                    </ul>
                  )}

                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2 className={styles.ctaTitle}>See our technology in action</h2>
          <p className={styles.ctaSub}>Submit your application requirement and our engineers will demonstrate how our equipment solves your machining challenge.</p>
          <Link to="/contact" className={styles.ctaBtn}>
            Start a technical discussion <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
}
