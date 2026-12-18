'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAccount } from './AccountProvider';
import { formatPrice } from '@/lib/utils';

type Row = {
  id: string; slug: string; name: string; status: string; priceMin: number | null; floors: number | null;
  totalUnits: number | null; estCompletion: string | null; mainImageUrl: string | null; heightM: number | null;
  neighborhood: { name: string; slug: string } | null;
};

const STAGE: Record<string, string> = {
  PRE_LAUNCH: 'Planned', PRE_CONSTRUCTION: 'Planned', UNDER_CONSTRUCTION: 'Under construction', NEAR_COMPLETION: 'Near completion', COMPLETED: 'Completed',
};

export default function AccountDashboard() {
  const { ready, loaded, user, follows, openSignup, toggleFollow, signOut, refresh } = useAccount();
  const params = useSearchParams();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [emailReady, setEmailReady] = useState(true);
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [saved, setSaved] = useState<'' | 'saving' | 'saved' | 'error'>('');

  const load = useCallback(async () => {
    const r = await fetch('/api/account/me?full=1', { cache: 'no-store' });
    const d = await r.json();
    setRows(d.projects || []);
    setEmailReady(d.emailReady !== false);
  }, []);

  useEffect(() => { if (user) load(); }, [user, load]);
  useEffect(() => { if (user) { setPhone(user.phone || ''); setConsent(user.phoneConsent); } }, [user]);

  // Biscayne redesign (handoff page 25): .account grid of .login (who you are, settings) and .bookmarks (followed towers)
  if (!loaded) return <div className="account"><div className="login"><span className="eyebrow">My account</span><p>Loading your account…</p></div></div>;

  if (!ready) {
    return (
      <div className="account">
        <div className="login">
          <span className="eyebrow">My account</span>
          <h1>Accounts are coming soon</h1>
          <p>You will be able to follow towers and get an email when something changes. For now, <Link href="/contact-us">contact us</Link> about any project.</p>
        </div>
        <div className="bookmarks">
          <h2>Followed projects</h2>
          <div className="saved"><p>Following towers will be switched on shortly.</p></div>
          <Link href="/new-condos" className="textlink">Browse projects</Link>
        </div>
      </div>
    );
  }

  if (!user) {
    const expired = params.get('link') === 'expired';
    return (
      <div className="account">
        <div className="login">
          <span className="eyebrow">My account</span>
          <h1>{expired ? 'That link has expired' : 'Follow the towers you care about'}</h1>
          <p>
            {expired
              ? 'Sign-in links only work for a short time. Ask for a new one below.'
              : 'Create a free account to keep the towers you are watching in one list, with their prices, heights and completion dates side by side.'}
          </p>
          <div className="signin"><button className="btn" onClick={() => openSignup({ source: 'account-page' })}>Create account or sign in</button></div>
        </div>
        {!expired && (
          <div className="bookmarks">
            <h2>How it works</h2>
            <div className="saved">
              {[
                ['Find a tower', 'Open any project on the list or the 3D map.', '/new-condos', 'Browse new condos'],
                ['Press Follow', 'It takes a name and an email. No password to remember.', '/preconstruction-3d', 'Open the 3D map'],
                ['Compare them here', 'Your towers sit together on this page, and you can ask for prices on any of them.', '/tallest-buildings', 'See the tallest'],
              ].map(([t, d, href, label]) => (
                <div key={t} className="!items-start">
                  <span><b>{t}</b><small className="block">{d}</small></span>
                  <Link href={href} className="shrink-0 text-sm">{label}</Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const savePhone = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved('saving');
    const r = await fetch('/api/account/profile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone, phoneConsent: consent }) });
    setSaved(r.ok ? 'saved' : 'error');
    if (r.ok) refresh();
  };

  const list = (rows || []).filter((p) => follows.has(p.id));

  return (
    <div className="account">
      <div className="login">
        <span className="eyebrow">My account</span>
        <h1>Hi {user.name.split(' ')[0]}</h1>
        <p>{user.email}</p>
        {params.get('confirmed') === '1' && <div className="notice mt-4"><p>Your email is confirmed.</p></div>}
        {!user.emailVerifiedAt && params.get('confirmed') !== '1' && (
          <div className="notice mt-4"><p>
            {emailReady
              ? `Confirm your email with the link we sent to ${user.email}. Until you do, we cannot send you updates and you cannot sign in on another device.`
              : 'Your towers are saved on this device. Email confirmation and sign-in from other devices will be switched on shortly.'}
          </p></div>
        )}
        <form onSubmit={savePhone} className="signin">
          <h2 className="!text-[20px]">Calls and texts</h2>
          <p>Optional. Add a number if you would like a licensed agent to call or text you about the towers you follow.</p>
          <label>Phone number<input value={phone} onChange={(e) => { setPhone(e.target.value); setSaved(''); }} type="tel" autoComplete="tel" /></label>
          <label className="!flex !flex-row items-start gap-2.5 text-xs">
            <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setSaved(''); }} className="mt-0.5 !h-4 !w-4 !min-h-0 shrink-0" />
            <span>I agree to receive calls and text messages from PreConstruction Miami at this number about the properties I follow. Consent is not a condition of any purchase. Message and data rates may apply. Reply STOP to opt out.</span>
          </label>
          <div className="flex items-center gap-3">
            <button type="submit" disabled={saved === 'saving'} className="btn disabled:opacity-50">{saved === 'saving' ? 'Saving…' : 'Save'}</button>
            {saved === 'saved' && <span role="status">Saved</span>}
            {saved === 'error' && <span role="status">Check the number and try again.</span>}
          </div>
        </form>
        <button onClick={signOut} className="signout soft mt-6">Sign out</button>
      </div>
      <div className="bookmarks">
        <h2>Followed projects</h2>
        <div className="saved">
          {rows === null ? (
            <p>Loading…</p>
          ) : list.length === 0 ? (
            <p>You are not following any towers yet. Open a tower on the map or its page and press Follow.</p>
          ) : (
            list.map((p) => (
              <div key={p.id} className="!items-start">
                <span>
                  <Link href={`/properties/${p.slug}`}>{p.name}</Link>
                  <small className="block">{[p.neighborhood?.name, STAGE[p.status] || p.status].filter(Boolean).join(', ')}</small>
                  <small className="block">
                    {[p.priceMin ? `From ${formatPrice(p.priceMin)}` : 'Price on request',
                      p.heightM ? `${Math.round(p.heightM * 3.28084).toLocaleString('en-US')} ft` : p.floors ? `${p.floors} floors` : null,
                      p.estCompletion && /^\d{4}$/.test(p.estCompletion) ? `Due ${p.estCompletion}` : null].filter(Boolean).join(' · ')}
                  </small>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1 text-sm">
                  <Link href={`/properties/${p.slug}#inquire`}>Ask for prices</Link>
                  <button onClick={() => toggleFollow(p.id)}>Unfollow</button>
                </span>
              </div>
            ))
          )}
        </div>
        <div className="flex flex-wrap gap-4"><Link href="/miami-3d" className="textlink">Open the 3D map</Link><Link href="/new-condos" className="textlink">Browse projects</Link></div>
      </div>
    </div>
  );
}
