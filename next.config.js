const blogRedirects = require('./src/lib/blog-redirects.json');

// The only other websites that may show /embed/ pages in a frame. Every other page of ours refuses to be framed.
// localhost lets those sites' developers see the map while they build.
const FRAME_SITES = ['https://zekal.ai', 'https://www.zekal.ai', 'http://localhost:*'];

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  // The saved copy of the data goes with every server function (src/lib/saved-copy-load.ts)
  experimental: { outputFileTracingIncludes: { '/**': ['./data/saved-copy.json.gz'] } },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
        ],
      },
      { source: '/((?!embed/).*)', headers: [{ key: 'X-Frame-Options', value: 'SAMEORIGIN' }] },
      { source: '/embed/:path*', headers: [{ key: 'Content-Security-Policy', value: `frame-ancestors 'self' ${FRAME_SITES.join(' ')}` }] },
      // Map data is for our own pages. The host answers every file with "any website may read this"; these say otherwise,
      // so another site's map cannot load them in its visitors' browsers.
      ...['/api/buildings-geojson', '/api/existing-buildings', '/api/tower-detail', '/tower-models.json', '/construction-models.json'].map((source) => ({
        source,
        headers: [
          { key: 'Access-Control-Allow-Origin', value: 'https://preconstructionmiami.net' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      })),
    ];
  },
  async rewrites() {
    return [
      { source: '/new-condos-:neighborhood', destination: '/areas/:neighborhood' },
    ];
  },
  async redirects() {
    return [
      // Short blog addresses used inside older articles
      ...Object.entries(blogRedirects).map(([from, to]) => ({ source: `/blog/${from}`, destination: `/blog/${to}`, permanent: true })),
      // Sunny Isles 2026 round-up retired: the area page lists every current project there
      { source: '/blog/top-pre-construction-condos-in-sunny-isles-beach-2026', destination: '/new-condos-sunny-isles-beach', permanent: true },
      { source: '/blog/top-pre-construction-condos-sunny-isles-beach-2026', destination: '/new-condos-sunny-isles-beach', permanent: true },
      // Listings removed from the site
      { source: '/properties/visions-at-brickell-station', destination: '/properties/melia-residences-miami', permanent: true },
      { source: '/properties/riva-fort-lauderdale', destination: '/new-condos-fort-lauderdale', permanent: true },
      { source: '/properties/gale-fort-lauderdale', destination: '/new-condos-fort-lauderdale', permanent: true },
      { source: '/properties/solemar-residences', destination: '/new-condos-hollywood', permanent: true },
      { source: '/properties/alba-palm-beach', destination: '/new-condos-palm-beach', permanent: true },
      // Addresses Google still had in its "Not found" report (28 Dec 2026)
      { source: '/properties/edgewater-36', destination: '/new-condos-edgewater', permanent: true },
      { source: '/developers/property-markets-group', destination: '/developers/property-markets-group-pmg', permanent: true },
      { source: '/developers/elad-national-properties', destination: '/developers', permanent: true },
      { source: '/properties/100-las-olas-residences', destination: '/buildings/100-las-olas', permanent: true },
      { source: '/properties/the-edition-residences-fort-lauderdale', destination: '/new-condos-fort-lauderdale', permanent: true },
      { source: '/properties/pier-sixty-six-residences', destination: '/new-condos-fort-lauderdale', permanent: true },
      { source: '/properties/solina-bay-harbor', destination: '/new-condos-bay-harbor-islands', permanent: true },
      { source: '/developers/oko-group-vlad-doronin', destination: '/developers/oko-group', permanent: true },
      { source: '/developers/chateau-group', destination: '/developers/fortune-international-chateau-group', permanent: true },
      { source: '/developers/jds-development', destination: '/developers/jds-development-group', permanent: true },
      { source: '/developers/cipriani-jako', destination: '/properties/cipriani-residences-miami', permanent: true },
      { source: '/development-site', destination: '/construction', permanent: true },
      // Towers that became full listings
      { source: '/construction/75-broadway-brickell', destination: '/properties/75-broadway', permanent: true },
      { source: '/construction/the-darwyn-wynwood', destination: '/properties/alchemy-wynwood-residences', permanent: true },
      // Existing redirects
      { source: '/pre-construction', destination: '/new-condos', permanent: true },
      { source: '/pre-construction/:slug', destination: '/properties/:slug', permanent: true },
      { source: '/contact', destination: '/contact-us', permanent: true },

      // Trailing slash cleanup
      { source: '/properties/:slug/', destination: '/properties/:slug', permanent: true },
      { source: '/new-condos/', destination: '/new-condos', permanent: true },
      { source: '/blog/', destination: '/blog', permanent: true },
      { source: '/contact-us/', destination: '/contact-us', permanent: true },
      { source: '/developers/', destination: '/developers', permanent: true },
      { source: '/developers/:slug/', destination: '/developers/:slug', permanent: true },

      // Old WordPress URL patterns → proper destinations
      { source: '/category/:slug', destination: '/blog', permanent: true },
      { source: '/category/:slug/:rest*', destination: '/blog', permanent: true },
      { source: '/tag/:slug', destination: '/blog', permanent: true },
      { source: '/tag/:slug/:rest*', destination: '/blog', permanent: true },
      { source: '/author/:slug', destination: '/blog', permanent: true },
      { source: '/page/:num', destination: '/', permanent: true },
      { source: '/feed', destination: '/', permanent: true },
      { source: '/feed/:rest*', destination: '/', permanent: true },
      { source: '/comments/feed', destination: '/', permanent: true },

      // WordPress admin/content → 404 (redirect to home, Next.js will 404 on missing pages)
      { source: '/wp-admin', destination: '/not-a-page', permanent: false },
      { source: '/wp-admin/:rest*', destination: '/not-a-page', permanent: false },
      { source: '/wp-content/:rest*', destination: '/not-a-page', permanent: false },
      { source: '/wp-includes/:rest*', destination: '/not-a-page', permanent: false },
      { source: '/wp-login.php', destination: '/not-a-page', permanent: false },
      { source: '/wp-json/:rest*', destination: '/not-a-page', permanent: false },
      { source: '/xmlrpc.php', destination: '/not-a-page', permanent: false },

      // WordPress date-based archives
      { source: '/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug', destination: '/blog', permanent: true },
      { source: '/:year(\\d{4})/:month(\\d{2})/:slug', destination: '/blog', permanent: true },
      { source: '/:year(\\d{4})/:month(\\d{2})', destination: '/blog', permanent: true },
    ];
  },
};

module.exports = nextConfig;
