'use client';

import { useEffect, useState } from 'react';

type FloorPlan = { url: string; label?: string };

export default function FloorPlans({
  floorPlans,
  projectId,
  projectName,
}: {
  floorPlans: FloorPlan[];
  projectId: string;
  projectName: string;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [mailto, setMailto] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Phone pop-up: Escape closes it and the page behind does not scroll
  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSheetOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [sheetOpen]);

  if (!floorPlans || floorPlans.length === 0) return null;

  // Only real pictures go in image tags. PDFs and other documents are offered as links, never as broken images.
  const isPicture = (u: string) => /\.(jpe?g|png|webp|avif|gif)(\?|#|$)/i.test(u || '');
  const pics = floorPlans.filter((f) => isPicture(f.url));
  const docs = floorPlans.filter((f) => !isPicture(f.url));

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setLoading(true);
    // The plans open either way; if the request was not recorded the visitor is told, with a ready-written email
    const fallback = `mailto:contact@preconstructionmiami.net?subject=${encodeURIComponent('Floor plans: ' + projectName)}&body=${encodeURIComponent([`I looked at the floor plans for ${projectName} and would like to hear more.`, '', `Name: ${name}`, `Email: ${email}`, `Page: ${window.location.href}`].join('\n'))}`;
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, projectId, source: 'floor_plan' }),
      });
      if (!res.ok) setMailto(fallback);
    } catch {
      setMailto(fallback);
    }
    setUnlocked(true);
    setSheetOpen(false);
    setLoading(false);
  };

  const gateForm = (sheet = false) => (
            <form onSubmit={handleUnlock} className={sheet ? 'relative bg-surface rounded-t-3xl p-6 pb-8 w-full space-y-4 shadow-2xl' : 'bg-surface border border-border rounded-2xl p-6 max-w-sm w-full mx-4 space-y-4 shadow-2xl'}>
              {sheet && (
                <button type="button" onClick={() => setSheetOpen(false)} aria-label="Close" className="absolute right-4 top-4 h-9 w-9 rounded-full text-2xl leading-none text-text-muted hover:text-text-primary">&times;</button>
              )}
              <div className="text-center">
                <div className="w-12 h-12 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 id={sheet ? 'fp-sheet-title' : undefined} className="text-lg font-semibold text-text-primary">View Floor Plans</h3>
                <p className="text-sm text-text-muted mt-1">
                  Enter your details to access {floorPlans.length} floor {floorPlans.length === 1 ? 'plan' : 'plans'} for {projectName}
                </p>
              </div>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                required
                className={`w-full px-4 py-3 bg-surface2 border border-border rounded-xl ${sheet ? 'text-base' : 'text-sm'} text-text-primary placeholder:text-text-muted focus:ring-2 focus:ring-accent-green/30 focus:border-accent-green outline-none transition-colors`}
              />
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                required
                className={`w-full px-4 py-3 bg-surface2 border border-border rounded-xl ${sheet ? 'text-base' : 'text-sm'} text-text-primary placeholder:text-text-muted focus:ring-2 focus:ring-accent-green/30 focus:border-accent-green outline-none transition-colors`}
              />
              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
                {loading ? 'Unlocking...' : 'Unlock Floor Plans'}
              </button>
            </form>
  );

  return (
    <div>
      <h2 className="text-2xl font-semibold text-text-primary mb-4">Floor Plans</h2>

      {!unlocked && sheetOpen && (
        <div className="fixed inset-0 z-[60] flex items-end bg-black/50 sm:hidden" role="dialog" aria-modal="true" aria-labelledby="fp-sheet-title" onClick={() => setSheetOpen(false)}>
          <div className="w-full" onClick={(e) => e.stopPropagation()}>{gateForm(true)}</div>
        </div>
      )}

      {!unlocked ? (
        <div className="relative rounded-2xl overflow-hidden border border-border">
          {/* Blurred preview */}
          <div className="grid grid-cols-2 gap-3 p-4 filter blur-md pointer-events-none select-none">
            {pics.length === 0 && [0, 1].map((i) => <div key={`ph${i}`} className="aspect-[3/4] bg-surface2 rounded-xl" />)}
            {pics.slice(0, 4).map((fp, i) => (
              <div key={i} className="aspect-[3/4] bg-surface2 rounded-xl overflow-hidden">
                <img src={fp.url} alt={fp.label || `${projectName} floor plan preview ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Gate overlay */}
          <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm hidden sm:flex items-center justify-center">
            {gateForm()}
          </div>

          {/* Phones: a button over the preview opens the form as a pop-up */}
          <div className="absolute inset-0 bg-bg/60 flex sm:hidden items-center justify-center p-4">
            <button type="button" onClick={() => setSheetOpen(true)} className="btn-primary w-full max-w-xs">
              View {floorPlans.length} floor {floorPlans.length === 1 ? 'plan' : 'plans'}
            </button>
          </div>
        </div>
      ) : (
        <>
          {mailto && (
            <p role="alert" className="mb-3 rounded-xl border border-border bg-surface2 px-4 py-3 text-sm text-text-primary">
              The plans are open below, but we could not record your details just now. If you would like an agent to contact you,{' '}
              <a href={mailto} className="underline font-medium">send them to us by email</a>.
            </p>
          )}
          {docs.length > 0 && (
            <ul className={`space-y-2 ${pics.length ? 'mb-3' : ''}`}>
              {docs.map((d, i) => (
                <li key={d.url}>
                  <a href={d.url} target="_blank" rel="noopener noreferrer nofollow" className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-primary hover:border-accent-green/40 transition-colors">
                    <span className="font-medium">{d.label || `Floor plan ${i + 1}`}</span>
                    <span className="shrink-0 text-xs text-text-muted">{/\.pdf(\?|#|$)/i.test(d.url) ? 'PDF, opens in a new tab' : 'Opens in a new tab'}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className={pics.length ? 'grid grid-cols-2 gap-3' : 'hidden'}>
            {pics.map((fp, i) => (
              <button
                key={i}
                onClick={() => setLightboxIndex(i)}
                className="relative aspect-[3/4] rounded-xl overflow-hidden group cursor-pointer border border-border hover:border-accent-green/40 transition-all bg-white"
              >
                <img
                  src={fp.url}
                  alt={fp.label || `Floor Plan ${i + 1}`}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {fp.label && (
                  <span className="absolute bottom-2 left-2 text-xs bg-black/70 text-white px-2 py-0.5 rounded-full">
                    {fp.label}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Lightbox */}
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center" onClick={() => setLightboxIndex(null)}>
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl z-10"
              >
                &times;
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => i !== null && i > 0 ? i - 1 : pics.length - 1); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-4xl z-10"
              >
                &#8249;
              </button>
              <div className="bg-white rounded-lg p-4 max-h-[85vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
                <img
                  src={pics[lightboxIndex].url}
                  alt={pics[lightboxIndex].label || `Floor Plan ${lightboxIndex + 1}`}
                  className="max-h-[80vh] max-w-full object-contain"
                />
                {pics[lightboxIndex].label && (
                  <p className="text-center text-sm text-gray-600 mt-2">{pics[lightboxIndex].label}</p>
                )}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => i !== null && i < pics.length - 1 ? i + 1 : 0); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-4xl z-10"
              >
                &#8250;
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
