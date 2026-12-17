import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  PIECES,
  SHOWROOM_INFO,
  formatApproxPriceRange,
  getPieceRate,
} from '../data/jewellery';
import { useRates } from '../context/RatesContext';
import { useTray } from '../context/TrayContext';

const FINISH_OPTIONS_MAP = {
  bridal: ['Yellow Gold Finish', 'Antique Matte Polish'],
  kundan: ['Green Meenakari Back', 'Red & Ivory Meenakari'],
  bangles: ['Size 2.4 (Screw Lock)', 'Size 2.6 (Screw Lock)', 'Custom Size (7 Days)'],
  earrings: ['Wide Comfort Screw Back', 'Standard Screw Post'],
  diamond: ['18K Yellow Gold', '18K Rose Gold'],
  silver: ['Green Velvet Box', 'Festive Gift Packing'],
};

export default function PieceDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const piece = PIECES.find((p) => p.slug === slug) || PIECES[0];
  const { rates } = useRates();
  const { hasInTray, upsertTrayItem, setDrawerOpen } = useTray();

  const galleryImages = [piece.image];
  if (piece.secondaryImage && piece.secondaryImage !== piece.image) {
    galleryImages.push(piece.secondaryImage);
  }

  const finishOptions = FINISH_OPTIONS_MAP[piece.category] || ['Standard Showroom Finish'];

  const [selectedImg, setSelectedImg] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [isZoomed, setIsZoomed] = useState(false);

  const [selectedBuildIdx, setSelectedBuildIdx] = useState(1);
  const [selectedFinish, setSelectedFinish] = useState(finishOptions[0]);
  const liveDefaultRate = getPieceRate(piece, rates);
  const [metalRate, setMetalRate] = useState(liveDefaultRate);

  useEffect(() => {
    document.title = `${piece.name} | Akshat Jewellers, Pandeypur`;
    setSelectedImg(0);
    setSelectedBuildIdx(1);
    setSelectedFinish((FINISH_OPTIONS_MAP[piece.category] || ['Standard Showroom Finish'])[0]);
  }, [piece]);

  useEffect(() => {
    setMetalRate(getPieceRate(piece, rates));
  }, [piece, rates]);

  const currentImg = galleryImages[selectedImg] || galleryImages[0];
  const saved = hasInTray(piece.slug);
  const relatedPieces = PIECES.filter((p) => p.slug !== piece.slug).slice(0, 3);

  const activeBuild =
    piece.estimator.builds[selectedBuildIdx] || piece.estimator.builds[0];
  const metalCost = Math.round(activeBuild.grams * (metalRate || 0));
  const makingCost = Math.round(activeBuild.grams * piece.estimator.makingPerGram);
  const subtotal = metalCost + makingCost + piece.estimator.stoneFlat;
  const gst = Math.round(subtotal * 0.03);
  const indicativeTotal = subtotal + gst;

  const customNote = `${activeBuild.label} · ${selectedFinish}`;
  const whatsappPieceUrl = `${SHOWROOM_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello ${SHOWROOM_INFO.name} (Amarnath Katra, Pandeypur), please share availability and live rate details for:\nItem: ${piece.code} - ${piece.name}\nPreference: ${customNote}\nIndicative Website Estimate: ~ ₹${indicativeTotal.toLocaleString('en-IN')}`
  )}`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return (
    <>
      <section className="section" style={{ paddingTop: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
        <div className="container">
          <nav
            aria-label="Breadcrumb"
            style={{
              fontSize: '0.82rem',
              color: 'var(--ink-muted)',
              marginBottom: '1.5rem',
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={`/collections?category=${piece.category}`}>{piece.categoryLabel}</Link>
            <span>/</span>
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{piece.name}</span>
          </nav>

          <div className="detail-grid">
            <div>
              <div
                className="detail-photo-frame"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={currentImg}
                  alt={piece.name}
                  style={{
                    transformOrigin: zoomOrigin,
                    transform: isZoomed ? 'scale(1.6)' : 'scale(1)',
                  }}
                />
              </div>

              {galleryImages.length > 1 && (
                <div className="thumb-row">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      className={`thumb-btn${idx === selectedImg ? ' is-active' : ''}`}
                      onClick={() => setSelectedImg(idx)}
                      aria-label={`View photo ${idx + 1}`}
                    >
                      <img src={imgUrl} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '0.55rem' }}>
                Hover over the photo to zoom in on gold carving and setting details.
              </p>
            </div>

            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--green-brand)', fontWeight: 600 }}>
                {piece.categoryLabel} · {piece.code}
              </div>
              <h1 className="section-title" style={{ marginTop: '0.35rem' }}>
                {piece.name}
              </h1>
              <p style={{ marginTop: '0.75rem', color: 'var(--ink-muted)' }}>{piece.shortNote}</p>

              <dl className="spec-list tabular">
                <div className="spec-row">
                  <dt>Availability</dt>
                  <dd>{piece.availability}</dd>
                </div>
                <div className="spec-row">
                  <dt>Finish</dt>
                  <dd>{piece.finish}</dd>
                </div>
                {piece.details.map((row) => (
                  <div className="spec-row" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}>
                <strong style={{ color: 'var(--ink)' }}>Craftsmanship Note: </strong>
                {piece.craftsmanship}
              </p>

              <div className="budget-card tabular">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                    Estimate Price by Weight
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <label htmlFor="piece-rate-input" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      {piece.estimator.rateLabel}:
                    </label>
                    <input
                      id="piece-rate-input"
                      type="number"
                      min="1"
                      value={metalRate}
                      onChange={(e) => setMetalRate(parseFloat(e.target.value) || 0)}
                      className="field-control"
                      style={{ width: '96px', padding: '0.35rem 0.5rem', fontSize: '0.86rem' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.75rem' }}>
                  {piece.estimator.builds.map((b, idx) => (
                    <button
                      key={b.label}
                      type="button"
                      className={`invoice-tab${selectedBuildIdx === idx ? ' is-active' : ''}`}
                      onClick={() => setSelectedBuildIdx(idx)}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>

                <div style={{ marginTop: '0.85rem' }}>
                  <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '0.4rem' }}>
                    Select Size / Finish Option
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {finishOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`invoice-tab${selectedFinish === opt ? ' is-active' : ''}`}
                        onClick={() => setSelectedFinish(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: '1rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    Metal ₹{metalCost.toLocaleString('en-IN')} + Making ₹{makingCost.toLocaleString('en-IN')}
                    {piece.estimator.stoneFlat > 0
                      ? ` + Stones ₹${piece.estimator.stoneFlat.toLocaleString('en-IN')}`
                      : ''}{' '}
                    + 3% GST
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', fontWeight: 700, color: 'var(--green-brand)' }}>
                    ~ ₹{indicativeTotal.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
                <a
                  href={whatsappPieceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Ask on WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn-green"
                  onClick={() => {
                    upsertTrayItem(piece.slug, customNote);
                    setDrawerOpen(true);
                  }}
                >
                  {saved ? 'Update Shortlist' : 'Save to Shortlist'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    upsertTrayItem(piece.slug, customNote);
                    navigate('/visit#appointment');
                  }}
                >
                  Book Store Visit
                </button>
                <button
                  type="button"
                  className="btn btn-outline print-hide"
                  onClick={() => window.print()}
                >
                  Print Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Similar Designs</h2>
            <Link to="/collections" className="text-link">
              View All Jewellery
            </Link>
          </div>

          <div className="product-grid">
            {relatedPieces.map((item) => (
              <article className="jewel-card" key={item.slug}>
                <Link to={`/piece/${item.slug}`} className="jewel-card-media">
                  <img src={item.image} alt={item.name} />
                  <span className="purity-tag">{item.purity}</span>
                </Link>
                <div className="jewel-card-body">
                  <div className="jewel-card-code">{item.categoryLabel} · {item.code}</div>
                  <h3 className="jewel-card-title">
                    <Link to={`/piece/${item.slug}`}>{item.name}</Link>
                  </h3>
                  <div className="jewel-card-meta tabular" style={{ marginBottom: 0 }}>
                    <span>{item.weightRange}</span>
                    <strong>{formatApproxPriceRange(item, rates)}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
