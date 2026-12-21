import Link from 'next/link';
import Guide, { GuideSection } from '@/components/ui/Guide';
import type { Metadata } from 'next';
import { DEFAULT_OG } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for PreConstructionMiami.net. Read our terms governing the use of our informational real estate platform.',
  alternates: {
    canonical: 'https://preconstructionmiami.net/terms',
  },
  openGraph: {
      images: DEFAULT_OG,
    title: 'Terms of Service | PreConstructionMiami.net',
    description: 'Terms of Service governing the use of PreConstructionMiami.net informational real estate platform.',
    url: 'https://preconstructionmiami.net/terms',
    type: 'website',
  },
};

const TOC = [
  { id: 'chapter-1', label: '1. About PreConstructionMiami.net' },
  { id: 'chapter-2', label: '2. Acceptance of Terms' },
  { id: 'chapter-3', label: '3. Informational Purposes Only' },
  { id: 'chapter-4', label: '4. No Professional Relationship' },
  { id: 'chapter-5', label: '5. Inquiry Forms and Third-Party Professionals' },
  { id: 'chapter-6', label: '6. Third-Party Content and Data' },
  { id: 'chapter-7', label: '7. Intellectual Property' },
  { id: 'chapter-8', label: '8. Limitation of Liability' },
  { id: 'chapter-9', label: '9. Indemnification' },
  { id: 'chapter-10', label: '10. Governing Law and Dispute Resolution' },
  { id: 'chapter-11', label: '11. Modifications' },
  { id: 'chapter-12', label: '12. Images and Renderings' },
  { id: 'chapter-13', label: '13. Contact' },
];

