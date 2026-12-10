/* Page-wide DOM effects that do not belong to one component. Each returns a cleanup function. */

/* scroll progress bar */
export function scrollProgress(bar) {
  const frame = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
  };
  frame();
  addEventListener('scroll', frame, { passive: true });
  addEventListener('resize', frame);
  return () => { removeEventListener('scroll', frame); removeEventListener('resize', frame); };
}

/* button ripple */
export function ripple() {
  const on = (e) => {
    const b = e.target.closest && e.target.closest('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'rip';
    s.style.left = e.clientX - r.left + 'px';
    s.style.top = e.clientY - r.top + 'px';
    b.appendChild(s);
    setTimeout(() => s.remove(), 650);
  };
  document.addEventListener('pointerdown', on);
  return () => document.removeEventListener('pointerdown', on);
}

/* soft 3D tilt on pricing plans and result cards (mouse devices only) */
export function tilt() {
  const T = 'transform .45s cubic-bezier(.22,.8,.24,1),box-shadow .3s,border-color .3s';
  let cur = null;
  const reset = (el) => { el.style.transition = T; el.style.transform = ''; };
  const move = (e) => {
    const el = e.target.closest && e.target.closest('.plan,.wy');
    if (el !== cur) {
      if (cur) reset(cur);
      cur = el;
      if (el) el.style.transition = 'transform .15s ease-out,box-shadow .3s,border-color .3s';
    }
    if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = 'perspective(1000px) rotateX(' + ((0.5 - y) * 5).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 6).toFixed(2) + 'deg) translateY(-6px)';
  };
  document.addEventListener('mousemove', move);
  return () => { document.removeEventListener('mousemove', move); if (cur) reset(cur); };
}

/* shrink text that would overflow its box on small phones */
const FIT = ['.h2', '.price', '.big', '.wy .big', '.save b', '.tiles b', '.kv', '.chip', '.mqtrack span', '.btn', '.brow span', '.krow b', '.rp', '.lg span'];
export function fitText() {
  const mq = matchMedia('(max-width:640px)');
  const run = () => {
    document.querySelectorAll(FIT.join(',')).forEach((el) => {
      if (el.closest('footer') || el.offsetParent === null) return;
      el.style.fontSize = '';
      if (!mq.matches) return;
      let size = parseFloat(getComputedStyle(el).fontSize), guard = 0;
      while (el.scrollWidth > el.clientWidth + 1 && size > 11 && guard++ < 30) { size -= 1; el.style.fontSize = size + 'px'; }
    });
  };
  let t = null;
  const refresh = () => { clearTimeout(t); t = setTimeout(run, 120); };
  addEventListener('resize', refresh);
  addEventListener('orientationchange', refresh);
  if (mq.addEventListener) mq.addEventListener('change', refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  refresh();
  return () => {
    clearTimeout(t);
    removeEventListener('resize', refresh);
    removeEventListener('orientationchange', refresh);
    if (mq.removeEventListener) mq.removeEventListener('change', refresh);
  };
}
