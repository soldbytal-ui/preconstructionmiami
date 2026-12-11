/**
 * Site measurement settings. Both stay empty until Tal creates the accounts; nothing loads while they are empty.
 * GA_MEASUREMENT_ID: the "G-..." ID from Google Analytics (Admin > Data streams > Web).
 * GOOGLE_SITE_VERIFICATION: the content value of the HTML-tag method in Google Search Console
 * (<meta name="google-site-verification" content="THIS PART">). No DNS change is needed for that method.
 */
export const GA_MEASUREMENT_ID: string = '';
export const GOOGLE_SITE_VERIFICATION: string = '';

/** Records a lead as a Google Analytics conversion, when Analytics is on. Safe to call anywhere in the browser. */
export function trackLead(source: string) {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  const gtag = (window as any).gtag;
  if (typeof gtag === 'function') gtag('event', 'generate_lead', { lead_source: source });
}
