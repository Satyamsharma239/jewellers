import { useState } from 'react';

const MARKS = [
  {
    id: 'bis',
    code: '△ BIS',
    title: '1. BIS Logo',
    summary:
      'Triangle emblem showing the ornament was tested at an official Bureau of Indian Standards Hallmarking Centre.',
  },
  {
    id: 'purity',
    code: '22K916',
    title: '2. Purity Grade',
    summary:
      'Confirms gold purity: 22K916 means 91.6% pure gold for wedding and everyday ornaments; 18K750 means 75% gold for diamond settings.',
  },
  {
    id: 'huid',
    code: 'A9K4M2',
    title: '3. 6-Digit HUID',
    summary:
      'Every individual piece has a unique 6-character code. Enter it in the BIS Care app at our counter to confirm registration and purity.',
  },
];

export default function HallmarkGuide() {
  const [selected, setSelected] = useState('huid');
  const activeMark = MARKS.find((m) => m.id === selected) || MARKS[2];

  return (
    <div className="hallmark-box">
      <div className="hallmark-diagram" role="tablist" aria-label="Three mandatory BIS marks">
        {MARKS.map((mark) => (
          <button
            key={mark.id}
            type="button"
            role="tab"
            aria-selected={selected === mark.id}
            className={`hallmark-stamp-btn${selected === mark.id ? ' is-active' : ''}`}
            onClick={() => setSelected(mark.id)}
          >
            <span className="stamp-glyph">{mark.code}</span>
            <span className="stamp-caption">{mark.title.split('. ')[1]}</span>
          </button>
        ))}
      </div>

      <div className="hallmark-detail" role="tabpanel">
        <h4>{activeMark.title}</h4>
        <p>{activeMark.summary}</p>
        <div className="hallmark-app-steps">
          <strong>Verify at Store:</strong> Open the <strong>BIS Care App</strong> &rarr; Tap{' '}
          <strong>Verify HUID</strong> &rarr; Check Jeweller Name &amp; Purity before payment.
        </div>
      </div>
    </div>
  );
}
