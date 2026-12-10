import { API_BASE_URL } from './config.js';

export function post(path, body) {
  if (API_BASE_URL === 'demo') return new Promise((r) => setTimeout(r, 900));
  return fetch(API_BASE_URL + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
}
