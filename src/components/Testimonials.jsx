import { ANIMATION_MS } from '../config.js';
import { Rv, useSpot } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Rail from './Rail.jsx';

const ITEMS = [
  { q: 'Billing now takes seconds. My queue is gone and so is the paperwork.', init: 'RS', name: 'Rahul Sharma', role: 'Kirana retailer, Pune' },
  { q: 'I see every party’s outstanding on one screen. Collections improved fast.', init: 'PM', name: 'Priya Mehta', role: 'Wholesaler, Mumbai' },
  { q: 'Costing is exact now. We know our margin on every batch.', init: 'VD', name: 'Vikram Desai', role: 'Manufacturer, Ahmedabad' },
];

export default function Testimonials() {
  const { t, k } = useLang();
  const { mid, boxProps, itemProps } = useSpot(ITEMS.length, ANIMATION_MS);
  return (
    <section>
      <div className="wrap center">
        <Rv as="span" className="tag">{k('tst_tag', 'Happy customers')}</Rv>
        <Rv as="h2" className="h2">{k('tst_h', 'Words from business owners')}</Rv>
        <Rail className="tg spot" {...boxProps}>
          {ITEMS.map((x, i) => (
            <Rv key={x.name} className={'tc' + (mid === i ? ' mid' : '')} delay={i * 0.1} {...itemProps(i)}>
              <div className="stars">★★★★★</div>
              <p className="q">{t(x.q)}</p>
              <div className="by"><span className="av">{t(x.init)}</span><div><b>{t(x.name)}</b><small>{t(x.role)}</small></div></div>
            </Rv>
          ))}
        </Rail>
      </div>
    </section>
  );
}
