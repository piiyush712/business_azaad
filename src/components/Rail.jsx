import { Children, useCallback, useEffect, useRef, useState } from 'react';
import { useMediaQuery, useReducedMotion } from '../hooks.jsx';

/* On phones a grid becomes a horizontal swipe rail with dots. Elsewhere it is just the grid.
   - dots are tappable (jump to that card)
   - `active` (optional card index): the rail slides to that card by itself on phones, e.g. to follow a live highlight */
export default function Rail({ className = '', children, active, ...rest }) {
  const ref = useRef(null);
  const mobile = useMediaQuery('(max-width:640px)');
  const reduce = useReducedMotion();
  const [w, setW] = useState(null);
  const [idx, setIdx] = useState(0);
  const n = Children.count(children);

  useEffect(() => {
    if (!mobile) return;
    const calc = () => {
      const el = ref.current;
      const avail = el && el.parentElement ? el.parentElement.clientWidth : innerWidth;
      setW(Math.max(200, Math.min(320, Math.round(avail * 0.8))));
    };
    calc();
    addEventListener('resize', calc);
    return () => removeEventListener('resize', calc);
  }, [mobile]);

  /* slide the rail (never the page) so card i sits at the left edge */
  const goTo = useCallback((i) => {
    const el = ref.current;
    const card = el && el.children[i];
    if (!card) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const left = card.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - pad;
    el.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  }, [reduce]);

  useEffect(() => {
    if (mobile && active != null) goTo(active);
  }, [active, mobile, goTo]);

  const onScroll = () => {
    const el = ref.current;
    if (!el || !el.children.length) return;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) { setIdx(el.children.length - 1); return; }
    const step = el.children[0].offsetWidth + 14;
    setIdx(step ? Math.min(el.children.length - 1, Math.round(el.scrollLeft / step)) : 0);
  };

  return (
    <>
      <div
        {...rest}
        ref={ref}
        className={className + (mobile ? ' rail' : '')}
        style={mobile && w ? { '--rail-w': w + 'px' } : undefined}
        onScroll={mobile ? onScroll : undefined}
      >
        {children}
      </div>
      {mobile && n > 1 && (
        <div className="rdots">
          {Array.from({ length: n }, (_, i) => (
            <button key={i} type="button" aria-label={'Card ' + (i + 1) + ' of ' + n} aria-current={i === idx ? 'true' : undefined} className={i === idx ? 'on' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
    </>
  );
}
