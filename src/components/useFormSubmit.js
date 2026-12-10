import { useState } from 'react';
import { post } from '../api.js';

/* Posts a form as JSON and tracks button + message state */
export default function useFormSubmit(path, okText, after) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ cls: 'msg', text: '' });

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setMsg({ cls: 'msg', text: '' });
    post(path, Object.fromEntries(new FormData(form)))
      .then(() => { setMsg({ cls: 'msg ok', text: okText }); form.reset(); if (after) after(); })
      .catch(() => setMsg({ cls: 'msg err', text: 'Something went wrong. Please try again.' }))
      .then(() => setBusy(false));
  };
  return { busy, msg, onSubmit };
}
