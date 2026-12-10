import { useCallback, useEffect, useRef, useState } from 'react';
import { FEATURES } from '../data.js';
import { Rv, useReducedMotion } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Icon from './Icon.jsx';
import FeatureArt from './FeatureArt.jsx';

const N = FEATURES.length;
const TICKER = FEATURES.map((f) => f.title);

/* open-card width and the gap to its neighbours, per screen width. The neighbours peek in from both sides. */
const cardWidth = (vw) => (vw < 640 ? Math.round(vw * 0.78) : vw < 1000 ? 420 : 500);
const gapFor = (vw) => (vw < 640 ? 14 : 36);

/* Each card dwells in the centre for a little scroll, then glides to the next one */
const ease = (f) => { const x = Math.min(1, Math.max(0, (f - 0.22) / 0.56)); return x * x * (3 - 2 * x); };
const toPos = (p) => { const r = p * (N - 1), i = Math.min(N - 2, Math.floor(r)); return i + ease(r - i); };

/* Scroll-driven horizontal carousel.
   The section is tall; inside it a screen-high stage is pinned (position: sticky). Scrolling down moves the
   row of cards sideways: the card in the middle is shown in full, the one before it slides out to the left and
   the next one slides in from the right (both slightly smaller and faded until they reach the middle). */
export default function Features() {
  const { t, k } = useLang();
  const reduce = useReducedMotion();
  const run = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const [cur, setCur] = useState(0);
  const [vw, setVw] = useState(1100);
  const state = useRef({ target: 0, pos: 0, raf: 0, cur: 0, vw: 1100, slide: 540 });

  /* progress (0..1) of the pinned stretch, from the page scroll */
  const measure = useCallback(() => {
    const el = run.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  }, []);

  const paint = useCallback((pos, p) => {
    const s = state.current, tr = track.current;
    if (tr) {
      tr.style.transform = `translate3d(${((s.vw - s.slide) / 2 - pos * s.slide).toFixed(2)}px,0,0)`;
      const cards = tr.children;
      for (let i = 0; i < cards.length; i++) {
        const d = Math.min(1, Math.abs(pos - i)), c = cards[i].firstChild;
        c.style.opacity = (1 - 0.5 * d).toFixed(3);
        c.style.transform = `scale(${(1 - 0.07 * d).toFixed(3)})`;
      }
    }
    if (bar.current) bar.current.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    const c = Math.round(pos);
    if (c !== state.current.cur) { state.current.cur = c; setCur(c); }
  }, []);

  useEffect(() => {
    const s = state.current;
    const step = () => {
      const d = s.target - s.pos;
      s.pos = reduce || Math.abs(d) < 0.0008 ? s.target : s.pos + d * 0.14;   // a little inertia
      paint(s.pos, measure());
      s.raf = s.pos === s.target ? 0 : requestAnimationFrame(step);
    };
    const onScroll = () => { s.target = toPos(measure()); if (!s.raf) s.raf = requestAnimationFrame(step); };
    const onResize = () => {
      const w = document.documentElement.clientWidth;
      s.vw = w; s.slide = cardWidth(w) + gapFor(w);
      setVw(w);
      onScroll();
      paint(s.pos, measure());
    };
    onResize();
    s.pos = s.target;
    paint(s.pos, measure());
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(s.raf); s.raf = 0; };
  }, [measure, paint, reduce]);

  /* arrows and dots scroll the page to the right spot */
  const go = useCallback((i) => {
    const el = run.current;
    if (!el) return;
    const n = Math.min(N - 1, Math.max(0, i));
    const top = el.getBoundingClientRect().top + scrollY;
    const span = el.offsetHeight - innerHeight;
    scrollTo({ top: top + (n / (N - 1)) * span, behavior: reduce ? 'auto' : 'smooth' });
  }, [reduce]);

  const aw = cardWidth(vw), gap = gapFor(vw);

  return (
    <section className="kf" id="features">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('feat_tag', 'Key features')}</Rv>
        <Rv as="h2" className="h2">{t('Everything your business needs')}</Rv>
        <Rv as="p" className="lead">{t('Keep scrolling down. The cards slide across, one at a time.')}</Rv>
        <div className="kf-ticker" aria-hidden="true">
          <div className="kf-track">{[...TICKER, ...TICKER].map((x, i) => <span key={i}>{t(x)}</span>)}</div>
        </div>
      </div>

      <div className="kf-run" ref={run} style={{ '--n': N }}>
        <div className="kf-pin">
          <div className="fk-vp">
            <div
              className="fk-track fk-scroll"
              ref={track}
              style={{ '--aw': aw + 'px', width: N * (aw + gap) }}
              role="group"
              aria-roledescription="carousel"
              aria-label={t('Everything your business needs')}
            >
              {FEATURES.map((f, i) => (
                <div className="fk-slide" key={f.title} style={{ width: aw + gap }}>
                  <div
                    className={'fk-card c' + (i % 5) + (i === cur ? ' on' : '')}
                    style={{ width: aw }}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} / ${N}: ${t(f.title)}`}
                    tabIndex={0}
                    onFocus={() => { if (i !== cur) go(i); }}
                  >
                    <div className="fk-in">
                      <span className="fk-ib"><Icon d={f.icon} /></span>
                      <h3>{t(f.title)}</h3>
                      <div className="fk-more">
                        <p>{t(f.p)}</p>
                        <ul>{f.bullets.map((b) => <li key={b}>{t(b)}</li>)}</ul>
                      </div>
                    </div>
                    <div className="fk-art" aria-hidden="true">
                      {f.img ? <img src={f.img} alt="" loading="lazy" /> : <FeatureArt name={f.title} />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="wrap center">
            <div className="cbar">
              <button className="cbtn" aria-label="Previous feature" onClick={() => go(cur - 1)} disabled={cur === 0}>←</button>
              <div className="cdots">
                {FEATURES.map((f, i) => <i key={f.title} className={i === cur ? 'on' : ''} onClick={() => go(i)} />)}
              </div>
              <button className="cbtn" aria-label="Next feature" onClick={() => go(cur + 1)} disabled={cur === N - 1}>→</button>
            </div>
            <div className="kf-prog" aria-hidden="true"><i ref={bar} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
