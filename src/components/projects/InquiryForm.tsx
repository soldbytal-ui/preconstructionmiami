'use client';

import { useForm } from 'react-hook-form';
import { trackLead } from '@/lib/tracking';
import { useRef, useState } from 'react';

type FormData = { name: string; email: string; phone: string; message: string; company?: string };

export default function InquiryForm({
  projectId,
  neighborhoodId,
  source = 'inquiry',
  projectName,
  gpt = false,
  wide = false,
}: {
  projectId?: string;
  neighborhoodId?: string;
  source?: string;
  projectName?: string;
  gpt?: boolean;
  wide?: boolean;
}) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const mountedAt = useRef(Date.now());
  // If the enquiry cannot be recorded, the visitor is offered the same message as a ready-written email
  const [mailto, setMailto] = useState('');

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    const d = data as Record<string, string | undefined>;
    setMailto(`mailto:contact@preconstructionmiami.net?subject=${encodeURIComponent('Condo enquiry from ' + (d.name || 'the website'))}&body=${encodeURIComponent([d.message, '', `Name: ${d.name || ''}`, `Email: ${d.email || ''}`, d.phone ? `Phone: ${d.phone}` : '', `Page: ${typeof window !== 'undefined' ? window.location.href : ''}`].filter((l) => l !== undefined).join('\n'))}`);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, projectId, neighborhoodId, source, elapsedMs: Date.now() - mountedAt.current }),
      });
      if (!res.ok) throw new Error();

      setStatus('success');
      trackLead(source || 'inquiry');
      reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    if (gpt) return (<section className={`inquiry ${wide ? 'wide' : ''}`}><div><span className="eyebrow">Project inquiries</span><h3>Thank you!</h3><p>Your inquiry has been received. A licensed local real estate professional will be in touch shortly.</p><button className="textlink" onClick={() => setStatus('idle')}>Send another inquiry</button></div></section>);
    return (
      <div className="bg-accent-green/10 border border-accent-green/20 rounded-2xl p-6 text-center">
        <h3 className="text-accent-green font-semibold text-lg mb-2">Thank you!</h3>
        <p className="text-text-muted text-sm">Your inquiry has been received. A licensed local real estate professional will be in touch shortly.</p>
        <button onClick={() => setStatus('idle')} className="mt-4 text-sm text-accent-green underline">Send another inquiry</button>
      </div>
    );
  }

  if (gpt) return (
    <section className={`inquiry ${wide ? 'wide' : ''}`} id={wide ? 'inquire' : undefined}>
      <div>
        <span className="eyebrow">Project inquiries</span>
        {wide ? <h2>Get the price list for any tower.</h2> : <h3>{projectName ? `Inquire About ${projectName}` : 'Get More Information'}</h3>}
        {wide
          ? <p>Tell us which tower you&rsquo;re interested in. <a href="/contact-us">Contact our team</a> about pricing, floor plans and availability. A licensed local agent will follow up, usually within 24 hours. PreConstructionMiami.net is not a brokerage.</p>
          : <p>A licensed local agent will follow up, usually within 24 hours. PreConstructionMiami.net is not a brokerage.</p>}
      </div>
      <form className="lead" onSubmit={handleSubmit(onSubmit)} style={wide ? undefined : { gridTemplateColumns: '1fr' }}>
        <label hidden>Company<input {...register('company')} type="text" tabIndex={-1} autoComplete="off" /></label>
        <label>Full Name *<input {...register('name', { required: 'Name is required' })} autoComplete="name" />{errors.name && <small role="alert">{errors.name.message}</small>}</label>
        <label>Email Address *<input {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })} type="email" autoComplete="email" />{errors.email && <small role="alert">{errors.email.message}</small>}</label>
        <label>Phone Number<input {...register('phone')} type="tel" autoComplete="tel" /></label>
        <label>Message (optional)<textarea {...register('message')} rows={3} /></label>
        <small>By sending this inquiry, you agree to be contacted about your request. No marketing subscription. You can opt out at any time. <a href="/terms">Terms</a> · <a href="/privacy">Privacy</a></small>
        <button className="btn" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send Inquiry'} <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7" /></svg></button>
        {status === 'error' && <small role="status">We could not record your request just now. Please try again, or <a href={mailto}>send it to us by email</a>.</small>}
      </form>
    </section>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
      <h3 className="text-xl font-semibold text-text-primary">
        {projectName ? `Inquire About ${projectName}` : 'Get More Information'}
      </h3>
      <p className="text-sm text-text-muted">Fill out the form below and a licensed local agent will follow up, usually within 24 hours.</p>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input {...register('company')} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <input
          {...register('name', { required: 'Name is required' })}
          placeholder="Full Name *"
          className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:ring-2 focus:ring-accent-green/30 focus:border-accent-green outline-none transition-colors"
        />
        {errors.name && <p className="text-accent-orange text-xs mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <input
          {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
          type="email"
          placeholder="Email Address *"
          className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:ring-2 focus:ring-accent-green/30 focus:border-accent-green outline-none transition-colors"
        />
        {errors.email && <p className="text-accent-orange text-xs mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <input {...register('phone')} type="tel" placeholder="Phone Number"
          className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:ring-2 focus:ring-accent-green/30 focus:border-accent-green outline-none transition-colors" />
      </div>
      <div>
        <textarea {...register('message')} placeholder="Message (optional)" rows={3}
          className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:ring-2 focus:ring-accent-green/30 focus:border-accent-green outline-none transition-colors resize-none" />
      </div>
      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-50">
        {status === 'loading' ? 'Sending...' : 'Send Inquiry'}
      </button>
      {status === 'error' && (
        <p className="text-accent-orange text-sm text-center">
          We could not record your request just now. Please try again, or{' '}
          <a href={mailto} className="underline font-medium">send it to us by email</a>.
        </p>
      )}
    </form>
  );
}
