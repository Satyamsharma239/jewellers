import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES, PIECES, formatApproxPriceRange } from '../data/jewellery';
import { useRates } from '../context/RatesContext';
import { useTray } from '../context/TrayContext';

const PURITY_FILTERS = [
  { id: 'all', label: 'All Purities' },
  { id: '22k', label: '22K 916 Gold' },
  { id: '18k', label: '18K Diamond' },
  { id: '999', label: '999 Silver' },
];

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('category') || 'all';
  const [purityFilter, setPurityFilter] = useState('all');
  const [query, setQuery] = useState('');
  const { rates } = useRates();
  const { hasInTray, toggleTrayItem } = useTray();

  const filteredPieces = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PIECES.filter((p) => {
      const catMatch = activeCat === 'all' || p.category === activeCat;
      const purityMatch =
        purityFilter === 'all' ||
        (purityFilter === '22k' && p.purity.includes('22K')) ||
        (purityFilter === '18k' && p.purity.includes('18K')) ||
        (purityFilter === '999' && p.purity.includes('999'));
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortNote.toLowerCase().includes(q);
      return catMatch && purityMatch && queryMatch;
    });
  }, [activeCat, purityFilter, query]);

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  return (
    <>
      <section className="inner-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Collections</span>
          </nav>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.75rem)' }}>
            Gold, Kundan, Diamond &amp; Silver Jewellery
          </h1>
          <p className="section-sub" style={{ color: 'var(--ink-light-muted)' }}>
            Browse designs available at our Amarnath Katra showroom or available to order in your
            preferred weight range.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-toolbar">
            <div className="filter-pills" role="group" aria-label="Filter by jewellery category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill${activeCat === cat.id ? ' is-active' : ''}`}
                  aria-pressed={activeCat === cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="filter-controls">
              <label htmlFor="jewel-search" className="sr-only">
                Search jewellery
              </label>
              <input
                id="jewel-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search polki, jhumka, AJ-101..."
                className="field-control"
                style={{ width: '215px', padding: '0.48rem 0.75rem', fontSize: '0.86rem' }}
              />
              <label htmlFor="jewel-purity" className="sr-only">
                Filter by purity
              </label>
              <select
                id="jewel-purity"
                value={purityFilter}
                onChange={(e) => setPurityFilter(e.target.value)}
                className="field-control"
                style={{ width: '150px', padding: '0.48rem 0.65rem', fontSize: '0.86rem' }}
              >
                {PURITY_FILTERS.map((pf) => (
                  <option key={pf.id} value={pf.id}>
                    {pf.label}
                  </option>
                ))}
              </select>
              <span className="tabular" style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                {filteredPieces.length === 1 ? '1 item' : `${filteredPieces.length} items`}
              </span>
            </div>
          </div>

          {filteredPieces.length === 0 ? (
            <div className="card-box" style={{ textAlign: 'center', paddingBlock: '3rem' }}>
              <p style={{ color: 'var(--ink-muted)' }}>
                No jewellery items match your current filter. Reset filters to see all designs.
              </p>
              <button
                type="button"
                className="btn btn-green"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  setQuery('');
                  setPurityFilter('all');
                  handleCategoryChange('all');
                }}
              >
                Show All Jewellery
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredPieces.map((piece) => {
                const saved = hasInTray(piece.slug);
                return (
                  <article className="jewel-card" key={piece.slug}>
                    <Link to={`/piece/${piece.slug}`} className="jewel-card-media">
                      <img src={piece.image} alt={piece.name} />
                      <span className="purity-tag">{piece.purity}</span>
                    </Link>

                    <div className="jewel-card-body">
                      <div className="jewel-card-code">
                        {piece.categoryLabel} · {piece.code}
                      </div>
                      <h2 className="jewel-card-title">
                        <Link to={`/piece/${piece.slug}`}>{piece.name}</Link>
                      </h2>
                      <p className="jewel-card-note">{piece.shortNote}</p>

                      <div className="jewel-card-meta tabular">
                        <span>{piece.weightRange}</span>
                        <strong>{formatApproxPriceRange(piece, rates)}</strong>
                      </div>

                      <div className="jewel-card-actions">
                        <Link
                          to={`/piece/${piece.slug}`}
                          className="btn btn-outline"
                          style={{ padding: '0.58rem 0.9rem', fontSize: '0.84rem' }}
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          className={`btn ${saved ? 'btn-green' : 'btn-outline'}`}
                          style={{ padding: '0.58rem 0.95rem', fontSize: '0.84rem' }}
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
          )}
        </div>
      </section>
    </>
  );
}
