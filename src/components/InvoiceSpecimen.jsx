import { useState } from 'react';
import { useRates } from '../context/RatesContext';

const INVOICE_TEMPLATES = {
  plain: {
    id: 'plain',
    label: '22K Plain Gold',
    article: '22K Hand-Carved Gold Kadas (Pair)',
    huid: 'HUID: K8M4R2',
    purity: '22K916 (91.6%)',
    grossWeight: 28.4,
    stoneWeight: 0,
    stoneLabel: '0.000 g',
    rateKey: 'gold22k',
    stoneAmount: 0,
    makingNote: 'Making Charges',
    makingAmount: 24140,
    note: 'Gold rate applies strictly to net gold weight weighed on our counter scale.',
  },
  jadau: {
    id: 'jadau',
    label: 'Kundan & Polki',
    article: 'Kundan Polki Choker with Emerald Drops',
    huid: 'HUID: P3N7W9',
    purity: '22K916 Base',
    grossWeight: 42.65,
    stoneWeight: 3.25,
    stoneLabel: '3.250 g (Polki & Lac)',
    rateKey: 'gold22k',
    stoneAmount: 38500,
    makingNote: 'Kundan & Meenakari Making',
    makingAmount: 46800,
    note: 'Polki, beads, and lac weights are deducted before calculating 22K gold value.',
  },
  diamond: {
    id: 'diamond',
    label: '18K Diamond',
    article: '18K Solitaire Ring & Mangalsutra',
    huid: 'HUID: D6V2Q8 · IGI #519402',
    purity: '18K750 (75.0%)',
    grossWeight: 7.92,
    stoneWeight: 0.11,
    stoneLabel: '0.110 g (0.55 ct EF-VVS)',
    rateKey: 'gold18k',
    stoneAmount: 54000,
    makingNote: 'Diamond Setting & Polish',
    makingAmount: 9800,
    note: 'Diamond weight is deducted from gold weight and billed with an IGI lab report.',
  },
};

export default function InvoiceSpecimen() {
  const [mode, setMode] = useState('jadau');
  const { rates } = useRates();
  const inv = INVOICE_TEMPLATES[mode];

  const netWeight = inv.grossWeight - inv.stoneWeight;
  const metalRate = Number(rates?.[inv.rateKey]) || 0;
  const metalAmount = Math.round(netWeight * metalRate);
  const hallmarkFee = 45;
  const subTotal = metalAmount + inv.stoneAmount + inv.makingAmount + hallmarkFee;
  const gstAmount = Math.round(subTotal * 0.03);
  const grandTotal = subTotal + gstAmount;

  return (
    <div className="invoice-specimen">
      <div className="invoice-header-controls">
        <div>
          <h3 className="invoice-heading">Sample GST Bill Breakup</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Calculated at today&apos;s {rates.city} rate (Gross, deduction, net gold &amp; making separate)
          </p>
        </div>
        <div className="invoice-tabs" role="tablist" aria-label="Sample invoice type">
          {Object.values(INVOICE_TEMPLATES).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={`invoice-tab${mode === item.id ? ' is-active' : ''}`}
              onClick={() => setMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="invoice-paper tabular">
        <div className="invoice-paper-top">
          <div>
            <strong>AKSHAT JEWELLERS (SAMPLE BILL)</strong>
            <span>Amarnath Katra, Pandeypur, Varanasi 221002</span>
          </div>
          <div className="invoice-stamp">{inv.huid}</div>
        </div>

        <div className="invoice-meta-strip">
          <span>
            <em>Item:</em> {inv.article}
          </span>
          <span>
            <em>Purity:</em> {inv.purity}
          </span>
        </div>

        <table className="invoice-table">
          <tbody>
            <tr>
              <td>Gross Weight</td>
              <td className="num">{inv.grossWeight.toFixed(3)} g</td>
            </tr>
            <tr>
              <td>Less: Stone / Polki / Lac Weight</td>
              <td className="num">- {inv.stoneLabel}</td>
            </tr>
            <tr className="row-highlight">
              <td>Net Gold Weight</td>
              <td className="num">{netWeight.toFixed(3)} g</td>
            </tr>
            <tr>
              <td>
                Gold Value ({netWeight.toFixed(3)} g &times; ₹{metalRate.toLocaleString('en-IN')}/g)
              </td>
              <td className="num">₹{metalAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td>Stones / Polki / Diamonds</td>
              <td className="num">₹{inv.stoneAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td>{inv.makingNote}</td>
              <td className="num">₹{inv.makingAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td>Hallmarking Charge</td>
              <td className="num">₹{hallmarkFee}</td>
            </tr>
            <tr>
              <td>Taxable Value</td>
              <td className="num">₹{subTotal.toLocaleString('en-IN')}</td>
            </tr>
            <tr>
              <td>GST (3%)</td>
              <td className="num">₹{gstAmount.toLocaleString('en-IN')}</td>
            </tr>
            <tr className="row-total">
              <td>Total Estimate</td>
              <td className="num">₹{grandTotal.toLocaleString('en-IN')}</td>
            </tr>
          </tbody>
        </table>

        <p className="invoice-footnote">{inv.note}</p>
      </div>
    </div>
  );
}
