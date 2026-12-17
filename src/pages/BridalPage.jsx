import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useRates } from '../context/RatesContext';

export default function BridalPage() {
  const { rates } = useRates();
  const [weight, setWeight] = useState(30);
  const [purity, setPurity] = useState(0.916);
  const [rate24k, setRate24k] = useState(rates.gold24k);

  useEffect(() => {
    setRate24k(rates.gold24k);
  }, [rates.gold24k]);

  const estimatedInr =
    weight > 0 && rate24k > 0 ? Math.round(weight * purity * rate24k) : 0;

  return (
    <>
      <section className="inner-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Bridal &amp; Exchange</span>
          </nav>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)' }}>
            Bridal Jewellery &amp; Old Gold Exchange
          </h1>
          <p className="section-sub" style={{ color: 'var(--ink-light-muted)' }}>
            Custom-weight wedding necklace sets, bangles, and transparent old gold exchange tested
            on our karatmeter at Amarnath Katra.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container split-box">
          <div className="photo-card">
            <img
              src="/images/bridal-trousseau.jpg"
              alt="Bridal 22K gold necklace set, maang tikka, and bangles arranged on display"
            />
          </div>

          <div>
            <h2 className="section-title">Custom Wedding Orders</h2>
            <p className="section-sub" style={{ marginTop: '0.75rem' }}>
              Bring your bridal saree or lehenga swatch when you visit our Pandeypur showroom. We
              adjust necklace length, bead colours, and total gram weight so your jewellery fits
              your outfit and family budget comfortably.
            </p>
            <dl className="spec-list">
              <div className="spec-row">
                <dt>Custom Order Time</dt>
                <dd>10 to 18 working days including BIS Hallmarking</dd>
              </div>
              <div className="spec-row">
                <dt>Weight Options</dt>
                <dd>Any bridal design can be made from 35g up to 140g</dd>
              </div>
              <div className="spec-row">
                <dt>Gifting Coins</dt>
                <dd>24K gold and 999 silver coins for Tilak and Bidai gifting</dd>
              </div>
            </dl>
            <Link to="/visit#appointment" className="btn btn-green">
              Book a Bridal Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-sand">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">How Custom Orders Work</h2>
              <p className="section-sub">Four clear steps from design selection to final delivery.</p>
            </div>
          </div>

          <div className="trust-four">
            <div className="trust-card">
              <h3>1. Select Design &amp; Weight</h3>
              <p>Pick a design in-store or share a reference photo. We confirm target net weight and making charges upfront.</p>
            </div>
            <div className="trust-card">
              <h3>2. Karigar Making</h3>
              <p>Skilled goldsmiths craft the ornament by hand and check clasps, dori fittings, and earring balance.</p>
            </div>
            <div className="trust-card">
              <h3>3. BIS HUID Hallmarking</h3>
              <p>The piece goes to a BIS-authorized centre for 916 fineness stamping and a 6-digit HUID code.</p>
            </div>
            <div className="trust-card">
              <h3>4. Try-On &amp; GST Bill</h3>
              <p>Verify the HUID code on the BIS Care app at our counter and collect your itemized GST invoice.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white" id="exchange">
        <div className="container trust-split">
          <div>
            <h2 className="section-title">Old Gold Exchange Calculator</h2>
            <p className="section-sub" style={{ marginTop: '0.65rem' }}>
              Planning to exchange old family gold for new bridal or daily-wear jewellery? Check an
              approximate value below before visiting our karatmeter counter.
            </p>
            <dl className="spec-list">
              <div className="spec-row">
                <dt>Purity Testing</dt>
                <dd>Tested openly on our XRF karatmeter in front of you</dd>
              </div>
              <div className="spec-row">
                <dt>916 Hallmarked</dt>
                <dd>0% deduction on verified BIS 916 gold ornaments</dd>
              </div>
              <div className="spec-row">
                <dt>Stones &amp; Beads</dt>
                <dd>Separated or weighed fairly before final calculation</dd>
              </div>
            </dl>
          </div>

          <div className="card-box">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', marginBottom: '1rem' }}>
              Estimate Old Gold Value
            </h3>

            <div className="form-grid">
              <div>
                <label className="field-label" htmlFor="calc-weight">
                  Net Gold Weight (grams)
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  min="0"
                  step="0.5"
                  className="field-control tabular"
                  value={weight}
                  onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="calc-karat">
                  Gold Purity
                </label>
                <select
                  id="calc-karat"
                  className="field-control"
                  value={purity}
                  onChange={(e) => setPurity(parseFloat(e.target.value))}
                >
                  <option value={0.916}>22K Hallmarked (91.6%)</option>
                  <option value={0.995}>24K Coin / Bar (99.5%)</option>
                  <option value={0.833}>20K Old Gold (83.3%)</option>
                  <option value={0.75}>18K Gold (75.0%)</option>
                </select>
              </div>

              <div className="form-full">
                <label className="field-label" htmlFor="calc-rate">
                  Today&apos;s 24K Reference Rate (₹ / gram)
                </label>
                <input
                  id="calc-rate"
                  type="number"
                  min="0"
                  step="10"
                  className="field-control tabular"
                  value={rate24k}
                  onChange={(e) => setRate24k(parseFloat(e.target.value) || 0)}
                />
              </div>
            </div>

            <div className="estimate-bar">
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Estimated Exchange Value</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-light-muted)' }}>
                  Final value confirmed after live karatmeter test in-store
                </div>
              </div>
              <div className="estimate-value tabular">
                ₹{estimatedInr.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
