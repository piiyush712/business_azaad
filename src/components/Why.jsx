import { ANIMATION_MS } from '../config.js';
import { Rv, useSpot } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Rail from './Rail.jsx';
import { Counter } from './Strip.jsx';

export default function Why() {
  const { k } = useLang();
  const { mid, boxProps, itemProps } = useSpot(4, ANIMATION_MS);
  const cls = (i) => 'wy' + (mid === i ? ' mid' : '');
  return (
    <section className="why">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('why_tag', 'Why choose AZAAD')}</Rv>
        <Rv as="h2" className="h2">{k('why_h', 'Results you can measure')}</Rv>
        <Rail className="wg spot" {...boxProps}>
          <Rv className={cls(0)} {...itemProps(0)}><div className="big"><Counter n={3} s="×" /></div><h3>{k('w1_h', 'Faster billing')}</h3><p>{k('w1_p', 'Shortcuts and saved items cut invoice time.')}</p></Rv>
          <Rv className={cls(1)} delay={0.1} {...itemProps(1)}><div className="big">100%</div><h3>{k('w2_h', 'GST compliant')}</h3><p>{k('w2_p', 'Returns and e-way bills stay up to date.')}</p></Rv>
          <Rv className={cls(2)} delay={0.2} {...itemProps(2)}><div className="big">₹0</div><h3>{k('w3_h', 'Hidden charges')}</h3><p>{k('w3_p', 'Plans start small and grow with you.')}</p></Rv>
          <Rv className={cls(3)} delay={0.3} {...itemProps(3)}><div className="big">24×7</div><h3>{k('w4_h', 'Support')}</h3><p>{k('w4_p', 'Help in Hindi, Marathi and English.')}</p></Rv>
        </Rail>
      </div>
    </section>
  );
}
