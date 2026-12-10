import { useEffect, useRef, useState } from 'react';
import { ANIMATION_MS } from '../config.js';
import { Rv, useReducedMotion } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';

const FAQS = [
  ['What is AZAAD?', 'AZAAD is business software for Indian traders, distributors and manufacturers. Billing, stock, accounts, CRM and reports live in one simple app.'],
  ['Do I need training to start?', 'No. Most teams are set up in a day. Our team helps you add your items and parties, and support is available in Hindi, Marathi and English.'],
  ['Does AZAAD support GST invoices?', 'Yes. You can create GST-ready invoices, quotes and challans, and share them on WhatsApp.'],
  ['Can I use it on my phone?', 'Yes. AZAAD is designed to work on phone, tablet and PC. The mobile screens on this site are illustrative and the features are in planning.'],
  ['How much does it cost?', 'Plans start small and grow with you, with no hidden charges. The prices on this page are samples for the demo. Request a demo to get the real plan for your business.'],
  ['Is my data safe?', 'Every user gets a private login, and data is backed up daily with encryption. Role-based access lets you decide who sees what.'],
  ['How do I get a demo?', 'Fill in the form at the bottom of this page, or message us on WhatsApp. We will call you within one working day for a free 30-minute demo.'],
];

/* One answer is open at a time. If nobody touches it, the next question opens every ANIMATION_MS. */
export default function FAQ() {
  const { t, k } = useLang();
  const [open, setOpen] = useState(0);
  const pinned = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      if (!pinned.current) setOpen((o) => (o + 1) % FAQS.length);
    }, ANIMATION_MS);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section className="faq" id="faq">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('faq_tag', 'FAQ')}</Rv>
        <Rv as="h2" className="h2">{k('faq_h', 'Questions, answered')}</Rv>
        <Rv as="p" className="lead">{k('faq_p', 'Can’t find what you need? Ask us on WhatsApp.')}</Rv>
        <Rv className="faql" onMouseEnter={() => { pinned.current = true; }} onMouseLeave={() => { pinned.current = false; }}>
          {FAQS.map(([q, a], i) => (
            <div key={q} className={'fq' + (open === i ? ' open' : '')}>
              <h3>
                <button type="button" id={'fq-b' + i} aria-expanded={open === i} aria-controls={'fq-p' + i}
                  onClick={() => { pinned.current = true; setOpen(open === i ? -1 : i); }}>
                  <span>{t(q)}</span><i aria-hidden="true" />
                </button>
              </h3>
              <div className="fa" id={'fq-p' + i} role="region" aria-labelledby={'fq-b' + i}>
                <div><p>{t(a)}</p></div>
              </div>
            </div>
          ))}
        </Rv>
      </div>
    </section>
  );
}
