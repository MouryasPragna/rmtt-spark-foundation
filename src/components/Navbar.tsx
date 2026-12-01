import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown, ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import styles from './Navbar.module.css';
import { siteConfig } from '../lib/siteConfig';
import { productNavigation as productOptions } from '../pages/productsData';

const navLinks: Array<{ label: string; href: string; dropdown?: typeof productOptions }> = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products', dropdown: productOptions },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'main' | 'products'>('main');
  const panel = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isActive = (href: string) => href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);
  const productsContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close both menus after navigation. Adjusting state during render when the location changes
  // avoids an extra effect pass (https://react.dev/learn/you-might-not-need-an-effect).
  const [menusLocation, setMenusLocation] = useState(location);
  if (menusLocation !== location) {
    setMenusLocation(location);
    setOpen(false);
    setProductsOpen(false);
    setMobileView('main');
  }

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Slide-in panel behaves as a dialog: Escape closes it, Tab stays inside it.
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); setMobileView('main'); menuButton.current?.focus(); return; }
      if (event.key !== 'Tab' || !panel.current) return;
      const focusable = [...panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(el => !el.closest('[inert]'));
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('a[href], button')?.focus());
    document.addEventListener('keydown', escape);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', escape); };
  }, [open]);
  useEffect(() => {
    if (!productsOpen) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !productsContainer.current?.contains(event.target)) setProductsOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [productsOpen]);

  const closeMobile = () => { setOpen(false); setMobileView('main'); menuButton.current?.focus(); };
  const showView = (view: 'main' | 'products') => {
    setMobileView(view);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>(`[data-view="${view}"] a[href], [data-view="${view}"] button`)?.focus());
  };

  return (
    <>
      <div className={`${styles.topBar} ${scrolled ? styles.topBarHidden : ''}`} role="region" aria-label="Quick contact">
        <div className={styles.topBarInner}>
          <a href={siteConfig.phoneHref} className={styles.topBarLink}>
            <Phone size={13} /> {siteConfig.phone}
          </a>
          <a href={`mailto:${siteConfig.email}`} className={styles.topBarLink}>
            <Mail size={13} /> {siteConfig.email}
          </a>
        </div>
      </div>

      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <Link to="/" className={styles.logo} aria-label="Riddhi Machine Tool Technology home">
            <img src={`${import.meta.env.BASE_URL}logo-header.webp`} srcSet={`${import.meta.env.BASE_URL}logo-header.webp 2x, ${import.meta.env.BASE_URL}logo-header@3x.webp 3x`} alt="Riddhi Machine Tool Technology" width={122} height={40} loading="eager" fetchPriority="high" className={styles.logoImg} />
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            {navLinks.map(link =>
              link.dropdown ? (
                <div
                  key={link.href}
                  ref={productsContainer}
                  className={styles.navItem}
                  onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false); }}
                  onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); setProductsOpen(false); productsButton.current?.focus(); } }}
                >
                  <button
                    type="button"
                    ref={productsButton}
                    onClick={() => setProductsOpen(value => !value)}
                    onKeyDown={event => { if (event.key === 'ArrowDown') { event.preventDefault(); setProductsOpen(true); } }}
                    aria-controls="products-menu"
                    className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
                    aria-expanded={productsOpen}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`${styles.chevron} ${productsOpen ? styles.chevronOpen : ''}`} aria-hidden="true" />
                  </button>
                  {productsOpen && (
                    <div id="products-menu" className={styles.mega}>
                      <div className={styles.megaInner}>
                        {link.dropdown.map(area => (
                          <div key={area.href} className={styles.megaArea}>
                            <Link to={area.href} className={styles.megaCard}>
                              <span className={styles.megaThumb} style={area.imageBackdrop ? { background: area.imageBackdrop } : undefined}>
                                <img src={area.image} alt="" width={400} height={300} loading="lazy" decoding="async" />
                              </span>
                              <span className={styles.megaTitle}>{area.label}<ChevronRight size={16} aria-hidden="true" /></span>
                            </Link>
                            {area.families.length > 0 && (
                              <ul className={styles.megaFamilies} aria-label={`${area.label}: pages`}>
                                {area.families.map(family => <li key={family.href}><Link to={family.href}>{family.label}</Link></li>)}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                      <div className={styles.megaFoot}>
                        <span className={styles.megaLinks}><Link to="/products" className={styles.megaAll}>All products <ArrowRight size={16} aria-hidden="true" /></Link><Link to="/tool-finder" className={styles.megaAll}>Tool finder <ArrowRight size={16} aria-hidden="true" /></Link></span>
                        <span>Need a special tool? <Link to="/contact#enquiry">Send your drawing</Link></span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`${styles.navLink} ${isActive(link.href) ? styles.active : ''}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className={styles.actions}>
            <Link to="/contact#enquiry" className={styles.enquiryBtn}>Send an enquiry</Link>
            <button
              ref={menuButton}
              type="button"
              aria-controls="mobile-navigation"
              className={styles.menuBtn}
              onClick={() => (open ? closeMobile() : setOpen(true))}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Phones and tablets: slide-in panel; Products opens a second view with a Back step. */}
      <div className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`} onClick={closeMobile} aria-hidden="true" />
      <div
        id="mobile-navigation"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
        inert={!open}
      >
        <div className={styles.drawerHead}>
          {mobileView === 'products'
            ? <button type="button" className={styles.drawerBack} onClick={() => showView('main')}><ChevronLeft size={18} aria-hidden="true" /> Back</button>
            : <span className={styles.drawerTitle}>Menu</span>}
          <button type="button" className={styles.drawerClose} onClick={closeMobile} aria-label="Close menu"><X size={20} /></button>
        </div>
        <div className={styles.drawerViews} data-view-current={mobileView}>
          <nav aria-label="Mobile navigation" className={styles.drawerView} data-view="main" inert={mobileView !== 'main'}>
            {navLinks.map(link => link.dropdown ? (
              <button key={link.href} type="button" className={`${styles.drawerLink} ${isActive(link.href) ? styles.drawerActive : ''}`} onClick={() => showView('products')}>
                {link.label}<ChevronRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <Link key={link.href} to={link.href} className={`${styles.drawerLink} ${isActive(link.href) ? styles.drawerActive : ''}`} aria-current={isActive(link.href) ? 'page' : undefined}>
                {link.label}
              </Link>
            ))}
            <Link to="/contact#enquiry" className={styles.drawerCta}>Send an enquiry</Link>
            <div className={styles.drawerContact}>
              <a href={siteConfig.phoneHref}><Phone size={15} aria-hidden="true" /> {siteConfig.phone}</a>
              <a href={`mailto:${siteConfig.email}`}><Mail size={15} aria-hidden="true" /> {siteConfig.email}</a>
            </div>
          </nav>
          <nav aria-label="Products" className={styles.drawerView} data-view="products" inert={mobileView !== 'products'}>
            <Link to="/products" className={styles.drawerLink}>All products<ChevronRight size={18} aria-hidden="true" /></Link>
            <Link to="/tool-finder" className={styles.drawerLink}>Tool finder<ChevronRight size={18} aria-hidden="true" /></Link>
            {productOptions.map(area => (
              <div key={area.href} className={styles.drawerGroup}>
                <Link to={area.href} className={styles.drawerArea}>
                  <span className={styles.drawerThumb} style={area.imageBackdrop ? { background: area.imageBackdrop } : undefined}><img src={area.image} alt="" width={96} height={72} loading="lazy" decoding="async" /></span>
                  {area.label}
                </Link>
                {area.families.length > 0 && <ul className={styles.drawerFamilies}>
                  {area.families.map(family => <li key={family.href}><Link to={family.href}>{family.label}</Link></li>)}
                </ul>}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
