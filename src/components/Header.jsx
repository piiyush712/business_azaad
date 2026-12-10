import { useEffect, useState } from 'react';
import { useLang } from '../i18n.jsx';

const LINKS = [
  ['home', 'nav_home', 'Home'], ['about', 'nav_about', 'About'], ['features', 'nav_features', 'Features'],
  ['solutions', 'nav_solutions', 'Solutions'], ['pricing', 'nav_pricing', 'Pricing'], ['faq', 'nav_faq', 'FAQ'], ['contact', 'nav_contact', 'Contact'],
];

export default function Header({ onLogin }) {
  const { lang, setLang, k } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const on = () => setScrolled(scrollY > 10);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  /* scrollspy */
  useEffect(() => {
    const so = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) so.observe(el); });
    return () => so.disconnect();
  }, []);

  return (
    <header id="hd" className={scrolled ? 'sc' : ''}>
      <div className="wrap nav">
        <a href="#home" className="logo" aria-label="AZAAD – Business Unbound home">
          <img className="brand-logo" src="/assets/logo-white.png" alt="AZAAD – Business Unbound" width="693" height="177" />
        </a>
        <nav className={'menu' + (open ? ' open' : '')} id="menu" aria-label="Main">
          {LINKS.map(([id, key, en]) => (
            <a key={id} href={'#' + id} className={active === id ? 'act' : ''} onClick={() => setOpen(false)}>{k(key, en)}</a>
          ))}
        </nav>
        <div className="hr">
          <div className="lang" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>English</button>
            <button type="button" aria-pressed={lang === 'hi'} onClick={() => setLang('hi')}>हिंदी</button>
          </div>
          <button className="login-h" type="button" onClick={() => { setOpen(false); onLogin(); }}>{k('login', 'Login')}</button>
          <button className="burger" aria-label="Open menu" aria-expanded={open} type="button" onClick={() => setOpen((o) => !o)}>☰</button>
        </div>
      </div>
    </header>
  );
}
