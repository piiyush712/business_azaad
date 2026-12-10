import { useEffect, useRef, useState } from 'react';
import { ANIMATION_MS } from '../config.js';
import { useCycle, useInView, Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Rail from './Rail.jsx';

const fmt = (v, d, s) => v.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }) + s;

/* Counts up when visible, and again every ANIMATION_MS */
export function Counter({ n, s = '', d = 0 }) {
  const ref = useRef(null);
  const vis = useInView(ref, { threshold: 0.5 });
  const tick = useCycle(ANIMATION_MS);
  const [txt, setTxt] = useState(fmt(0, d, s));

  useEffect(() => {
    if (!vis) return;
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1600, 1);
      setTxt(fmt(n * (1 - Math.pow(1 - p, 3)), d, s));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [vis, tick, n, d, s]);

  return <b ref={ref} className="count">{txt}</b>;
}

export default function Strip() {
  const { k } = useLang();
  return (
    <section className="strip">
      <div className="wrap">
        <Rv className="sboxwrap">
          <Rail className="sbox">
            <div><Counter n={12000} s="+" /><span>{k('st1', 'Businesses')}</span></div>
            <div><Counter n={48} s="M+" /><span>{k('st2', 'Invoices a year')}</span></div>
            <div><Counter n={99.9} s="%" d={1} /><span>{k('st3', 'Uptime')}</span></div>
            <div><Counter n={60} s="%" /><span>{k('st4', 'Less paperwork')}</span></div>
          </Rail>
        </Rv>
      </div>
    </section>
  );
}
