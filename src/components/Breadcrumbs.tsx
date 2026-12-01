import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { canonicalUrl } from '../lib/routeMeta';
import styles from './Breadcrumbs.module.css';

export type Crumb = { label: string; to: string };

/** "You are here" trail for product pages: Home › Products › area › family. The last crumb is the
 *  current page (not a link). Also writes BreadcrumbList structured data for search results. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: 'Home', to: '/' }, ...items];
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.label, item: canonicalUrl(crumb.to) })),
  }).replace(/</g, '\\u003c');
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <ol>
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={crumb.to}>
              {last
                ? <span aria-current="page">{crumb.label}</span>
                : <><Link to={crumb.to}>{crumb.label}</Link><ChevronRight size={14} aria-hidden="true" /></>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
