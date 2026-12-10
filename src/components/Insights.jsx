import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { useInView, Rv } from '../hooks.jsx';
import Rail from './Rail.jsx';
import Icon from './Icon.jsx';
import { ANIMATION_MS } from '../config.js';

const ICO = {
  sales: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  stock: '<path d="M3 8l9-5 9 5-9 5-9-5zM3 8v8l9 5 9-5V8M12 13v8"/>',
  pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
};

/* Revenue card: three views, picked by tapping the tiles */
const REV = [
  { key: 'Sales', value: '₹4.8L', d: 'M0 110 C40 100 60 70 100 80 S160 40 200 55 S270 90 310 45 S370 20 400 15' },
  { key: 'Orders', value: '312', d: 'M0 100 C50 95 70 85 110 70 S170 60 210 70 S280 40 320 50 S380 35 400 30' },
  { key: 'Expenses', value: '₹1.2L', d: 'M0 92 C40 98 80 86 120 94 S190 72 230 82 S300 88 340 72 S385 78 400 70' },
];

const STOCK = [
  { key: 'Fast movers', w: '82%', note: '214 items sell out within a week. Reorder in 6 days.' },
  { key: 'Regular', w: '56%', note: '508 items are moving at a steady pace.' },
  { key: 'Low stock', w: '24%', note: '14 items are almost out. Reorder now.' },
];

const RINGS = [
  { key: 'Orders fulfilled', v: 72, c: '#1338C8', note: '72% of today’s orders are fulfilled. 28% are being packed.' },
  { key: 'Stock health', v: 58, c: '#6D4BD8', note: '58% of items are at healthy levels. 14 need a reorder.' },
  { key: 'Collections', v: 86, c: '#15803D', note: '86% of billed amount is collected. The rest is due this week.' },
];

/* Live insights rotate every ANIMATION_MS; `box` is the chart that the insight is about */
const INSIGHTS = [
  { box: 0, h: 'Saturday is your best day', p: 'Weekly sales peak on Saturday at about ₹92K, well above the weekday average.' },
  { box: 1, h: 'Retail leads your channels', p: 'Retail brings 45% of this month’s sales. Online is growing at 20%.' },
  { box: 2, h: 'Profit is climbing', p: 'Profit is up 18% over six months, with September as the best month.' },
  { box: 0, h: 'Thursday is picking up', p: 'Thursday sales rose steadily this week. A good day for a scheme.' },
  { box: 1, h: 'Wholesale is steady', p: 'Wholesale holds 35% of sales and keeps repeat buyers coming back.' },
  { box: 2, h: 'Margins look healthy', p: 'Expenses stayed flat while sales grew, so profit kept rising.' },
];

