import { Link } from 'react-router-dom';
import HallmarkGuide from '../components/HallmarkGuide';
import InvoiceSpecimen from '../components/InvoiceSpecimen';

export default function HeritagePage() {
  return (
    <>
      <section className="inner-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Purity &amp; Billing</span>
          </nav>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)' }}>
            BIS HUID Purity &amp; Transparent Billing
          </h1>
          <p className="section-sub" style={{ color: 'var(--ink-light-muted)' }}>
            Serving families across Pandeypur, Pahadia, Hukulganj, and Sarnath with clear weights,
            verifiable HUID stamps, and honest making charges.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container split-box">
          <div>
            <h2 className="section-title">Personal Service in Amarnath Katra</h2>
            <p className="section-sub" style={{ marginTop: '0.75rem' }}>
              Buying gold or wedding jewellery is a long-term family decision. At Akshat Jewellers,
              we explain net gold weight, stone deductions, and making charges clearly on paper so
              you feel completely confident about what you are paying for.
            </p>
            <div style={{ marginTop: '1.35rem' }}>
              <Link to="/visit" className="btn btn-green">
                Visit Our Store
              </Link>
            </div>
          </div>

          <div className="photo-card">
            <img
              src="/images/karigar-craft.jpg"
              alt="Goldsmith shaping and checking 22K gold necklace links"
            />
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="container trust-split">
          <div>
            <h2 className="section-title">Verify Your Gold Using BIS Care</h2>
            <p className="section-sub" style={{ marginTop: '0.65rem' }}>
              Ask for our counter magnifying loupe to inspect the three laser-etched BIS marks on
              any gold ornament before payment.
            </p>
            <HallmarkGuide />
          </div>

          <InvoiceSpecimen />
        </div>
      </section>

      <section className="section section-white">
        <div className="container split-box">
          <div className="photo-card">
            <img
              src="/images/silver-puja.jpg"
              alt="999 pure silver puja thali, kalash, and diya"
            />
          </div>

          <div>
            <h2 className="section-title">999 Pure Silver &amp; Certified Diamonds</h2>
            <p className="section-sub" style={{ marginTop: '0.75rem' }}>
              Along with 22K gold, we keep 999 pure silver puja thalis, kalash sets, payal, and
              coins for weddings and festivals, as well as IGI-certified natural diamond rings and
              mangalsutras in 18K gold.
            </p>
            <div style={{ marginTop: '1.35rem' }}>
              <Link to="/collections?category=silver" className="btn btn-outline">
                View Silver &amp; Diamond Designs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
