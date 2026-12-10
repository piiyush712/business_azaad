import { ANIMATION_MS } from '../config.js';
import { useCycle } from '../hooks.jsx';
import { Rich, useLang } from '../i18n.jsx';

const ITEMS = [
  ['r1', 'Smart billing', 'r1s', 'GST bill in seconds'],
  ['r2', 'Inventory', 'r2s', 'Live stock'],
  ['r3', 'Accounting', 'r3s', 'Books stay in sync'],
  ['r4', 'CRM', 'r4s', 'Payment follow-ups'],
  ['r5', 'Reports', 'r5s', 'Profit at a glance'],
];

export default function Hero() {
  const { k } = useLang();
  /* the receipt prints again every ANIMATION_MS (a new key restarts its CSS animation) */
  const run = useCycle(ANIMATION_MS);

  return (
    <section className="hero" id="home">
      <div className="wrap hg">
        <div>
          <Rich as="h1" id="hero_h1" en='Where business goes <span class="y">unbound.</span>' />
          <p className="sub">{k('hero_sub', 'One app for your bills, stock and accounts. Everything on one clear page.')}</p>
          <div className="cta">
            <a href="#contact" className="btn btn-y">{k('cta_demo', 'Request a free demo')}</a>
            <a href="https://wa.me/919876543210" className="btn btn-g" target="_blank" rel="noopener noreferrer">{k('cta_wa', 'WhatsApp us')}</a>
          </div>
          <div className="segs">
            <span>{k('seg1', 'For retailers')}</span>
            <span>{k('seg2', 'Wholesalers')}</span>
            <span>{k('seg3', 'Distributors')}</span>
            <span>{k('seg4', 'Manufacturers')}</span>
          </div>
        </div>

        <div className="rcpt-wrap" aria-label="AZAAD bill preview">
          <div className="spool" />
          <div className="rcpt" key={'r' + run}>
            <div className="rh"><img className="brand-logo rcpt-logo" src="/assets/logo-dark.png" alt="AZAAD – Business Unbound" width="693" height="177" /></div>
            <div className="dash" />
            <div className="rrow"><span>{k('bill_to', 'Bill to: You')}</span><span>No. 0001</span></div>
            <div className="dash" />
            <div className="items">
              {ITEMS.map(([hk, h, sk, s], i) => (
                <div className="it" key={hk}>
                  <span className="n">{i + 1}</span>
                  <div><strong>{k(hk, h)}</strong><small>{k(sk, s)}</small></div>
                  <span className="ok">✓</span>
                </div>
              ))}
            </div>
            <div className="dash" />
            <div className="total"><span>{k('total', 'TOTAL')}</span><span>{k('total_val', '1 simple app')}</span></div>
            <div className="bc" aria-hidden="true" />
            <div className="thx">{k('thx', 'Dhanyavaad! Visit again.')}</div>
          </div>
          <div className="stamp" key={'s' + run}>{k('stamp', 'Demo free ✓')}</div>
        </div>
      </div>
    </section>
  );
}
