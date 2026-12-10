import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Icon from './Icon.jsx';

const NODES = [
  [0, '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6"/>'],
  [60, '<path d="M3 8l9-5 9 5-9 5-9-5zM3 8v8l9 5 9-5V8M12 13v8"/>'],
  [120, '<path d="M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2V4zM9 8h6M9 12h6"/>'],
  [180, '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
  [240, '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'],
  [300, '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 010 6M18 14c2 1 3 3 3 6"/>'],
];

export default function About() {
  const { k } = useLang();
  return (
    <section id="about">
      <div className="wrap two">
        <Rv>
          <span className="tag">{k('about_tag', 'About AZAAD')}</span>
          <h2 className="h2">{k('about_h', 'One app. Your whole business.')}</h2>
          <p className="lead">{k('about_p', 'AZAAD is business software for Indian traders, distributors and manufacturers. Replace notebooks, spreadsheets and five different tools with one simple system.')}</p>
          <ul className="checks">
            <li>{k('about_c1', 'Set up in a day, no training needed')}</li>
            <li>{k('about_c2', 'GST-ready invoices and reports')}</li>
            <li>{k('about_c3', 'Works on phone, tablet and PC')}</li>
          </ul>
        </Rv>
        <Rv delay={0.15}>
          <div className="orbit" aria-hidden="true">
            <div className="ring" />
            <div className="core">
              <svg viewBox="0 0 100 100"><path d="M3 42 L94 5 L50 58 Z" fill="#FF9933" /><path d="M94 5 L72 92 L52 60 Z" fill="#138808" /></svg>
            </div>
            {NODES.map(([a, d]) => (
              <div className="node" key={a} style={{ '--a': a + 'deg' }}><Icon d={d} /></div>
            ))}
          </div>
        </Rv>
      </div>
    </section>
  );
}
