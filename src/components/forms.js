import { useState } from 'react';
import { formEndpoint } from '../data/site.js';

export function useForm(okText) {
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!formEndpoint) { setNote({ bad: true, text: 'This form is not connected yet, so nothing was sent.' }); return; }
    setBusy(true);
    try {
      const r = await fetch(formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      setNote({ text: okText });
    } catch { setNote({ bad: true, text: 'Something went wrong. Please try again.' }); }
    setBusy(false);
  };
  return { note, busy, onSubmit };
}
