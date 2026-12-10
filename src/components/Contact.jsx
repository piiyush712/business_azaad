import { BIZ_TYPES } from '../data.js';
import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import useFormSubmit from './useFormSubmit.js';

export default function Contact() {
  const { t, k } = useLang();
  const { busy, msg, onSubmit } = useFormSubmit('/api/demo-requests', 'Thanks! We will call you within one working day.');
  return (
    <section className="cta-s" id="contact">
      <div className="wrap two">
        <Rv>
          <h2 className="h2">{k('cta_h', 'Ready to run your business unbound?')}</h2>
          <p className="lead">{k('cta_p', 'Get a free 30-minute demo with your own items and parties. Our team will set it up with you.')}</p>
          <div className="big-call">+91 98765 43210</div>
          <div className="cta" style={{ marginTop: 24 }}>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-g">{t('WhatsApp us')}</a>
          </div>
        </Rv>
        <Rv className="fm" delay={0.15}>
          <form onSubmit={onSubmit}>
            <label><span>{k('f_name', 'Your name')}</span><input name="name" required autoComplete="name" placeholder="Rahul Sharma" /></label>
            <label><span>{k('f_phone', 'Phone number')}</span><input name="phone" type="tel" required autoComplete="tel" placeholder="98765 43210" /></label>
            <label>
              <span>{k('f_type', 'Type of business')}</span>
              <select name="businessType">{BIZ_TYPES.map((b) => <option key={b} value={b}>{t(b)}</option>)}</select>
            </label>
            <button className="btn btn-y" type="submit" disabled={busy}>{busy ? '…' : k('f_btn', 'Request my free demo')}</button>
            <p className={msg.cls} role="status">{msg.text}</p>
          </form>
        </Rv>
      </div>
    </section>
  );
}
