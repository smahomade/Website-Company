import { SITE_URL } from '@/lib/site.js';

/* Where a page sits in the site, as structured data for search engines (nothing is drawn).
   `trail` is [[name, path], ...] from the first level below Home to this page. */
export default function BreadcrumbSchema({ trail }) {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: SITE_URL + path,
    })),
  }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
