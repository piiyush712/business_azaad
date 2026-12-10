import { useEffect, useState } from 'react';
import { ANIMATION_MS } from '../config.js';
import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';

const ICO = {
  store: '<path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M9 20v-6h6v6"/>',
  box: '<path d="M3 8l9-5 9 5-9 5-9-5zM3 8v8l9 5 9-5V8M12 13v8"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8zM9 8a3 3 0 016 0"/>',
  truck: '<path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  factory: '<path d="M3 21V10l6 4v-4l6 4V6h3v15H3z"/>',
  rocket: '<path d="M12 3c4 2 6 6 5 11l-5 4-5-4c-1-5 1-9 5-11zM9 18l-2 3M15 18l2 3"/><circle cx="12" cy="10" r="2"/>',
};

const WHO = [
  { k: 'store', t: 'Retailers', d: 'Fast counter billing with barcode, returns and loyalty points.', save: '2 hrs', lab: 'saved every day at the counter', steps: ['Scan item', 'Print bill', 'Send on WhatsApp'] },
  { k: 'box', t: 'Wholesalers', d: 'Party-wise rates, credit limits and quick statements for every buyer.', save: '5 hrs', lab: 'saved every week on ledgers', steps: ['Set party rate', 'Check credit', 'Share statement'] },
  { k: 'bag', t: 'FMCG dealers', d: 'Scheme handling, batch tracking and expiry alerts so nothing gets wasted.', save: '40%', lab: 'less expiry loss', steps: ['Add batch', 'Apply scheme', 'Track expiry'] },
  { k: 'truck', t: 'Distributors', d: 'Route-wise dispatch, challans and party-wise outstanding, so every delivery gets paid.', save: '3 hrs', lab: 'saved every week on dispatch', steps: ['Load the truck', 'Deliver to party', 'Collect payment'] },
  { k: 'factory', t: 'Manufacturers', d: 'Know the exact cost of every batch, from raw material to finished goods.', save: '18%', lab: 'less wastage in production', steps: ['Raw material', 'Production', 'Costing'] },
  { k: 'rocket', t: 'Small businesses', d: 'One simple tool for sales, stock and accounts, without the complexity.', save: '1 app', lab: 'replaces five tools', steps: ['Sell', 'Track stock', 'See profit'] },
];

