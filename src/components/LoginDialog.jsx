import { useEffect, useRef } from 'react';
import { useLang } from '../i18n.jsx';
import useFormSubmit from './useFormSubmit.js';

export default function LoginDialog({ open, onClose }) {
  const { t } = useLang();
  const ref = useRef(null);
  const { busy, msg, onSubmit } = useFormSubmit('/api/auth/login', 'Signed in (demo mode).', () => setTimeout(onClose, 1200));

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} id="loginDlg" aria-labelledby="loginTitle" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="lc">
        <button className="x" aria-label="Close login" type="button" onClick={onClose}>✕</button>
        <div className="logo"><img className="brand-logo brand-logo--sm" src="/assets/logo-dark.png" alt="AZAAD" width="693" height="177" /></div>
        <h2 id="loginTitle">{t('Welcome back')}</h2>
        <p className="sub">{t('Sign in to your account.')}</p>
        <form onSubmit={onSubmit}>
          <input name="username" required placeholder="Email or phone" autoComplete="username" />
          <input name="password" type="password" required minLength={6} placeholder="Password" autoComplete="current-password" />
          <button className="btn btn-y btn-blk" type="submit" disabled={busy}>{busy ? '…' : t('Sign in')}</button>
          <p className={msg.cls} role="status">{msg.text}</p>
        </form>
      </div>
    </dialog>
  );
}
