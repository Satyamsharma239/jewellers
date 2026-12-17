import { useState } from 'react';

const INVOICE_MODES = {
  plain: {
    id: 'plain',
    label: '22K Plain Gold',
    article: '22K Hand-Carved Gold Kadas (Pair)',
    huid: 'HUID: K8M4R2',
    purity: '22K916 (91.6%)',
    grossWeight: '28.400 g',
    stoneWeight: '0.000 g',
    netWeight: '28.400 g',
    metalRate: '₹7,230 / g',
    metalAmount: '₹2,05,332',
    stoneAmount: '₹0',
    makingNote: 'Making Charges',
    makingAmount: '₹24,140',
    hallmarkFee: '₹45',
    subTotal: '₹2,29,517',
    gstAmount: '₹6,886',
    grandTotal: '₹2,36,403',
    note: 'Gold rate applies strictly to net gold weight weighed on our counter scale.',
  },
  jadau: {
    id: 'jadau',
    label: 'Kundan & Polki',
    article: 'Kundan Polki Choker with Emerald Drops',
    huid: 'HUID: P3N7W9',
    purity: '22K916 Base',
    grossWeight: '42.650 g',
    stoneWeight: '3.250 g (Polki & Lac)',
    netWeight: '39.400 g',
    metalRate: '₹7,230 / g',
    metalAmount: '₹2,84,862',
    stoneAmount: '₹38,500',
    makingNote: 'Kundan & Meenakari Making',
    makingAmount: '₹46,800',
    hallmarkFee: '₹45',
    subTotal: '₹3,70,207',
    gstAmount: '₹11,106',
    grandTotal: '₹3,81,313',
    note: 'Polki, beads, and lac weights are deducted before calculating 22K gold value.',
  },
  diamond: {
    id: 'diamond',
    label: '18K Diamond',
    article: '18K Solitaire Ring & Mangalsutra',
    huid: 'HUID: D6V2Q8 · IGI #519402',
    purity: '18K750 (75.0%)',
    grossWeight: '7.920 g',
    stoneWeight: '0.110 g (0.55 ct EF-VVS)',
    netWeight: '7.810 g',
    metalRate: '₹5,915 / g',
    metalAmount: '₹46,196',
    stoneAmount: '₹54,000',
    makingNote: 'Diamond Setting & Polish',
    makingAmount: '₹9,800',
    hallmarkFee: '₹45',
    subTotal: '₹1,10,041',
    gstAmount: '₹3,301',
    grandTotal: '₹1,13,342',
    note: 'Diamond weight is deducted from gold weight and billed with an IGI lab report.',
  },
};

export default function InvoiceSpecimen() {
  const [mode, setMode] = useState('jadau');
  const inv = INVOICE_MODES[mode];

  return (
    <div className="invoice-specimen">
      <div className="invoice-header-controls">
        <div>
          <h3 className="invoice-heading">Sample GST Bill Breakup</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Gross weight, stone deduction, net gold &amp; making shown separately
          </p>
        </div>
        <div className="invoice-tabs" role="tablist" aria-label="Sample invoice type">
          {Object.values(INVOICE_MODES).map((item) => (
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
              <td className="num">{inv.grossWeight}</td>
            </tr>
            <tr>
              <td>Less: Stone / Polki / Lac Weight</td>
              <td className="num">- {inv.stoneWeight}</td>
            </tr>
            <tr className="row-highlight">
              <td>Net Gold Weight</td>
              <td className="num">{inv.netWeight}</td>
            </tr>
            <tr>
              <td>Gold Value ({inv.netWeight} &times; {inv.metalRate})</td>
              <td className="num">{inv.metalAmount}</td>
            </tr>
            <tr>
              <td>Stones / Polki / Diamonds</td>
              <td className="num">{inv.stoneAmount}</td>
            </tr>
            <tr>
              <td>{inv.makingNote}</td>
              <td className="num">{inv.makingAmount}</td>
            </tr>
            <tr>
              <td>Hallmarking Charge</td>
              <td className="num">{inv.hallmarkFee}</td>
            </tr>
            <tr>
              <td>Taxable Value</td>
              <td className="num">{inv.subTotal}</td>
            </tr>
            <tr>
              <td>GST (3%)</td>
              <td className="num">{inv.gstAmount}</td>
            </tr>
            <tr className="row-total">
              <td>Total Estimate</td>
              <td className="num">{inv.grandTotal}</td>
            </tr>
          </tbody>
        </table>

        <p className="invoice-footnote">{inv.note}</p>
      </div>
    </div>
  );
}
