/** See src/app/products/[...gone]/route.ts.
 * Fake shop pages that Google once knew under this domain (957 /products/ and 22 /ctg/ addresses in Search Console, crawled
 * June to October 2026). Nothing on this site ever used them. 410 says "gone for good", which Google drops sooner than a 404.
 */
export const dynamic = 'force-static';
export function GET() {
  return new Response('Gone', { status: 410, headers: { 'Content-Type': 'text/plain', 'X-Robots-Tag': 'noindex' } });
}
