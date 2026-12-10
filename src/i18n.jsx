import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { HI, TX } from './i18n-data.js';

const Ctx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('azaad-lang') === 'hi' ? 'hi' : 'en'; } catch { return 'en'; }
  });
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem('azaad-lang', l); } catch { /* ignore */ }
  }, []);
  const value = useMemo(() => ({
    lang,
    setLang,
    t: (en) => (lang === 'hi' && TX[en]) || en,           // translate by English text
    k: (key, en) => (lang === 'hi' && HI[key]) || en,      // translate by key
  }), [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

/* Renders a keyed string that contains HTML (for example the hero heading). */
export function Rich({ as: Tag = 'span', id, en, ...rest }) {
  const { k } = useLang();
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: k(id, en) }} />;
}
