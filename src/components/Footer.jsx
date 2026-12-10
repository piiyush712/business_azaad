import { useLang } from '../i18n.jsx';

export default function Footer({ onLogin }) {
  const { t, k } = useLang();
  return (
    <footer>
      <div className="wrap">
        <div className="fgr">
          <div>
            <a href="#home" className="logo"><img className="brand-logo" src="/assets/logo-white.png" alt="AZAAD – Business Unbound" width="693" height="177" /></a>
            <p style={{ marginTop: 14, maxWidth: 300 }}>{k('foot_p', 'Simple business software for Indian traders, distributors and manufacturers.')}</p>
          </div>
          <div><h4>{k('fh1', 'Product')}</h4><ul><li><a href="#features">{t('Features')}</a></li><li><a href="#solutions">{t('Solutions')}</a></li><li><a href="#pricing">{t('Pricing')}</a></li><li><a href="#faq">{t('FAQ')}</a></li></ul></div>
          <div>
            <h4>{k('fh2', 'Company')}</h4>
            <ul>
              <li><a href="#about">{t('About')}</a></li>
              <li><a href="#">{t('Careers')}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onLogin(); }}>{t('Login')}</a></li>
            </ul>
          </div>
          <div><h4>{k('fh3', 'Contact')}</h4><ul><li>hello@azaad.example</li><li>+91 98765 43210</li><li>{t('Baner Road, Pune')}</li></ul></div>
        </div>
        <div className="fbot">
          <span>{t('© 2026 AZAAD. Demo site with sample data.')}</span>
          <div><a href="#">{t('Privacy policy')}</a><a href="#">{t('Terms')}</a><a href="#">{t('Refund policy')}</a></div>
        </div>
      </div>
    </footer>
  );
}