export default function TermsPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [ { '@type': 'WebPage', '@id': 'https://preconstructionmiami.net/terms', url: 'https://preconstructionmiami.net/terms', name: 'Terms of Service', isPartOf: { '@type': 'WebSite', url: 'https://preconstructionmiami.net' }, publisher: { '@type': 'Organization', name: 'PreConstructionMiami.net', url: 'https://preconstructionmiami.net' } }, { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preconstructionmiami.net' }, { '@type': 'ListItem', position: 2, name: 'Terms', item: 'https://preconstructionmiami.net/terms' } ] } ] }) }} />
    <Guide crumb="Terms" eyebrow="Site policies" title="Terms of Service" note="Last updated: November 2026" toc={TOC}>

        <GuideSection id="chapter-1" title={'1. About PreConstructionMiami.net'}>
          <p>
            PreConstructionMiami.net (&quot;Platform,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is an <strong>informational technology and advertising platform</strong> that aggregates and displays publicly available data about pre-construction real estate projects in South Florida. We provide this information for educational and informational purposes only.
          </p>
          <div className="notice"><p><b>Important Notice</b></p>
            <p>
              PreConstructionMiami.net is <strong>NOT a licensed real estate brokerage, broker, or sales associate</strong> under Florida law or the law of any other jurisdiction. We do not represent buyers or sellers in any real estate transaction. We do not provide real estate advice, investment advice, legal advice, tax advice, or any other form of professional advice.
            </p>
          </div>
        </GuideSection>

        <GuideSection id="chapter-2" title={'2. Acceptance of Terms'}>
          <p>
            By accessing or using PreConstructionMiami.net, you agree to be bound by these Terms of Service and our <Link href="/privacy">Privacy Policy</Link>. If you do not agree to these terms, you must not use the Platform. You must be at least 18 years of age to use this Platform.
          </p>
        </GuideSection>

        <GuideSection id="chapter-3" title={'3. Informational Purposes Only'}>
          <p>All information displayed on the Platform, including but not limited to:</p>
          <ul>
            <li>Property pricing, price ranges, and price-per-square-foot estimates</li>
            <li>Floor counts, unit counts, unit sizes, and floor plans</li>
            <li>Estimated completion dates and construction timelines</li>
            <li>Amenity lists, building features, and specifications</li>
            <li>Developer information, track records, and project histories</li>
            <li>Neighborhood descriptions, market analyses, and investment commentary</li>
            <li>Images, renderings, and visual representations</li>
          </ul>
          <p>
            is provided <strong>for informational purposes only</strong> and is subject to change without notice. Prices shown are approximate and based on publicly available information. Actual prices, availability, specifications, and completion dates may vary materially from what is displayed on the Platform.
          </p>
          <p>
            <strong>You should independently verify all information</strong> displayed on the Platform before making any decisions. We strongly recommend consulting with licensed real estate professionals, attorneys, financial advisors, and other qualified professionals before entering into any real estate transaction.
          </p>
        </GuideSection>

        <GuideSection id="chapter-4" title={'4. No Professional Relationship'}>
          <p>
            Your use of the Platform does not create any professional relationship between you and PreConstructionMiami.net, including but not limited to: a broker-client relationship, an agent-client relationship, a fiduciary relationship, an attorney-client relationship, or any advisory relationship. We owe you no duty of care, loyalty, confidentiality, or disclosure beyond what is expressly stated in these Terms.
          </p>
        </GuideSection>

        <GuideSection id="chapter-5" title={'5. Inquiry Forms and Third-Party Professionals'}>
          <p>
            When you submit an inquiry form on the Platform, your information (name, email address, phone number, and any message you include) may be shared with <strong>independent, licensed real estate professionals</strong> who are third parties and not employees, agents, or representatives of PreConstructionMiami.net.
          </p>
          <p>
            We do not control, supervise, or guarantee the actions, advice, or services of these third-party professionals. We are not responsible for any agreements you enter into with them, any advice they provide, or any outcomes of your interactions with them. You should independently verify the credentials and licensing status of any real estate professional before engaging their services.
          </p>
        </GuideSection>

        <GuideSection id="chapter-6" title={'6. Third-Party Content and Data'}>
          <p>
            The Platform may display information sourced from third-party websites, public records, developer marketing materials, and other external sources. We do not guarantee the accuracy, completeness, timeliness, or reliability of any third-party data. We are not responsible for any errors, omissions, or misrepresentations in third-party content displayed on the Platform.
          </p>
        </GuideSection>

        <GuideSection id="chapter-7" title={'7. Intellectual Property'}>
          <p>
            The Platform&apos;s design, layout, text, graphics, and other content are the property of PreConstructionMiami.net or its licensors. Images and renderings of real estate projects are the property of their respective developers and are displayed for informational purposes. You may not reproduce, distribute, or create derivative works from the Platform&apos;s content without our prior written consent.
          </p>
        </GuideSection>

        <GuideSection id="chapter-8" title={'8. Limitation of Liability'}>
          <p>
            TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, PRECONSTRUCTIONMIAMI.NET AND ITS OWNERS, OPERATORS, EMPLOYEES, AGENTS, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO:
          </p>
          <ul>
            <li>Your use of or reliance on information displayed on the Platform</li>
            <li>Any real estate transaction you enter into based on information found on the Platform</li>
            <li>Any interactions with third-party real estate professionals</li>
            <li>Any inaccuracies, errors, or omissions in the information displayed</li>
            <li>Any loss of data, revenue, profits, or business opportunities</li>
          </ul>
          <p>
            IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED ONE HUNDRED DOLLARS ($100.00).
          </p>
        </GuideSection>

        <GuideSection id="chapter-9" title={'9. Indemnification'}>
          <p>
            You agree to indemnify, defend, and hold harmless PreConstructionMiami.net and its owners, operators, employees, agents, and affiliates from and against any claims, damages, losses, liabilities, costs, and expenses (including reasonable attorneys&apos; fees) arising out of or related to your use of the Platform, your violation of these Terms, or your interactions with third-party real estate professionals.
          </p>
        </GuideSection>

        <GuideSection id="chapter-10" title={'10. Governing Law and Dispute Resolution'}>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the State of Florida, without regard to conflict of law principles. Any disputes arising out of or related to these Terms or your use of the Platform shall be resolved exclusively in the state or federal courts located in Miami-Dade County, Florida. You consent to the personal jurisdiction of such courts.
          </p>
        </GuideSection>

        <GuideSection id="chapter-11" title={'11. Modifications'}>
          <p>
            We reserve the right to modify these Terms at any time. We will indicate the date of the last update at the top of this page. Your continued use of the Platform after any modifications constitutes your acceptance of the updated Terms.
          </p>
        </GuideSection>

        <GuideSection id="chapter-12" title={'12. Images and Renderings'}>
          <p>
            Project images shown on the Platform are artist&apos;s renderings and marketing materials published by the respective developers and are displayed to identify and describe their projects. All rights remain with their owners. Renderings are conceptual and may differ from the completed building.
          </p>
          <p>
            If you own the rights to an image on the Platform and would like it credited differently or removed, send the page address through our{' '}
            <Link href="/contact-us">contact form</Link>{' '}
            and we will act on the request promptly.
          </p>
        </GuideSection>

        <GuideSection id="chapter-13" title={'13. Contact'}>
          <p>
            For questions about these Terms of Service, please <Link href="/contact-us">contact us</Link>.
          </p>
        </GuideSection>
    </Guide>
    </>
  );
}
