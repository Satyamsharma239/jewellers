import { Link } from 'react-router-dom';
import {
  CATEGORY_TILES,
  PIECES,
  SHOWROOM_INFO,
  formatApproxPriceRange,
} from '../data/jewellery';
import { useRates } from '../context/RatesContext';
import { useTray } from '../context/TrayContext';
import HallmarkGuide from '../components/HallmarkGuide';
import InvoiceSpecimen from '../components/InvoiceSpecimen';

const LOCAL_REVIEWS = [
  {
    text: 'Bought my sister’s bridal choker and kadas here. Checking the 6-digit HUID code on the BIS Care app right at the counter gave our whole family peace of mind.',
    author: 'Ankit Tiwari',
    place: 'Pandeypur, Varanasi',
  },
  {
    text: 'Exchanged old family gold bangles for a new necklace set. They tested the purity openly in front of us and gave full rate without hidden melting deductions.',
    author: 'Rajeshwar Singh',
    place: 'Pahadia, Varanasi',
  },
  {
    text: 'Calm green showroom right in Amarnath Katra. Staff showed multiple weight options calmly and adjusted my bangle size within two days.',
    author: 'Meenakshi Agarwal',
    place: 'Shivpur, Varanasi',
  },
];

function formatChange(pct) {
  if (!pct) return 'Unchanged today';
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct}% today`;
}

export default function HomePage() {
  const { rates, refreshing, refreshRates } = useRates();
  const { hasInTray, toggleTrayItem } = useTray();
  const featuredPieces = [PIECES[7], PIECES[6], PIECES[8], PIECES[2]];

  const rateCards = [
    {
      label: '24K Pure Gold (999)',
      perGram: `₹${rates.gold24k.toLocaleString('en-IN')} / g`,
      perUnit: `₹${(rates.gold24k * 10).toLocaleString('en-IN')} / 10g`,
      change: rates.changePct?.gold24k || 0,
    },
    {
      label: '22K Jewellery Gold (916)',
      perGram: `₹${rates.gold22k.toLocaleString('en-IN')} / g`,
      perUnit: `₹${(rates.gold22k * 10).toLocaleString('en-IN')} / 10g`,
      change: rates.changePct?.gold22k || 0,
    },
    {
      label: '18K Diamond Gold (750)',
      perGram: `₹${rates.gold18k.toLocaleString('en-IN')} / g`,
      perUnit: `₹${(rates.gold18k * 10).toLocaleString('en-IN')} / 10g`,
      change: rates.changePct?.gold18k || 0,
    },
    {
      label: '999 Pure Silver',
      perGram: `₹${rates.silver999.toLocaleString('en-IN')} / g`,
      perUnit: `₹${(rates.silver999 * 1000).toLocaleString('en-IN')} / kg`,
      change: rates.changePct?.silver999 || 0,
    },
  ];

  return (
    <>
      {/* 1. Green-Interior Showroom Hero */}
      <section className="hero-banner">
        <div className="container hero-wrap">
          <div>
            <span className="hero-badge">Amarnath Katra, Pandeypur · {SHOWROOM_INFO.phoneDisplay}</span>
            <h1 className="hero-title">
              BIS 916 Hallmarked Gold, Bridal Kundan &amp; Diamonds
            </h1>
            <p className="hero-desc">
              Visit Akshat Jewellers on Azamgarh Road opposite Canara Bank ATM. Check 6-digit HUID
              codes live on the BIS Care app, test old gold on our karatmeter, and get clear
              weight-by-weight billing.
            </p>
            <div className="hero-cta-row">
              <Link to="/collections" className="btn btn-gold">
                Browse Jewellery
              </Link>
              <a
                href={SHOWROOM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                WhatsApp Showroom
              </a>
              <Link to="/visit" className="btn btn-outline-light">
                Directions
              </Link>
            </div>

            <div className="hero-highlights">
              <div>
                <strong>100% BIS HUID</strong>
                <span>Verified 916 &amp; 750 gold</span>
              </div>
              <div>
                <strong>0% Deduction</strong>
                <span>On hallmarked gold exchange</span>
              </div>
              <div>
                <strong>Open Tue - Sun</strong>
                <span>11:00 AM to 8:30 PM</span>
              </div>
            </div>
          </div>

          <div className="hero-photo">
            <img
              src="/images/salon-hero.jpg"
              alt="Inside Akshat Jewellers green-walled showroom at Amarnath Katra, Pandeypur"
            />
          </div>
        </div>
      </section>

      {/* 2. Daily Varanasi (UP) Live Rate Board */}
      <section className="section section-sand" style={{ paddingBlock: '2.25rem' }}>
        <div className="container">
          <div className="rate-board-head">
            <div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.9rem)' }}>
                Today&apos;s Gold &amp; Silver Rate — {rates.city}, {rates.state}
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)', marginTop: '0.25rem' }}>
                Reference date: {rates.date} · {rates.source} (confirm live counter rate before billing)
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: '0.52rem 1rem', fontSize: '0.84rem' }}
              onClick={refreshRates}
              disabled={refreshing}
            >
              {refreshing ? 'Refreshing Rates…' : 'Refresh Live Rate'}
            </button>
          </div>

          <div className="live-rates-board tabular">
            {rateCards.map((item) => (
              <div className="live-rate-card" key={item.label}>
                <div className="live-rate-label">{item.label}</div>
                <div className="live-rate-main">{item.perGram}</div>
                <div className="live-rate-sub">
                  <span>{item.perUnit}</span>
                  <span
                    className={`rate-delta ${
                      item.change > 0 ? 'is-up' : item.change < 0 ? 'is-down' : ''
                    }`}
                  >
                    {formatChange(item.change)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-sub">
                Explore ready-to-wear ornaments and custom bridal sets across gold, polki, diamond,
                and silver.
              </p>
            </div>
            <Link to="/collections" className="text-link">
              View All Categories
            </Link>
          </div>

          <div className="category-strip">
            {CATEGORY_TILES.map((cat) => (
              <Link
                to={`/collections?category=${cat.id}`}
                className="cat-tile"
                key={cat.id}
              >
                <div className="cat-tile-img">
                  <img src={cat.image} alt={cat.title} />
                </div>
                <div className="cat-tile-body">
                  <div className="cat-tile-title">{cat.title}</div>
                  <div className="cat-tile-sub">{cat.sub}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Designs */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Popular Designs in Our Showroom</h2>
              <p className="section-sub">
                Shortlist designs online or send them straight to our WhatsApp counter before
                visiting Amarnath Katra. Any bridal set can be ordered in lighter or heavier weights.
              </p>
            </div>
            <Link to="/collections" className="text-link">
              See All 9 Designs
            </Link>
          </div>

          <div className="product-grid product-grid--four">
            {featuredPieces.map((piece) => {
              const saved = hasInTray(piece.slug);
              return (
                <article className="jewel-card" key={piece.slug}>
                  <Link to={`/piece/${piece.slug}`} className="jewel-card-media">
                    <img src={piece.image} alt={piece.name} />
                    <span className="purity-tag">{piece.purity}</span>
                  </Link>
                  <div className="jewel-card-body">
                    <div className="jewel-card-code">{piece.code}</div>
                    <h3 className="jewel-card-title">
                      <Link to={`/piece/${piece.slug}`}>{piece.name}</Link>
                    </h3>
                    <p className="jewel-card-note">{piece.shortNote}</p>
                    <div className="jewel-card-meta tabular">
                      <span>{piece.weightRange}</span>
                      <strong>{formatApproxPriceRange(piece, rates)}</strong>
                    </div>
                    <div className="jewel-card-actions">
                      <Link
                        to={`/piece/${piece.slug}`}
                        className="btn btn-outline"
                        style={{ padding: '0.55rem 0.85rem', fontSize: '0.82rem' }}
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        className={`btn ${saved ? 'btn-green' : 'btn-outline'}`}
                        style={{ padding: '0.55rem 0.85rem', fontSize: '0.82rem' }}
                        onClick={() => toggleTrayItem(piece.slug, piece.weightRange)}
                      >
                        {saved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Trust Bar */}
      <section className="section section-sand">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Why Families in Pandeypur Trust Us</h2>
              <p className="section-sub">
                Clear weight measurement, live purity testing, and straightforward GST billing on
                every purchase.
              </p>
            </div>
          </div>

          <div className="trust-four">
            <div className="trust-card">
              <div className="trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
                </svg>
              </div>
              <h3>BIS 916 HUID Hallmarked</h3>
              <p>Every gold piece carries a 6-digit HUID number you can verify on the BIS Care app before billing.</p>
            </div>

            <div className="trust-card">
              <div className="trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h3>Live Karatmeter Testing</h3>
              <p>Old gold is tested non-destructively in front of you with zero deduction on verified 916 gold.</p>
            </div>

            <div className="trust-card">
              <div className="trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <line x1="8" y1="8" x2="16" y2="8" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                  <line x1="8" y1="16" x2="13" y2="16" />
                </svg>
              </div>
              <h3>Itemized GST Invoice</h3>
              <p>Gross weight, stone deduction, net gold weight, making charge, and 3% GST printed clearly.</p>
            </div>

            <div className="trust-card">
              <div className="trust-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 7h-9" />
                  <path d="M14 17H5" />
                  <circle cx="17" cy="17" r="3" />
                  <circle cx="7" cy="7" r="3" />
                </svg>
              </div>
              <h3>Free Lifetime Polish</h3>
              <p>Bring your Akshat Jewellers ornaments anytime for ultrasonic cleaning, clasp checks, and repair.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BIS HUID + Sample Bill */}
      <section className="section section-white">
        <div className="container trust-split">
          <div>
            <h2 className="section-title">How to Check Purity &amp; Your Bill</h2>
            <p className="section-sub">
              Click each of the three BIS marks below to see what to look for, and review a sample
              tax invoice before visiting our store.
            </p>
            <HallmarkGuide />
          </div>

          <InvoiceSpecimen />
        </div>
      </section>

      {/* 6. Local Customer Reviews */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Trusted Across Pandeypur, Pahadia &amp; Shivpur</h2>
              <p className="section-sub">
                What local families appreciate about shopping at Akshat Jewellers, Amarnath Katra.
              </p>
            </div>
          </div>

          <div className="reviews-grid">
            {LOCAL_REVIEWS.map((rev) => (
              <article className="review-card" key={rev.author}>
                <div>
                  <div className="review-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p className="review-text">&ldquo;{rev.text}&rdquo;</p>
                </div>
                <div className="review-author">
                  <strong>{rev.author}</strong>
                  <span>{rev.place}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bridal & Custom Orders CTA */}
      <section className="section section-green">
        <div className="container split-box">
          <div className="photo-card">
            <img
              src="/images/bridal-trousseau.jpg"
              alt="Bridal jewellery display at Akshat Jewellers Amarnath Katra showroom"
            />
          </div>

          <div>
            <h2 className="section-title">Planning Wedding Jewellery in Varanasi?</h2>
            <p className="section-sub" style={{ marginTop: '0.75rem' }}>
              Bring your bridal saree or lehenga colour reference to our Amarnath Katra showroom.
              We help families match necklaces, nath, tikka, and bangles within your target weight
              and budget, or upgrade old family gold cleanly.
            </p>
            <div className="hero-cta-row">
              <Link to="/bridal" className="btn btn-gold">
                Bridal &amp; Gold Exchange
              </Link>
              <a
                href={SHOWROOM_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                WhatsApp {SHOWROOM_INFO.phoneDisplay}
              </a>
              <Link to="/visit#appointment" className="btn btn-outline-light">
                Book Family Visit
              </Link>
            </div>
            <p style={{ marginTop: '1.25rem', fontSize: '0.84rem', color: 'var(--ink-light-muted)' }}>
              Address: {SHOWROOM_INFO.complex}, {SHOWROOM_INFO.road}, {SHOWROOM_INFO.locality} ({SHOWROOM_INFO.landmark})
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
