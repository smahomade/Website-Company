import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { HeadContext } from './components/Seo.jsx';
import { PORTFOLIO } from './data/portfolio.js';
import { SECTORS } from './data/sectors.js';
import { GUIDES } from './data/guides.js';
import { LOCATIONS, SERVICE_PAGES } from './data/landings.js';

/* Built at build time (vite build --ssr) and run by scripts/prerender.mjs, which saves every
   page below as finished HTML, so link previews and search engines get each page's own title,
   description and words without running any JavaScript. */
export const ROUTES = [
  '/', '/how-it-works', '/services', '/portfolio', '/contact', '/quote', '/privacy',
  ...PORTFOLIO.map((p) => '/portfolio/' + p.id),
  ...SECTORS.map((s) => '/web-design/' + s.id),
  ...LOCATIONS.map((l) => '/web-design/' + l.id),
  ...SERVICE_PAGES.map((s) => '/services/' + s.id),
  '/guides',
  ...GUIDES.map((g) => '/guides/' + g.id),
];
export const NOT_FOUND = '/404';

/* One page as HTML, and its head tags (from its <Seo>). Waits for lazily loaded pages.
   progressiveChunkSize: React otherwise moves any part over ~12 KB (most of our bigger pages)
   into a hidden block that a script reveals a few hundred ms later, a blank hero on phones. */
export async function render(url) {
  const head = {};
  const { prelude } = await prerenderToNodeStream(
    <HeadContext.Provider value={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadContext.Provider>,
    { progressiveChunkSize: Infinity }
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return { html, head };
}