function Scene({ type }) {
  return (
    <div className="scene" aria-hidden="true">
      <svg viewBox="0 0 400 110">
        {type !== 'truck' && <ellipse cx="200" cy="55" rx="175" ry="42" fill="none" stroke="rgba(255,255,255,.3)" strokeDasharray="4 6" className="zd" />}
        {type === 'store' && (<>
          <rect x="160" y="42" width="80" height="54" rx="6" fill="rgba(255,255,255,.25)" />
          <path d="M150 42h100l-10-24H160z" fill="#FFD23F" />
          <rect x="190" y="62" width="20" height="34" fill="#fff" />
          <g className="zb"><rect x="262" y="46" width="36" height="24" rx="4" fill="#fff" /><text x="280" y="63" fontSize="13" fontWeight="800" textAnchor="middle" fill="#1338C8">₹</text></g>
        </>)}
        {type === 'box' && (<>
          <rect x="150" y="62" width="48" height="36" rx="5" fill="rgba(255,255,255,.7)" />
          <rect x="204" y="62" width="48" height="36" rx="5" fill="rgba(255,255,255,.5)" />
          <g className="zb"><rect x="177" y="24" width="48" height="36" rx="5" fill="#FFD23F" /></g>
        </>)}
        {type === 'bag' && [0, 1, 2, 3].map((i) => {
          const x = 128 + i * 42, h = 40 + (i % 2) * 16;
          return (
            <g key={i} className="zb" style={{ animationDelay: `-${i * 0.5}s` }}>
              <rect x={x} y={92 - h} width="28" height={h} rx="8" fill="rgba(255,255,255,.75)" />
              <rect x={x + 8} y={84 - h} width="12" height="8" rx="2" fill="#FFD23F" />
            </g>
          );
        })}
        {type === 'truck' && (<>
          <path d="M16 98H384" stroke="rgba(255,255,255,.35)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" className="zd" />
          <rect x="16" y="58" width="40" height="40" rx="5" fill="rgba(255,255,255,.28)" />
          <path d="M12 58l24-16 24 16z" fill="rgba(255,255,255,.55)" />
          <rect x="29" y="74" width="14" height="24" fill="#fff" />
          <g className="trk-a"><path d="M188 98V70" stroke="#fff" strokeWidth="2.5" /><path d="M188 70h18l-5 6 5 6h-18z" fill="#FF9933" /></g>
          <rect x="352" y="62" width="34" height="36" rx="5" fill="rgba(255,255,255,.3)" />
          <path d="M347 62h44l-6-18h-32z" fill="#FFD23F" />
          <rect x="363" y="76" width="12" height="22" fill="#fff" />
          <g className="trk-ok"><circle cx="369" cy="30" r="11" fill="#15803D" /><path d="M363 30l4 4 8-9" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
          <g className="trk">
            <rect x="-28" y="-34" width="32" height="26" rx="4" fill="#fff" />
            <path d="M6 -26h12l8 10v8H6z" fill="#FFD23F" />
            <path d="M10 -22h7l5 7h-12z" fill="#0B1E3A" opacity=".55" />
            <circle className="trk-w" cx="-16" cy="-6" r="6" fill="#0B1E3A" /><circle className="trk-w" cx="-16" cy="-6" r="2" fill="#fff" />
            <circle className="trk-w" cx="16" cy="-6" r="6" fill="#0B1E3A" /><circle className="trk-w" cx="16" cy="-6" r="2" fill="#fff" />
          </g>
        </>)}
        {type === 'factory' && (<>
          <path d="M140 96V52l30 18V52l30 18V34h50v62z" fill="rgba(255,255,255,.75)" />
          <circle className="zsm" cx="262" cy="28" r="7" fill="#fff" />
          <circle className="zsm" style={{ animationDelay: '-1.2s' }} cx="270" cy="30" r="5" fill="#fff" />
          <g className="zg"><circle cx="312" cy="70" r="15" fill="none" stroke="#FFD23F" strokeWidth="7" strokeDasharray="7 5" /></g>
        </>)}
        {type === 'rocket' && (
          <g className="zb"><path d="M200 12c15 11 19 32 12 50h-24c-7-18-3-39 12-50z" fill="#fff" /><circle cx="200" cy="36" r="6" fill="#1338C8" /><path d="M195 64l5 28 5-28z" fill="#FFD23F" /></g>
        )}
      </svg>
    </div>
  );
}

/* Pick a business: the three steps light up one after another, every ANIMATION_MS. */
export default function WhoCanUse() {
  const { t, k } = useLang();
  const [cur, setCur] = useState(0);
  const [step, setStep] = useState(0);
  const w = WHO[cur];

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), ANIMATION_MS);
    return () => clearInterval(id);
  }, [cur]);

  const pick = (i) => { setCur(i); setStep(0); };

  return (
    <section>
      <div className="wrap center">
        <Rv as="span" className="tag">{k('who_tag', 'Who can use AZAAD')}</Rv>
        <Rv as="h2" className="h2">{k('who_h', 'Made for businesses like yours')}</Rv>
        <Rv as="p" className="lead">{t('Pick your business to see how a normal day runs on AZAAD.')}</Rv>
        <div className="who2">
          <Rv className="chips" id="chips" role="tablist">
            {WHO.map((x, i) => (
              <button key={x.k} className="chip" role="tab" aria-selected={i === cur} style={{ '--i': i }} onClick={() => pick(i)}>
                <span className="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ICO[x.k] }} /></span>
                <span className="cl">{t(x.t)}</span>
                <span className="cg" aria-hidden="true">›</span>
              </button>
            ))}
          </Rv>
          <Rv className="panel" id="panel" delay={0.1}>
            <span className="pulse" />
            <div id="pbody">
              <div className="fadeIn" key={cur}>
                <Scene type={w.k} />
                <h3>{t(w.t)}</h3>
                <p className="desc">{t(w.d)}</p>
                <div className="flow3">
                  {w.steps.map((s, n) => (
                    <div key={s + (n === step ? step : '')} className={n === step ? 'on' : ''}><b>{t('Step')} {n + 1}</b>{t(s)}</div>
                  ))}
                </div>
                <div className="save"><b>{t(w.save)}</b><span>{t(w.lab)}</span></div>
              </div>
            </div>
          </Rv>
        </div>
      </div>
    </section>
  );
}
