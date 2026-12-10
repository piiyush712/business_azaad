import { useEffect, useRef, useState } from 'react';

export function useMediaQuery(q) {
  const [m, setM] = useState(() => (typeof matchMedia !== 'undefined' ? matchMedia(q).matches : false));
  useEffect(() => {
    const mq = matchMedia(q);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [q]);
  return m;
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/* A counter that goes up every `ms`. Use it as a React key or effect dependency to replay something. */
export function useCycle(ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return n;
}

/* true while the element is on screen (or, with once:true, from the first time it is) */
export function useInView(ref, { threshold = 0.15, once = false, rootMargin } = {}) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      const hit = es[es.length - 1].isIntersecting;
      if (hit) { setV(true); if (once) io.disconnect(); } else if (!once) setV(false);
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, once, rootMargin]);
  return v;
}

/* Scroll reveal wrapper: fades and slides in the first time it is seen */
export function Rv({ as: Tag = 'div', className = '', delay, style, children, ...rest }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const st = delay != null ? { '--d': delay + 's', ...style } : style;
  return (
    <Tag ref={ref} className={'rv' + (seen ? ' in' : '') + (className ? ' ' + className : '')} style={st} {...rest}>
      {children}
    </Tag>
  );
}

/* "Spotlight" card group: highlights the next child every `ms`; hovering a child pins it. */
export function useSpot(n, ms) {
  const [mid, setMid] = useState(0);
  const paused = useRef(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => { if (!paused.current) setMid((i) => (i + 1) % n); }, ms);
    return () => clearInterval(id);
  }, [n, ms, reduce]);
  return {
    mid,
    boxProps: { onMouseLeave: () => { paused.current = false; } },
    itemProps: (i) => ({ onMouseEnter: () => { paused.current = true; setMid(i); } }),
  };
}
