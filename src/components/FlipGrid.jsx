import { useState } from 'react';
import { Rv, useMediaQuery } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Icon from './Icon.jsx';
import Rail from './Rail.jsx';

/* Portrait flip cards. No buttons: a card turns over by itself when the cursor is on it (CSS :hover), and on touch
   screens a tap turns it over and a second tap turns it back. */
export default function FlipGrid({ className, cards, scenes, delays }) {
  const { t, k } = useLang();
  const canHover = useMediaQuery('(hover:hover)');
  const [flip, setFlip] = useState(-1);

  return (
    <Rail className={className + ' pgrid'}>
      {cards.map((c, i) => {
        const Scene = scenes[i];
        return (
          <Rv
            key={c.key}
            className={'pc' + (flip === i ? ' flip' : '')}
            delay={delays[i]}
            tabIndex={0}
            onFocus={() => { if (canHover) setFlip(i); }}
            onBlur={() => { if (canHover) setFlip(-1); }}
            onClick={() => { if (!canHover) setFlip((f) => (f === i ? -1 : i)); }}
          >
            <div className="pci">
              <div className="pf">
                <div className="sc" aria-hidden="true"><Scene /></div>
                <h3>{k(c.key, c.title)}</h3>
                <p>{k(c.pkey, c.p)}</p>
              </div>
              <div className="pf pb">
                <div className="ib"><Icon d={c.icon} /></div>
                <h3>{k(c.key, c.title)}</h3>
                <ul>{c.bullets.map((b) => <li key={b}>{t(b)}</li>)}</ul>
              </div>
            </div>
          </Rv>
        );
      })}
    </Rail>
  );
}
