import styles from './Products.module.css';
import PcdAnatomy from '../components/PcdAnatomy';

/** Approved copy only: the PCD Tooling Technology blurb and the Manufacturing technology capability block. */
const TECHNOLOGY = [
  {
    title: 'PCD material',
    body: 'PCD combines very high hardness, an ultra-fine microstructure, smooth chip surfaces and sharp cutting edges. Aluminium can adhere at a hot cutting edge and form built-up edge, impairing machining performance. PCD reduces this effect compared with solid carbide and supports high speeds, feeds and long tool life.',
  },
  {
    title: 'Manufacturing technology',
    body: 'Wire EDM, lapping and grinding of cutting edges on solid carbide or steel tool bodies, with seamless brazing, high-quality pocket seats and smooth flutes.',
  },
];

/** PCD Technology section of /products/pcd (was its own page at /products/pcd/pcd-technology, now a redirect here):
 *  how an RMTT PCD tool is built (anatomy), then the material and manufacturing story. */
export default function PCDTechnologySection() {
  return (
      <section id="pcd-technology" className={`${styles.catalogueSection} ${styles.pcdTechSection}`} aria-labelledby="pcd-technology-heading">
        <div className="container">
          <div className={`section-heading ${styles.sectionHeadRow}`}>
            <h2 id="pcd-technology-heading" className={styles.catTitle}>PCD Technology</h2>
          </div>
          <PcdAnatomy />
          <div className={`${styles.techBlocks} ${styles.afterAnatomy}`}>
            {TECHNOLOGY.map(block => (
              <div key={block.title}>
                <h2 className={`section-heading-title ${styles.subCatTitle}`}>{block.title}</h2>
                <p className={styles.catIntro}>{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
