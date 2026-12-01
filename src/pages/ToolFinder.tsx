import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { industryNames } from '../data/industries';
import { industryPages } from '../data/industryPages';
import { MATERIAL_GROUPS, OPERATIONS, enquiryHref, findTools, parseQuery, type FinderEntry, type FinderQuery } from '../data/toolFinder';
import styles from './ToolFinder.module.css';

// Industry filter offers only industries with tagged products (those with their own page).
const INDUSTRY_OPTIONS = industryPages.map(page => page.label);

type Option = { id: string; label: string };

function Choice({ name, legend, options, value, onPick, anyLabel }: { name: string; legend: string; options: Option[]; value?: string; onPick: (value?: string) => void; anyLabel?: string }) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.chips}>
        {anyLabel && (
          <label className={styles.chip}>
            <input type="radio" name={name} checked={!value} onChange={() => onPick(undefined)} />
            <span>{anyLabel}</span>
          </label>
        )}
        {options.map(option => (
          <label key={option.id} className={styles.chip}>
            <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => onPick(option.id)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ResultCard({ entry }: { entry: FinderEntry }) {
  return (
    <li>
      <Link to={entry.href} className={styles.card}>
        <div className={styles.cardImage} style={entry.backdrop ? { background: entry.backdrop } : undefined}>
          {entry.image && <img src={entry.image} alt={entry.imageAlt} width={640} height={480} loading="lazy" decoding="async" />}
        </div>
        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>{entry.title}</h3>
          <p className={styles.cardText}>{entry.text}</p>
          <span className={styles.cardLink}>View tools <ArrowRight size={14} aria-hidden="true" /></span>
        </div>
      </Link>
    </li>
  );
}

export default function ToolFinder() {
  const [params, setParams] = useSearchParams();
  const query = parseQuery(params, industryNames);
  const { matches, madeToOrder } = findTools(query);
  const chosen = Boolean(query.op || query.material || query.industry);

  const update = (next: FinderQuery) => {
    const search = new URLSearchParams();
    if (next.op) search.set('op', next.op);
    if (next.material) search.set('material', next.material);
    if (next.industry) search.set('industry', next.industry);
    setParams(search, { replace: true, preventScrollReset: true });
  };

  const count = matches.length + madeToOrder.length;

  return (
    <div className={styles.main}>
      <section className={styles.intro}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: 'Tool finder', to: '/tool-finder' }]} />
          <h1 className={styles.pageTitle}>Tool finder</h1>
          <p className={styles.pageSubtitle}>Choose the operation and your workpiece material to see the RIDDHI tools for the job.</p>
        </div>
      </section>

      <section className={styles.finder} aria-label="Tool finder filters">
        <div className={`container ${styles.layout}`}>
          <form className={styles.filters} onSubmit={event => event.preventDefault()}>
            <Choice name="op" legend="1. Operation" anyLabel="Any" options={[...OPERATIONS]} value={query.op} onPick={op => update({ ...query, op: op as FinderQuery['op'] })} />
            <Choice name="material" legend="2. Workpiece material" anyLabel="Any" options={[...MATERIAL_GROUPS.map(({ id, label }) => ({ id, label })), { id: 'other', label: 'Not sure / other' }]} value={query.material} onPick={material => update({ ...query, material: material as FinderQuery['material'] })} />
            <Choice name="industry" legend="3. Industry (optional)" anyLabel="Any" options={INDUSTRY_OPTIONS.map(label => ({ id: label, label }))} value={query.industry} onPick={industry => update({ ...query, industry })} />
            {chosen && (
              <button type="button" className={styles.reset} onClick={() => update({})}>
                <RotateCcw size={14} aria-hidden="true" /> Clear choices
              </button>
            )}
          </form>

          <div className={styles.results}>
            <h2 className="visually-hidden">Results</h2>
            <p className={styles.count} role="status" aria-live="polite">
              {count === 0 ? 'No standard tool matches these choices.' : `${count} ${count === 1 ? 'result' : 'results'}`}
            </p>
            {matches.length > 0 && (
              <ul className={styles.cards}>{matches.map(entry => <ResultCard key={entry.href} entry={entry} />)}</ul>
            )}
            {madeToOrder.length > 0 && (
              <div className={styles.madeToOrder}>
                <h2 className={styles.subhead}>Made to your requirements</h2>
                <p className={styles.subtext}>Manufactured to customer-specific requirements, for your component and material.</p>
                <ul className={styles.cards}>{madeToOrder.map(entry => <ResultCard key={entry.href} entry={entry} />)}</ul>
              </div>
            )}
            <div className={styles.cta}>
              <div>
                <h2 className={styles.ctaTitle}>Need a special tool?</h2>
                <p>Send us your drawing and application details; your choices here are added to the enquiry.</p>
              </div>
              <Link to={enquiryHref(query)} className={styles.primaryCta}>Send your drawing</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
