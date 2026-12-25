'use client';

/** The short sign-up on a tower's card in the Realistic view. Same endpoint and rules as InquiryForm. */
import { useRef, useState } from 'react';
import { trackLead } from '@/lib/tracking';

const FIELD = 'w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-base text-[#081B30] placeholder:text-[#5c6b7d] focus:border-[#00665C] focus:outline-none focus:ring-2 focus:ring-[#00665C]/30 sm:text-sm';

export default function RealSignup({ projectId, name }: { projectId: string; name: string }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [mailto, setMailto] = useState('');
  const since = useRef(0);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending');
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>, message = `Price and availability updates for ${name}`;
    const from = window.location.pathname.startsWith('/embed/') ? 'city_map_embed' : 'city_map';   // the map shown on another site
    setMailto(`mailto:contact@preconstructionmiami.net?subject=${encodeURIComponent(message)}&body=${encodeURIComponent([`Name: ${d.name}`, `Email: ${d.email}`, d.phone ? `Phone: ${d.phone}` : ''].filter(Boolean).join('\n'))}`);
    try {
      const res = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, message, projectId, source: from, elapsedMs: Date.now() - since.current }) });
      if (!res.ok) throw new Error();
      setState('done'); trackLead(from);
    } catch { setState('error'); }
  }

  if (state === 'done') return <p role="status" className="mt-3 rounded-xl bg-[#e3f5f0] p-3 text-sm leading-relaxed text-[#00453e]">Your request about {name} has been received. A licensed local real estate professional will be in touch shortly.</p>;
  if (!open) return <button type="button" onClick={() => { since.current = Date.now(); setOpen(true); }} className="mt-3 w-full rounded-xl bg-[#00665C] py-3 text-sm font-semibold text-white hover:bg-[#00524a]">Get prices and availability</button>;
  return (
    <form onSubmit={send} className="mt-3 space-y-2">
      <label hidden>Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label>
      <input name="name" aria-label="Full name" placeholder="Full name" required minLength={2} maxLength={120} autoComplete="name" autoFocus className={FIELD} />
      <input name="email" type="email" aria-label="Email address" placeholder="Email address" required maxLength={200} autoComplete="email" className={FIELD} />
      <input name="phone" type="tel" aria-label="Phone (optional)" placeholder="Phone (optional)" maxLength={40} autoComplete="tel" className={FIELD} />
      <button type="submit" disabled={state === 'sending'} className="w-full rounded-xl bg-[#00665C] py-3 text-sm font-semibold text-white hover:bg-[#00524a] disabled:opacity-60">{state === 'sending' ? 'Sending…' : 'Send my request'}</button>
      {state === 'error' && <p role="alert" className="text-[13px] text-[#081B30]">We could not record your request just now. Please try again, or <a href={mailto} className="underline">send it to us by email</a>.</p>}
      <p className="text-[11px] leading-snug text-[#506176]">By sending this, you agree to be contacted about your request. No marketing subscription. You can opt out at any time. A licensed local agent will follow up, usually within 24 hours. PreConstructionMiami.net is not a brokerage. <a href="/terms" className="underline">Terms</a> · <a href="/privacy" className="underline">Privacy</a></p>
    </form>
  );
}
