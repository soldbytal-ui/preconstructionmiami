// Cached and refreshed in the background every 5 minutes.
export const revalidate = 21600;

import type { Metadata } from 'next';
import Link from 'next/link';
import InquiryForm from '@/components/projects/InquiryForm';
import { generateBreadcrumbSchema, generateOrganizationSchema, DEFAULT_OG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with PreConstructionMiami.net. We help buyers and investors navigate Miami pre-construction condos.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/contact-us',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'Contact PreConstructionMiami.net',
    description: 'Have a question about a Miami pre-construction project? Send an inquiry and a licensed local real estate professional will follow up.',
    url: 'https://preconstructionmiami.net/contact-us',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact PreConstructionMiami.net',
    description: 'Get in touch. We help buyers and investors navigate Miami pre-construction condos.',
  },
};

export default function ContactPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: 'https://preconstructionmiami.net' },
    { name: 'Contact Us', url: 'https://preconstructionmiami.net/contact-us' },
  ]);

  const help = ['Finding the right pre-construction project for your budget and goals', 'Understanding deposit structures and payment timelines', 'Comparing neighborhoods and developments across South Florida', 'Investment analysis and ROI projections for pre-construction units', 'Scheduling private showroom visits and virtual tours'];
  const address = '3250 NE 1st Ave Unit 305, Miami, FL 33137, United States';

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact PreConstructionMiami.net', url: 'https://preconstructionmiami.net/contact-us', mainEntity: (({ '@context': _c, ...org }) => org)(generateOrganizationSchema()) }) }} />
      {/* Biscayne redesign (handoff page 24): crumb / intro / inquiry form beside office details / location */}
      <div className="g page p24 pt-14 min-[1140px]:pt-[70px]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/">Home</Link> / Contact</nav>
          <header className="intro">
            <div>
              <div className="eyebrow">PreConstructionMiami.net</div>
              <h1>Contact Us</h1>
              <p>We&apos;d love to hear from you. Reach out and we&apos;ll get back within 24 hours.</p>
            </div>
          </header>
          <div className="contact">
            <InquiryForm source="contact" gpt />
            <div className="office">
              <div>
                <h3>Our Office</h3>
                <div>
                  <div><p className="!text-[13px] !opacity-70">Location</p><p>Miami, Florida</p></div>
                  <div className="mt-3"><p className="!text-[13px] !opacity-70">Email</p><a href="mailto:contact@preconstructionmiami.net">contact@preconstructionmiami.net</a></div>
                  <div className="mt-3"><p className="!text-[13px] !opacity-70">Hours</p><p>Monday - Friday: 9am - 6pm EST</p><p>Weekend appointments available</p></div>
                </div>
              </div>
              <div>
                <h3>What We Can Help With</h3>
                <ul>{help.map((h) => <li key={h}><span aria-hidden="true">•</span><span>{h}</span></li>)}</ul>
              </div>
            </div>
          </div>
          <section className="block" id="location">
            <div className="sectitle"><div><h2>Our Location</h2></div></div>
            <div className="location">
              <p>{address}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} className="textlink" target="_blank" rel="noopener noreferrer">Directions</a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