/* Dashboard section. The charts draw in when you scroll to them; cards respond to taps and hover. */
export default function Insights() {
  const { t } = useLang();
  const ref = useRef(null);
  const visible = useInView(ref, { threshold: 0.25 });
  const [on, setOn] = useState(false);
  const [rev, setRev] = useState(0);
  const [stk, setStk] = useState(0);
  const [rg, setRg] = useState(0);
  const [live, setLive] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [hold, setHold] = useState(false);
  const prev = useRef(-1);
  const touch = useRef({ x: 0, y: 0, t: 0 });

  useEffect(() => {
    if (!visible) { setOn(false); return; }
    const id = setTimeout(() => setOn(true), 150);
    return () => clearTimeout(id);
  }, [visible]);

  const showInsight = (n) => {
    setLive((c) => { prev.current = c; return ((n % INSIGHTS.length) + INSIGHTS.length) % INSIGHTS.length; });
    setEpoch((e) => e + 1);
  };

  /* tap a chart: show the next insight that is about it */
  const pickBox = (b) => {
    for (let k = 1; k <= INSIGHTS.length; k++) {
      const i = (live + k) % INSIGHTS.length;
      if (INSIGHTS[i].box === b) { showInsight(i); return; }
    }
  };

  /* a mouse pointer pauses the rotation; on touch, pause while a finger is down and resume a few seconds after */
  const onEnter = (e) => { if (e.pointerType === 'mouse') setHold(true); };
  const onLeave = (e) => { if (e.pointerType === 'mouse') { setHold(false); setEpoch((n) => n + 1); } };
  const onTouchStart = (e) => {
    clearTimeout(touch.current.t);
    setHold(true);
    const p = e.touches[0];
    touch.current.x = p.clientX; touch.current.y = p.clientY;
  };
  const onTouchEnd = () => {
    clearTimeout(touch.current.t);
    touch.current.t = setTimeout(() => { setHold(false); setEpoch((n) => n + 1); }, 4000);
  };
  /* swipe the insight text left / right to change it */
  const onSwipe = (e) => {
    const p = e.changedTouches[0], dx = p.clientX - touch.current.x, dy = p.clientY - touch.current.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) showInsight(live + (dx < 0 ? 1 : -1));
  };
  useEffect(() => () => clearTimeout(touch.current.t), []);

  /* every 5 seconds, while visible and not hovered */
  useEffect(() => {
    if (!visible || hold) return;
    const id = setInterval(() => {
      setLive((c) => { prev.current = c; return (c + 1) % INSIGHTS.length; });
    }, ANIMATION_MS);
    return () => clearInterval(id);
  }, [visible, hold, live, epoch]);

  const R = REV[rev];
  const activeBox = INSIGHTS[live].box;

  return (
    <section ref={ref} className={'ins' + (on ? ' in' : '')} id="insights">
      <div className="wrap center">
        <Rv as="span" className="tag">{t('Dashboards')}</Rv>
        <Rv as="h2" className="h2">{t('Your business, in one view')}</Rv>
        <Rv as="p" className="lead">{t('Sales, stock, customers and profit together on one screen. Sample numbers.')}</Rv>
        <Rv className="dsh">

          {/* 1. Revenue (tap Sales / Orders / Expenses) */}
          <div className="dp dp1">
            <div className="dh">
              <div className="dhd"><span className="dic"><Icon d={ICO.sales} /></span><div><h3>{t('Revenue overview')}</h3><small>{t('Tap a tile to switch the chart')}</small></div></div>
              <span className="bdg">{t('Sample data')}</span>
            </div>
            <svg className="rl" viewBox="0 0 400 140" preserveAspectRatio="none">
              <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E8FE0" stopOpacity=".35" /><stop offset="1" stopColor="#0E8FE0" stopOpacity="0" /></linearGradient></defs>
              <path key={'a' + rev} className="rl-area" d={R.d + ' V140 H0Z'} fill="url(#ga)" />
              <path key={'l' + rev} className={'ln' + (rev ? ' re' : '')} pathLength="1" d={R.d} />
            </svg>
            <div className="dk" role="tablist">
              {REV.map((x, i) => (
                <button key={x.key} type="button" role="tab" aria-selected={i === rev} className={i === rev ? 'sel' : ''} onClick={() => setRev(i)}>
                  {t(x.key)}<b>{x.value}</b>
                </button>
              ))}
            </div>
            <a className="dlink" href="#contact">{t('See it with your own data')}</a>
          </div>

          {/* 2. Inventory (tap a row) */}
          <div className="dp dp2">
            <div className="dhd"><span className="dic"><Icon d={ICO.stock} /></span><div><h3>{t('Inventory status')}</h3><small>{t('Tap a row for details')}</small></div></div>
            <div className="invs">
              {STOCK.map((x, i) => (
                <button key={x.key} type="button" className={'invr' + (i === stk ? ' sel' : '')} aria-pressed={i === stk} onClick={() => setStk(i)} onMouseEnter={() => setStk(i)}>
                  <span>{t(x.key)}</span>
                  <div className="hb" style={{ '--w': x.w }}><i /></div>
                </button>
              ))}
            </div>
            <p className="note" key={'s' + stk}>{t(STOCK[stk].note)}</p>
            <div className="hrow"><span>{t('Customers')}</span><b>1,240</b></div>
            <div className="hrow"><span>{t('Recent: Inv #1042')}</span><b style={{ color: 'var(--grn)' }}>{t('Paid')}</b></div>
          </div>

          {/* 3. Live view (tap a ring) */}
          <div className="dp dp3">
            <div className="lv"><div className="dhd"><span className="dic"><Icon d={ICO.pulse} /></span><div className="live"><span className="pulse" />{t('Live view')}</div></div><span className="bdg">{t('Sample data')}</span></div>
            <div className="ring-w">
              {RINGS.map((x, i) => (
                <button key={x.key} type="button" className={'rbtn' + (i === rg ? ' sel' : '')} aria-pressed={i === rg} onClick={() => setRg(i)} onMouseEnter={() => setRg(i)}>
                  <div className="ring" style={{ '--t': x.v, '--c': x.c }}><b>{x.v}%</b></div>
                  {t(x.key)}
                </button>
              ))}
            </div>
            <p className="note c" key={'r' + rg}>{t(RINGS[rg].note)}</p>
          </div>

          {/* 4. Live insights (changes every 5 seconds) */}
          <div className="dp dp4" onPointerEnter={onEnter} onPointerLeave={onLeave} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={onTouchEnd}>
            <div className="dhd"><span className="dic"><Icon d={ICO.bolt} /></span><div><h3>{t('Live insights')}</h3><small>{t('Charts update as you work')}</small></div></div>

            <div className="lvb" onTouchEnd={onSwipe}>
              <div className="lvs">
                {INSIGHTS.map((x, i) => (
                  <div key={x.h} className={'lvi' + (i === live ? ' on' : i === prev.current ? ' out' : '')} aria-hidden={i !== live}>
                    <b>{t(x.h)}</b><span>{t(x.p)}</span>
                  </div>
                ))}
              </div>
              <div className="lvd">
                {INSIGHTS.map((x, i) => <button key={x.h} type="button" aria-label={t(x.h)} className={i === live ? 'on' : ''} onClick={() => showInsight(i)} />)}
              </div>
              <div className="lvp" aria-hidden="true"><i key={live + '-' + epoch} className={hold ? 'hold' : ''} /></div>
            </div>

            <Rail className="chg" active={activeBox}>
              <div key={'b0' + (activeBox === 0 ? live + '-' + epoch : '')} className={'cbox' + (activeBox === 0 ? ' act' : '')} role="button" tabIndex={0} onClick={() => pickBox(0)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickBox(0); } }}>
                <h3>{t('Weekly sales')}</h3><small>{t('₹ in thousands')}</small>
                <div className="bars">
                  <div><span style={{ '--h': '45%', '--d': '0s' }}></span>{t('Mon')}</div><div><span style={{ '--h': '62%', '--d': '.1s' }}></span>{t('Tue')}</div><div><span style={{ '--h': '50%', '--d': '.2s' }}></span>{t('Wed')}</div><div><span style={{ '--h': '78%', '--d': '.3s' }}></span>{t('Thu')}</div><div><span style={{ '--h': '66%', '--d': '.4s' }}></span>{t('Fri')}</div><div><span style={{ '--h': '92%', '--d': '.5s' }}></span>{t('Sat')}</div><div><span style={{ '--h': '72%', '--d': '.6s' }}></span>{t('Sun')}</div>
                </div>
              </div>
              <div key={'b1' + (activeBox === 1 ? live + '-' + epoch : '')} className={'cbox' + (activeBox === 1 ? ' act' : '')} role="button" tabIndex={0} onClick={() => pickBox(1)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickBox(1); } }} style={{ '--d': '.15s' }}>
                <h3>{t('Sales by channel')}</h3><small>{t('This month')}</small>
                <svg className="donut" viewBox="0 0 100 100" aria-hidden="true">
                  <circle className="t" cx="50" cy="50" r="40" pathLength="100" />
                  <circle className="s s1" cx="50" cy="50" r="40" pathLength="100" stroke="#F5BE12" />
                  <circle className="s s2" cx="50" cy="50" r="40" pathLength="100" stroke="#15803D" style={{ strokeDashoffset: '-45' }} />
                  <circle className="s s3" cx="50" cy="50" r="40" pathLength="100" stroke="#FF9933" style={{ strokeDashoffset: '-80' }} />
                </svg>
                <div className="lgd"><span><i style={{ background: '#FFD23F' }}></i>{t('Retail 45%')}</span><span><i style={{ background: '#15803D' }}></i>{t('Wholesale 35%')}</span><span><i style={{ background: '#FF9933' }}></i>{t('Online 20%')}</span></div>
              </div>
              <div key={'b2' + (activeBox === 2 ? live + '-' + epoch : '')} className={'cbox' + (activeBox === 2 ? ' act' : '')} role="button" tabIndex={0} onClick={() => pickBox(2)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickBox(2); } }} style={{ '--d': '.3s' }}>
                <h3>{t('Profit trend')}</h3><small>{t('Last 6 months')}</small>
                <svg className="line" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
                  <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1338C8" stopOpacity=".35" /><stop offset="1" stopColor="#1338C8" stopOpacity="0" /></linearGradient></defs>
                  <path className="ar" d="M0 150 C40 130 70 150 100 110 S160 70 200 80 S260 30 300 20 L300 200 L0 200Z" />
                  <path className="ln" pathLength="1" d="M0 150 C40 130 70 150 100 110 S160 70 200 80 S260 30 300 20" />
                </svg>
                <div className="kpis"><div>{t('Profit')}<b>+18%</b></div><div>{t('Best month')}<b>{t('Sep')}</b></div></div>
              </div>
            </Rail>
          </div>
        </Rv>
      </div>
    </section>
  );
}
