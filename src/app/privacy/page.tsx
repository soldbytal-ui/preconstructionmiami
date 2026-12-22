import Link from 'next/link';
import Guide, { GuideSection } from '@/components/ui/Guide';
import type { Metadata } from 'next';
import { DEFAULT_OG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for PreConstructionMiami.net. Learn how we collect, use, and protect your personal information.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/privacy',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'Privacy Policy | PreConstructionMiami.net',
    description: 'Learn how PreConstructionMiami.net collects, uses, and protects your personal information.',
    url: 'https://preconstructionmiami.net/privacy',
    type: 'website',
  },
};

const TOC = [
  { id: 'chapter-1', label: '1. Introduction' },
  { id: 'chapter-2', label: '2. Information We Collect' },
  { id: 'chapter-3', label: '3. How We Use Your Information' },
  { id: 'chapter-4', label: '4. Information Sharing' },
  { id: 'chapter-5', label: '5. Cookies and Tracking Technologies' },
  { id: 'chapter-6', label: '6. Data Security' },
  { id: 'chapter-7', label: '7. Your Rights' },
  { id: 'chapter-8', label: '8. CAN-SPAM Compliance' },
  { id: 'chapter-9', label: "9. Children's Privacy" },
  { id: 'chapter-10', label: '10. Changes to This Policy' },
  { id: 'chapter-11', label: '11. Contact Us' },
];

export default function PrivacyPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [ { '@type': 'WebPage', '@id': 'https://preconstructionmiami.net/privacy', url: 'https://preconstructionmiami.net/privacy', name: 'Privacy Policy', isPartOf: { '@type': 'WebSite', url: 'https://preconstructionmiami.net' }, publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' } }, { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preconstructionmiami.net' }, { '@type': 'ListItem', position: 2, name: 'Privacy', item: 'https://preconstructionmiami.net/privacy' } ] } ] }) }} />
    <Guide crumb="Privacy" eyebrow="Site policies" title="Privacy Policy" note="Last updated: April 2026" toc={TOC}>

        <GuideSection id="chapter-1" title={'1. Introduction'}>
          <p>
            PreConstructionMiami.net (&quot;Platform,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you visit and use our website. By using the Platform, you consent to the practices described in this policy.
          </p>
        </GuideSection>

        <GuideSection id="chapter-2" title={'2. Information We Collect'}>
          <h3>Information You Provide</h3>
          <p>When you submit an inquiry form on the Platform, we collect:</p>
          <ul>
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number (optional)</li>
            <li>Message content (optional)</li>
            <li>The specific project or neighborhood you are inquiring about</li>
          </ul>

          <h3>Information Collected Automatically</h3>
          <p>When you browse the Platform, we may automatically collect:</p>
          <ul>
            <li>IP address and approximate geographic location</li>
            <li>Browser type and version</li>
            <li>Device type and operating system</li>
            <li>Pages visited, time spent on pages, and navigation paths</li>
            <li>Referring website or search terms</li>
          </ul>
        </GuideSection>

        <GuideSection id="chapter-3" title={'3. How We Use Your Information'}>
          <p>We use the information we collect to:</p>
          <ul>
            <li><strong>Connect you with licensed real estate professionals:</strong> When you submit an inquiry, your contact information may be shared with independent, licensed real estate agents or brokers who can assist you with the specific project or area you inquired about.</li>
            <li><strong>Improve the Platform:</strong> We use analytics data to understand how users interact with the Platform, identify issues, and improve the user experience.</li>
            <li><strong>Communicate with you:</strong> We may send you responses to your inquiries and, with your consent, information about new projects or market updates.</li>
            <li><strong>Comply with legal obligations:</strong> We may use your information as required by applicable law.</li>
          </ul>
        </GuideSection>

        <GuideSection id="chapter-4" title={'4. Information Sharing'}>
          <p>We may share your personal information with:</p>
          <ul>
            <li><strong>Licensed real estate professionals:</strong> Independent third-party agents or brokers who can assist with your inquiry. These professionals are not employees or agents of PreConstructionMiami.net.</li>
            <li><strong>Service providers:</strong> Third-party companies that help us operate the Platform (hosting, analytics, email delivery).</li>
            <li><strong>Legal requirements:</strong> When required by law, court order, or governmental authority.</li>
          </ul>
          <div>
            <p>We do not sell your personal data.</p>
            <p>We do not sell, rent, or trade your personal information to third parties for their own marketing purposes.</p>
          </div>
        </GuideSection>

        <GuideSection id="chapter-5" title={'5. Cookies and Tracking Technologies'}>
          <p>The Platform uses cookies and similar technologies for:</p>
          <ul>
            <li><strong>Essential cookies:</strong> Required for the Platform to function properly.</li>
            <li><strong>Analytics cookies:</strong> Help us understand how users interact with the Platform (e.g., pages visited, time on site). We may use services such as Google Analytics or similar tools.</li>
            <li><strong>Performance cookies:</strong> Help us measure and improve Platform performance.</li>
          </ul>
          {process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY && (
            <p>
              The 3D map, including the maps on listing and neighborhood pages, and the street and visitor photos of finished buildings come from Google Maps. When one of them loads, your browser contacts Google directly, and its use is subject to the{' '}
              <a href="https://maps.google.com/help/terms_maps/" target="_blank" rel="noopener noreferrer">Google Maps/Google Earth Additional Terms of Service</a> and the{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
            </p>
          )}
          <p>
            You can control cookie preferences through your browser settings. Disabling cookies may affect the functionality of the Platform.
          </p>
        </GuideSection>

        <GuideSection id="chapter-6" title={'6. Data Security'}>
          <p>
            We implement reasonable administrative, technical, and physical safeguards to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
          </p>
        </GuideSection>

        <GuideSection id="chapter-7" title={'7. Your Rights'}>
          <p>You have the right to:</p>
          <ul>
            <li><strong>Access:</strong> Request a copy of the personal information we hold about you.</li>
            <li><strong>Correction:</strong> Request that we correct inaccurate or incomplete information.</li>
            <li><strong>Deletion:</strong> Request that we delete your personal information, subject to legal retention requirements.</li>
            <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time.</li>
          </ul>
          <p>
            To exercise any of these rights, please <Link href="/contact-us">contact us</Link>.
          </p>
        </GuideSection>

        <GuideSection id="chapter-8" title={'8. CAN-SPAM Compliance'}>
          <p>
            We comply with the CAN-SPAM Act. Any marketing emails we send will include an unsubscribe mechanism. We will honor opt-out requests within 10 business days.
          </p>
        </GuideSection>

        <GuideSection id="chapter-9" title={"9. Children's Privacy"}>
          <p>
            The Platform is not intended for individuals under 18 years of age. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
          </p>
        </GuideSection>

        <GuideSection id="chapter-10" title={'10. Changes to This Policy'}>
          <p>
            We may update this Privacy Policy from time to time. The &quot;Last updated&quot; date at the top of this page indicates when the policy was last revised. Your continued use of the Platform after any changes constitutes your acceptance of the updated policy.
          </p>
        </GuideSection>

        <GuideSection id="chapter-11" title={'11. Contact Us'}>
          <p>
            For privacy-related questions or to exercise your data rights, please <Link href="/contact-us">contact us</Link>.
          </p>
        </GuideSection>
    </Guide>
    </>
  );
}
