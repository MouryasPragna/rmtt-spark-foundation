import styles from './Products.module.css';
import PcdAnatomy from '../components/PcdAnatomy';

/**
 * PCD Technology section of /products/pcd (was its own page at /products/pcd/pcd-technology, now a
 * redirect here): how an RMTT PCD tool is built. Each point is said once on the page: the anatomy
 * covers the manufacturing steps (wire EDM + lapping and grinding, seamless brazing, pocket seats,
 * flutes, carbide and steel bodies), and what PCD material does is under "Why PCD?" in PCD Tools.
 */
export default function PCDTechnologySection() {
  return (
    <section id="pcd-technology" className={`${styles.catalogueSection} ${styles.pcdTechSection}`} aria-labelledby="pcd-technology-heading">
      <div className="container">
        <div className={`section-heading ${styles.sectionHeadRow}`}>
          <h2 id="pcd-technology-heading" className={styles.catTitle}>PCD Technology</h2>
          <p className={styles.sectionHeadSub}>How an RMTT PCD tool is built: seven details, from the PCD grade to the tool body, that decide how long a PCD tool cuts accurately.</p>
        </div>
        <PcdAnatomy />
      </div>
    </section>
  );
}
