import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import styles from './Footer.module.css';
import { siteConfig } from '../lib/siteConfig';
import { productNavigation } from '../pages/productsData';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.brand}>
              <Link to="/" aria-label="Riddhi Machine Tool Technology home" className={styles.logoLink}>
                <img src={`${import.meta.env.BASE_URL}logo-footer.webp`} alt="Riddhi Machine Tool Technology" width={440} height={117} loading="lazy" className={styles.logoImg} />
              </Link>
              <p className={styles.tagline}>Engineering confidence in every cut.</p>
              <p className={styles.about}>Solid Carbide Tools, PCD Tools and brazed carbide cutting tools, made in Bengaluru.</p>
              <div className={styles.brandRow}>
                <span className={styles.makeInIndia}>
                  <img src={`${import.meta.env.BASE_URL}make-in-india.webp`} alt="Make in India" width={400} height={188} loading="lazy" />
                </span>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Riddhi on LinkedIn (opens in a new tab)"
                  className={styles.social}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <div className={styles.col}>
              <h2 className={styles.colTitle}>Products</h2>
              <ul className={styles.links}>
                {productNavigation.map(area => <li key={area.href}><Link to={area.href}>{area.label}</Link></li>)}
                <li><Link to="/tool-finder">Tool finder</Link></li>
              </ul>
            </div>

            <div className={styles.col}>
              <h2 className={styles.colTitle}>Company</h2>
              <ul className={styles.links}>
                <li><Link to="/about">About Riddhi</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/industries">Industries</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className={styles.col}>
              <h2 className={styles.colTitle}>Contact</h2>
              <ul className={styles.contactList}>
                <li>
                  <MapPin size={16} className={styles.contactIcon} aria-hidden="true" />
                  <span>{siteConfig.address.street},<br />{siteConfig.address.cityLine}</span>
                </li>
                <li>
                  <Phone size={16} className={styles.contactIcon} aria-hidden="true" />
                  <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
                </li>
                <li>
                  <Mail size={16} className={styles.contactIcon} aria-hidden="true" />
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              </ul>
              <Link to="/contact#enquiry" className={styles.footerCta}>Send an enquiry</Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <span>© {new Date().getFullYear()} Riddhi Machine Tool Technology. Images may not be copied or reused without permission.</span>
            <div className={styles.bottomLinks}>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Use</Link>
              <span>Designed by Mouryas Pragna LLP</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
