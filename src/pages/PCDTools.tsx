import Breadcrumbs from '../components/Breadcrumbs';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './Products.module.css';
import pcdToolingRange from '../assets/pcd-tool-range-photo.webp.asset.json';
import boringDrawing from '../assets/pcd-boring-drawing.webp';
import boringTool from '../assets/pcd-boring-tool.webp';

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

/** PCD Tools page in the Solid Carbide family-page pattern: intro, then image beside the approved copy. */
export default function PCDTools() {
  const { hash } = useLocation();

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
  }, [hash]);

  return (
    <div className={styles.main}>
      <section className={styles.productIntro}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: 'PCD Tools', to: '/products/pcd' }, { label: 'PCD Tool Solutions', to: '/products/pcd/pcd-tooling' }]} />
          <h1 className={styles.pageTitle}>Precision PCD Tooling for High-Performance Machining</h1>
          <p className={styles.pageSubtitle}>
            PCD (Polycrystalline Diamond) tools are the top choice for highly productive machining of aluminium parts in the automotive and aerospace industries.
          </p>
          <p className={styles.pageSubtitleSecond}>
            RIDDHI adapts its extensive experience and know-how, offering application-based individual solutions for drilling, milling, and precision boring PCD tools.
          </p>
          <div className={styles.jumpLinks}>
            <Link to="/products/pcd/pcd-tooling" className={styles.jumpLink} style={{ background: 'rgba(30, 51, 68,0.08)' }} aria-current="page">PCD Tools</Link>
            <Link to="/products/pcd/pcd-technology" className={styles.jumpLink}>PCD Technology</Link>
          </div>
        </div>
      </section>

      <section className={styles.catalogueSection} aria-labelledby="pcd-tooling-heading">
        <div className="container">
          <h2 id="pcd-tooling-heading" className="visually-hidden">PCD tooling detail</h2>
          <div className={styles.detailGrid}>
            <div className={styles.detailImage}>
              <img
                src={pcdToolingRange.url}
                alt="PCD tools from the RIDDHI range — pictured examples"
                width={800}
                height={800}
                loading="eager"
                decoding="async"
                draggable={false}
                className={styles.protectedImg}
              />
            </div>
            <div>
              <p className={styles.catIntro}>
                Our approach begins with understanding the customer's component and application requirements. Based on these insights, we provide application-specific engineering solutions, covering the complete PCD tooling process—from proposal and tool design to manufacturing at our state-of-the-art facility—ensuring solutions that meet the customer's performance and production requirements.
              </p>
              <h2 id="why-pcd" className={`section-heading-title ${styles.subCatTitle}`}>Why PCD?</h2>
              {WHY_PCD.map(paragraph => <p key={paragraph.slice(0, 24)} className={styles.catIntro}>{paragraph}</p>)}
              <h2 className={`section-heading-title ${styles.subCatTitle}`}>Benefits</h2>
              <ul className={styles.applicationList}>
                {BENEFITS.map(benefit => <li key={benefit}>{benefit}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Drawing to finished tool, in the same pattern as the brazed carbide page. The caption states
          only what is on the drawing and engraved on the tool. */}
      <section className={styles.storySection} aria-labelledby="pcd-drawing-heading">
        <div className="container">
          <div className={styles.pcdPairGrid}>
            <div>
              <h2 id="pcd-drawing-heading" className={`section-heading-title ${styles.catTitle}`}>From drawing to finished tool</h2>
              <p className={styles.storyText}>A PCD boring tool made to the customer's drawing: a Ø30.085 ±0.003 mm cutting diameter on a 265 mm tool with a Ø70 mm flange.</p>
              <p className={styles.storyText}>Each tool is checked against the drawing on the Walter Helicheck before dispatch.</p>
            </div>
            <figure className={styles.drawingToTool}>
              <div className={styles.drawingToToolPair}>
                <img src={boringDrawing} alt="Customer drawing of a PCD boring tool: Ø30.085 ±0.003 cutting diameter, 265 mm overall length, Ø70 flange" width={700} height={1050} loading="lazy" decoding="async" />
                <span className={styles.drawingToToolArrow} aria-hidden="true"><ArrowRight size={22} /></span>
                <img src={boringTool} alt="The finished RIDDHI PCD boring tool RDH70-0412 on its flange" width={700} height={1050} loading="lazy" decoding="async" />
              </div>
              <figcaption>From the customer's drawing to the finished tool: RIDDHI RDH70-0412, Ø30.085 × 265.0</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
