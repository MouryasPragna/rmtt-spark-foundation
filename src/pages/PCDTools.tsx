import { ArrowDown } from 'lucide-react';
import ImageSlider from '../components/ImageSlider';
import styles from './Products.module.css';
import pcdToolingRange from '../assets/pcd-tool-range-photo.webp.asset.json';
import boringDrawing from '../assets/pcd-boring-drawing.webp';
import boringTool from '../assets/pcd-boring-tool.webp';

// Detail-column slides: the customer's drawing, the finished tool made to it, then the range photo.
const SLIDES = [
  { src: boringDrawing, alt: 'Customer drawing of a PCD boring tool: Ø30.085 ±0.003 cutting diameter, 265 mm overall length, Ø70 flange', label: "Customer's drawing" },
  { src: boringTool, alt: 'The finished RIDDHI PCD boring tool RDH70-0412 (Ø30.085 × 265.0), made to that drawing', label: 'Finished tool: RIDDHI RDH70-0412' },
  { src: pcdToolingRange.url, alt: 'PCD tools from the RIDDHI range — pictured examples', label: 'PCD tools from the RIDDHI range' },
];
const WHY_PCD = [
  'PCD cutting material has the highest hardness of any other cutting material and a very smooth chip surface. Aluminium has an affinity to attract built-up edges at the cutting zone due to its soft nature and the heat generated while cutting, thus sticking quickly to the cutting edge. This is very bad for machining performance, especially if the tools are made with solid carbide material.',
  'PCD, due to its highest hardness together with an ultra-fine microstructure, high surface smoothness, and sharp cutting edges, has zero or very low effect of built-up edge, especially while machining aluminium. This helps to operate the tool at the highest cutting speeds and feeds, reducing machining time drastically together with very long tool life.',
];

const BENEFITS = [
  'Highest wear resistance, longer tool life',
  'Tight tolerances can be achieved for longer machining cycles',
  'Surface finish less than Ra 0.2 is possible to achieve',
  'Multi-operations can be combined into a single tool, thus eliminating the need for multiple tools, lowering production costs, and achieving the highest process capability.',
];

/** PCD Tools section of /products/pcd (was its own page at /products/pcd/pcd-tooling, now a redirect here). */
export default function PCDToolsSection() {
  return (
      <section id="pcd-tooling" className={styles.catalogueSection} aria-labelledby="pcd-tooling-heading">
        <div className="container">
          <div className={`section-heading ${styles.sectionHeadRow}`}>
            <h2 id="pcd-tooling-heading" className={styles.catTitle}>PCD Tools</h2>
            <p className={styles.sectionHeadSub}>RIDDHI adapts its extensive experience and know-how, offering application-based individual solutions for drilling, milling, and precision boring PCD tools.</p>
          </div>
          <div className={styles.detailGrid}>
            <div className={styles.detailImage}>
              <ImageSlider slides={SLIDES} ratio="495 / 840" width={495} height={840} label="PCD tool images" eager />
            </div>
            <div>
              <p className={styles.catIntro}>
                Our approach begins with understanding the customer's component and application requirements. Based on these insights, we provide application-specific engineering solutions, covering the complete PCD tooling process—from proposal and tool design to manufacturing at our state-of-the-art facility—ensuring solutions that meet the customer's performance and production requirements.
              </p>
              <h3 id="why-pcd" className={styles.pcdSubTitle}>Why PCD?</h3>
              {WHY_PCD.map(paragraph => <p key={paragraph.slice(0, 24)} className={styles.catIntro}>{paragraph}</p>)}
              <h3 className={styles.pcdSubTitle}>Benefits</h3>
              <ul className={styles.applicationList}>
                {BENEFITS.map(benefit => <li key={benefit}>{benefit}</li>)}
              </ul>
              <a href="#pcd-technology" className={styles.pcdNextLink} onClick={event => {
                const target = document.getElementById('pcd-technology');
                if (!target) return;
                event.preventDefault();
                target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
                history.replaceState(null, '', '#pcd-technology');
              }}>Next: how an RMTT PCD tool is built <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>
  );
}
