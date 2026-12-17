import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { PIECES, SHOWROOM_INFO } from '../data/jewellery';
import { useRates } from '../context/RatesContext';
import { useTray } from '../context/TrayContext';

const ROUTE_TITLES = {
  '/': 'Akshat Jewellers | Amarnath Katra, Pandeypur, Varanasi',
  '/collections': 'Jewellery Collections | Akshat Jewellers, Pandeypur',
  '/bridal': 'Bridal Jewellery & Old Gold Exchange | Akshat Jewellers',
  '/heritage': 'BIS HUID Purity & Transparent Billing | Akshat Jewellers',
  '/visit': 'Visit Store | Akshat Jewellers, Amarnath Katra, Pandeypur',
};

function formatDateBadge(dateStr) {
  if (!dateStr) return 'Today';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedList, setCopiedList] = useState(false);
  const { rates, refreshing, refreshRates } = useRates();
  const { trayItems, drawerOpen, setDrawerOpen, removeTrayItem } = useTray();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
    if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
    }
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setDrawerOpen]);

  const savedPieces = trayItems
    .map((entry) => {
      const piece = PIECES.find((p) => p.slug === entry.slug);
      return piece ? { ...piece, selectedNote: entry.note } : null;
    })
    .filter(Boolean);

  const buildShortlistText = () => {
    const lines = [
      `Hello ${SHOWROOM_INFO.name} (${SHOWROOM_INFO.complex}, ${SHOWROOM_INFO.road}),`,
      'I would like to inquire about / view these saved designs:',
      ...savedPieces.map((p, idx) => {
        const noteText = p.selectedNote ? ` (${p.selectedNote})` : '';
        return `${idx + 1}. ${p.code} - ${p.name} [${p.purity}, ${p.weightRange}]${noteText}`;
      }),
    ];
    return lines.join('\n');
  };

  const handleCopyShortlist = async () => {
    if (savedPieces.length === 0) return;
    const text = `${buildShortlistText()}\nTimings: ${SHOWROOM_INFO.hours}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedList(true);
      window.setTimeout(() => setCopiedList(false), 2600);
    } catch {
      setCopiedList(false);
    }
  };

  const whatsappShortlistUrl = `${SHOWROOM_INFO.whatsappHref}?text=${encodeURIComponent(
    buildShortlistText()
  )}`;

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <div className="rate-group tabular">
            <span className="rate-city-tag">
              {rates.city} (UP) · {formatDateBadge(rates.date)}
            </span>
            <span>
              24K: <strong>₹{rates.gold24k.toLocaleString('en-IN')}/g</strong>
            </span>
            <span>
              22K (916): <strong>₹{rates.gold22k.toLocaleString('en-IN')}/g</strong>
            </span>
            <span>
              18K: <strong>₹{rates.gold18k.toLocaleString('en-IN')}/g</strong>
            </span>
            <span>
              Silver: <strong>₹{rates.silver999.toLocaleString('en-IN')}/g</strong>
            </span>
            <button
              type="button"
              className="rate-refresh-btn"
              onClick={refreshRates}
              disabled={refreshing}
              title="Refresh live Varanasi rate"
            >
              {refreshing ? 'Updating…' : 'Refresh'}
            </button>
          </div>
          <div className="top-location">
            <a href={SHOWROOM_INFO.phoneHref}>{SHOWROOM_INFO.phoneDisplay}</a>
            <span>Amarnath Katra, Pandeypur</span>
            <Link to="/visit">Map</Link>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-bar">
          <Link to="/" className="logo-link">
            <span className="logo-mark" aria-hidden="true">A</span>
            <span>
              <span className="logo-title">Akshat Jewellers</span>
              <span className="logo-sub">Amarnath Katra, Pandeypur</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Main Navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/collections" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Collections
            </NavLink>
            <NavLink to="/bridal" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Bridal &amp; Exchange
            </NavLink>
            <NavLink to="/heritage" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Purity &amp; Billing
            </NavLink>
            <NavLink to="/visit" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Visit Store
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="saved-btn tabular"
              onClick={() => setDrawerOpen(true)}
            >
              Shortlist ({savedPieces.length})
            </button>
            <Link to="/visit#appointment" className="header-visit-btn">
              Book Visit
            </Link>
            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer${mobileOpen ? ' is-open' : ''}`}>
          <nav aria-label="Mobile Navigation">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Home
            </NavLink>
            <NavLink to="/collections" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Collections
            </NavLink>
            <NavLink to="/bridal" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Bridal &amp; Exchange
            </NavLink>
            <NavLink to="/heritage" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Purity &amp; Billing
            </NavLink>
            <NavLink to="/visit" className={({ isActive }) => (isActive ? 'is-active' : '')}>
              Visit Store
            </NavLink>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <a
        href={`${SHOWROOM_INFO.whatsappHref}?text=${encodeURIComponent(
          `Hello ${SHOWROOM_INFO.name} (Amarnath Katra, Pandeypur), I have a jewellery inquiry.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp with Akshat Jewellers"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>WhatsApp Store</span>
      </a>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3 className="footer-heading" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>
                Akshat Jewellers
              </h3>
              <p style={{ fontSize: '0.88rem', maxWidth: '34ch', lineHeight: 1.65 }}>
                Trusted showroom in Amarnath Katra, Pandeypur, Varanasi for BIS 916 HUID gold
                jewellery, Kundan Polki bridal sets, certified diamonds, and 999 silver articles.
              </p>
            </div>

            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/collections">All Jewellery</Link></li>
                <li><Link to="/bridal">Bridal &amp; Gold Exchange</Link></li>
                <li><Link to="/heritage">HUID &amp; Sample Bill</Link></li>
                <li><Link to="/visit">Directions &amp; Timings</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Categories</h4>
              <ul className="footer-links">
                <li><Link to="/collections?category=bridal">Bridal Necklace Sets</Link></li>
                <li><Link to="/collections?category=kundan">Kundan &amp; Polki</Link></li>
                <li><Link to="/collections?category=bangles">Gold Bangles &amp; Kadas</Link></li>
                <li><Link to="/collections?category=diamond">18K Certified Diamonds</Link></li>
                <li><Link to="/collections?category=silver">999 Silver Puja Items</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Showroom Address</h4>
              <ul className="footer-links">
                <li>{SHOWROOM_INFO.complex}, {SHOWROOM_INFO.road}</li>
                <li>{SHOWROOM_INFO.locality}, {SHOWROOM_INFO.pin}</li>
                <li>{SHOWROOM_INFO.landmark}</li>
                <li>{SHOWROOM_INFO.hours}</li>
                <li><a href={SHOWROOM_INFO.phoneHref}>{SHOWROOM_INFO.phoneDisplay}</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; 2026 Akshat Jewellers, Pandeypur, Varanasi.</span>
            <span>Daily Varanasi (UP) Reference Rates · 100% BIS 916 HUID</span>
          </div>
        </div>
      </footer>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Jewellery Shortlist"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="drawer-panel">
            <div className="drawer-head">
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
                  Saved Shortlist ({savedPieces.length})
                </h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Show these designs at our Pandeypur counter
                </p>
              </div>
              <button
                type="button"
                className="drawer-close"
                aria-label="Close shortlist"
                onClick={() => setDrawerOpen(false)}
              >
                &times;
              </button>
            </div>

            {savedPieces.length === 0 ? (
              <div style={{ paddingBlock: '2.5rem', color: 'var(--ink-muted)' }}>
                <p>
                  No designs saved yet. Browse our jewellery collection and save items you want to
                  see in person at Amarnath Katra.
                </p>
                <Link
                  to="/collections"
                  className="btn btn-green"
                  style={{ marginTop: '1.25rem' }}
                  onClick={() => setDrawerOpen(false)}
                >
                  Browse Jewellery
                </Link>
              </div>
            ) : (
              <>
                <div className="tray-list">
                  {savedPieces.map((piece) => (
                    <div className="tray-item" key={piece.slug}>
                      <img src={piece.image} alt={piece.name} />
                      <div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          {piece.code} · {piece.purity}
                        </div>
                        <Link
                          to={`/piece/${piece.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          style={{ fontWeight: 600, fontSize: '0.95rem', display: 'block' }}
                        >
                          {piece.name}
                        </Link>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                          {piece.selectedNote || piece.weightRange}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="remove-link"
                        onClick={() => removeTrayItem(piece.slug)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem',
                  }}
                >
                  <a
                    href={whatsappShortlistUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                    style={{ width: '100%' }}
                  >
                    Send Shortlist on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-green"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate('/visit#appointment');
                    }}
                  >
                    Book Store Visit with Shortlist
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                    onClick={handleCopyShortlist}
                  >
                    {copiedList ? 'Copied for WhatsApp / Family' : 'Copy List for WhatsApp / Family'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
