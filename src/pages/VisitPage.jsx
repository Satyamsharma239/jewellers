import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PIECES, SHOWROOM_INFO } from '../data/jewellery';
import { useTray } from '../context/TrayContext';

export default function VisitPage() {
  const { trayItems, removeTrayItem } = useTray();
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    purpose: 'Bridal Jewellery Viewing',
    date: '',
    slot: 'Afternoon (2:00 PM - 5:00 PM)',
    notes: '',
  });

  const savedPieces = trayItems
    .map((entry) => {
      const piece = PIECES.find((p) => p.slug === entry.slug);
      return piece ? { ...piece, selectedNote: entry.note } : null;
    })
    .filter(Boolean);

  const handleCopyAddress = async () => {
    const fullAddr = `${SHOWROOM_INFO.name}, ${SHOWROOM_INFO.complex}, ${SHOWROOM_INFO.road}, ${SHOWROOM_INFO.locality}, ${SHOWROOM_INFO.state} ${SHOWROOM_INFO.pin} (${SHOWROOM_INFO.landmark})`;
    try {
      await navigator.clipboard.writeText(fullAddr);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 2500);
    } catch {
      setCopiedAddr(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const guestName = formState.name.trim() || 'Guest';
    const visitDate = formState.date || 'your selected day';
    const messageLines = [
      `Hello ${SHOWROOM_INFO.name} (Amarnath Katra, Pandeypur),`,
      `Name: ${guestName}`,
      `Mobile: ${formState.phone.trim()}`,
      `Looking for: ${formState.purpose}`,
      `Preferred Date & Time: ${visitDate} (${formState.slot})`,
    ];
    if (formState.notes.trim()) {
      messageLines.push(`Notes: ${formState.notes.trim()}`);
    }
    if (savedPieces.length > 0) {
      messageLines.push('Saved Designs:');
      savedPieces.forEach((p, idx) => {
        const notePart = p.selectedNote ? ` (${p.selectedNote})` : '';
        messageLines.push(`${idx + 1}. ${p.code} - ${p.name}${notePart}`);
      });
    }

    setSubmittedInfo({
      guest: guestName,
      purpose: formState.purpose,
      slot: formState.slot,
      date: visitDate,
      savedCount: savedPieces.length,
      whatsappUrl: `${SHOWROOM_INFO.whatsappHref}?text=${encodeURIComponent(
        messageLines.join('\n')
      )}`,
    });
    setFormState({
      name: '',
      phone: '',
      purpose: 'Bridal Jewellery Viewing',
      date: '',
      slot: 'Afternoon (2:00 PM - 5:00 PM)',
      notes: '',
    });
  };

  return (
    <>
      <section className="inner-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Visit Store</span>
          </nav>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)' }}>
            Visit Akshat Jewellers in Pandeypur
          </h1>
          <p className="section-sub" style={{ color: 'var(--ink-light-muted)' }}>
            {SHOWROOM_INFO.complex}, {SHOWROOM_INFO.road}, {SHOWROOM_INFO.locality} {SHOWROOM_INFO.pin} ({SHOWROOM_INFO.landmark})
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="split-box" style={{ alignItems: 'start' }}>
            <div>
              <h2 className="section-title">Store Address &amp; Timings</h2>

              <dl className="spec-list">
                <div className="spec-row">
                  <dt>Address</dt>
                  <dd>
                    <strong>{SHOWROOM_INFO.name}</strong>
                    <br />
                    {SHOWROOM_INFO.complex}, {SHOWROOM_INFO.road}
                    <br />
                    {SHOWROOM_INFO.locality}, {SHOWROOM_INFO.state} - {SHOWROOM_INFO.pin}
                  </dd>
                </div>
                <div className="spec-row">
                  <dt>Landmark</dt>
                  <dd>{SHOWROOM_INFO.landmark}</dd>
                </div>
                <div className="spec-row">
                  <dt>Open Hours</dt>
                  <dd>
                    {SHOWROOM_INFO.hours}
                    <br />
                    <span style={{ color: 'var(--ink-muted)', fontSize: '0.86rem' }}>
                      {SHOWROOM_INFO.mondayNote}
                    </span>
                  </dd>
                </div>
                <div className="spec-row">
                  <dt>Phone &amp; Email</dt>
                  <dd>
                    <a href={SHOWROOM_INFO.phoneHref}>{SHOWROOM_INFO.phoneDisplay}</a> ·{' '}
                    <a href={`mailto:${SHOWROOM_INFO.email}`}>{SHOWROOM_INFO.email}</a>
                  </dd>
                </div>
              </dl>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={SHOWROOM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-green"
                >
                  Open in Google Maps
                </a>
                <a href={SHOWROOM_INFO.phoneHref} className="btn btn-outline">
                  Call {SHOWROOM_INFO.phoneDisplay}
                </a>
                <a
                  href={SHOWROOM_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Showroom
                </a>
                <button type="button" className="btn btn-outline" onClick={handleCopyAddress}>
                  {copiedAddr ? 'Address Copied' : 'Copy Address'}
                </button>
              </div>
            </div>

            <div>
              <div className="photo-card">
                <img
                  src="/images/salon-hero.jpg"
                  alt="Inside Akshat Jewellers green-walled showroom at Amarnath Katra, Pandeypur"
                />
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '0.75rem' }}>
                Inside our Amarnath Katra showroom on Azamgarh Road, Pandeypur. Family seating
                and two-wheeler/car parking available nearby.
              </p>
            </div>
          </div>

          <div className="approach-grid">
            <div className="approach-card">
              <strong>From Pandeypur Chauraha</strong>
              <p>2 minutes along Azamgarh Road toward Pahadia, opposite Canara Bank ATM.</p>
            </div>
            <div className="approach-card">
              <strong>From Pahadia &amp; Sarnath</strong>
              <p>Head south on Azamgarh Road toward Pandeypur Chauraha; Amarnath Katra is on the main road.</p>
            </div>
            <div className="approach-card">
              <strong>From Cantt &amp; Hukulganj</strong>
              <p>15 to 20 minutes north via Police Line and Pandeypur flyover.</p>
            </div>
            <div className="approach-card">
              <strong>What to Bring</strong>
              <p>Saree swatch for bridal colour matching, or old gold items for free karatmeter check.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-sand" id="appointment">
        <div className="container trust-split">
          <div>
            <h2 className="section-title">Book a Store Visit</h2>
            <p className="section-sub" style={{ marginTop: '0.65rem' }}>
              Let us know when you plan to visit Amarnath Katra so we can keep relevant designs
              ready on the counter for your family.
            </p>

            {savedPieces.length > 0 ? (
              <div className="card-box" style={{ marginTop: '1.35rem', padding: '1.15rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--green-brand)' }}>
                  Saved Designs Attached ({savedPieces.length})
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {savedPieces.map((p) => (
                    <li
                      key={p.slug}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                        fontSize: '0.86rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <div>
                        <strong>{p.code}</strong> · {p.name}
                        {p.selectedNote && (
                          <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                            {p.selectedNote}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        className="remove-link"
                        onClick={() => removeTrayItem(p.slug)}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div style={{ marginTop: '1.25rem' }}>
                <Link to="/collections" className="text-link">
                  Save jewellery designs to attach to your visit
                </Link>
              </div>
            )}
          </div>

          <div className="card-box">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div>
                  <label className="field-label" htmlFor="visit-name">
                    Your Name
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    required
                    className="field-control"
                    placeholder="e.g., Shashi Kant Pandey"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="visit-phone">
                    Mobile Number
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    required
                    className="field-control"
                    placeholder="+91 98XXX XXXXX"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="visit-purpose">
                    Looking For
                  </label>
                  <select
                    id="visit-purpose"
                    className="field-control"
                    value={formState.purpose}
                    onChange={(e) => setFormState({ ...formState, purpose: e.target.value })}
                  >
                    <option value="Bridal Jewellery Viewing">Bridal Jewellery Viewing</option>
                    <option value="Gold Bangles & Necklaces">Gold Bangles &amp; Necklaces</option>
                    <option value="Old Gold Testing & Exchange">Old Gold Testing &amp; Exchange</option>
                    <option value="18K Certified Diamonds">18K Certified Diamonds</option>
                    <option value="999 Silver Puja Items">999 Silver Puja Items</option>
                  </select>
                </div>

                <div>
                  <label className="field-label" htmlFor="visit-date">
                    Preferred Date
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    className="field-control"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                  />
                </div>

                <div className="form-full">
                  <label className="field-label" htmlFor="visit-slot">
                    Preferred Time
                  </label>
                  <select
                    id="visit-slot"
                    className="field-control"
                    value={formState.slot}
                    onChange={(e) => setFormState({ ...formState, slot: e.target.value })}
                  >
                    <option value="Morning (11:00 AM - 1:30 PM)">Morning (11:00 AM - 1:30 PM)</option>
                    <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                    <option value="Evening (5:30 PM - 8:30 PM)">Evening (5:30 PM - 8:30 PM)</option>
                  </select>
                </div>

                <div className="form-full">
                  <label className="field-label" htmlFor="visit-notes">
                    Notes (Optional)
                  </label>
                  <textarea
                    id="visit-notes"
                    className="field-control"
                    placeholder="Mention bangle size (e.g. 2.4), target necklace weight, or old gold exchange."
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <button type="submit" className="btn btn-green">
                  Submit Visit Request
                </button>
              </div>

              {submittedInfo && (
                <div className="success-note" role="status" aria-live="polite">
                  <strong>Visit Request Ready</strong>
                  <div style={{ marginTop: '0.25rem' }}>
                    Thank you, {submittedInfo.guest}. We look forward to welcoming you for{' '}
                    {submittedInfo.purpose} on {submittedInfo.date} ({submittedInfo.slot})
                    {submittedInfo.savedCount > 0
                      ? ` with your ${submittedInfo.savedCount} saved ${
                          submittedInfo.savedCount === 1 ? 'design' : 'designs'
                        }`
                      : ''}
                    . Address: Akshat Jewellers, Amarnath Katra, Pandeypur.
                  </div>
                  <div style={{ marginTop: '0.75rem' }}>
                    <a
                      href={submittedInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-green"
                      style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
                    >
                      Send Request on WhatsApp ({SHOWROOM_INFO.phoneDisplay})
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
