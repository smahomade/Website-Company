import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo.jsx';
import BreadcrumbSchema from '@/components/BreadcrumbSchema.jsx';
import PageHeader from '@/components/site/PageHeader.jsx';
import CtaBand from '@/components/home/CtaBand.jsx';
import { GUIDES } from '@/data/guides.js';
import { SITE_URL } from '@/lib/site.js';
import NotFound from './NotFound.jsx';

/* '2026-12-22' → '22 December 2026', without Date so server and browser agree */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + MONTHS[m - 1] + ' ' + y;
};

/* One guide (/guides/<id>): an article in a single readable column. Content is in data/guides.js. */
export default function Guide() {
  const { id } = useParams();
  const g = GUIDES.find((x) => x.id === id);
  if (!g) return <NotFound />;
  const others = GUIDES.filter((x) => x !== g);
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.card,
    description: g.seoDescription,
    datePublished: g.updated,
    dateModified: g.updated,
    mainEntityOfPage: SITE_URL + '/guides/' + g.id,
    author: { '@id': SITE_URL + '/#business' },
    publisher: { '@id': SITE_URL + '/#business' },
  }).replace(/</g, '\\u003c');

  return (
    <article className="leading-normal">
      <Seo title={g.seoTitle} description={g.seoDescription} path={'/guides/' + g.id} />
      <BreadcrumbSchema trail={[['Guides', '/guides'], [g.card, '/guides/' + g.id]]} />
      <PageHeader title={g.title} accent={g.accent} sub={g.intro} />
      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="max-w-3xl">
          <p className="text-sm text-muted-foreground">
            <Link to="/guides" className="font-semibold text-ink underline underline-offset-2 hover:text-orange-ink">Guides</Link>
            <span aria-hidden="true"> · </span>Updated {longDate(g.updated)}
          </p>
          {g.sections.map((s) => (
            <section key={s.h} className="mt-12">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight tracking-[-0.02em] text-ink text-balance">{s.h}</h2>
              {s.p && s.p.map((t) => (
                <p key={t} className="mt-4 text-[17px] leading-relaxed text-ink/80">{t}</p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-4">
                  {s.list.map(([lead, rest]) => (
                    <li key={lead} className="border-l-2 border-primary pl-4 text-[17px] leading-relaxed text-ink/80">
                      <strong className="font-bold text-ink">{lead}</strong> {rest}
                    </li>
                  ))}
                </ul>
              )}
              {s.links && (
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {s.links.map(([to, label]) => (
                    <Link key={to} to={to} className="inline-flex min-h-11 items-center gap-1.5 font-display font-semibold text-orange-ink hover:underline">
                      {label} <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  ))}
                </p>
              )}
            </section>
          ))}

          {others.length > 0 && (
            <aside className="mt-16 rounded-[24px] border border-ink/10 bg-sand/70 p-6 md:p-7">
              <h2 className="font-display text-lg font-bold text-ink">More guides</h2>
              <ul className="mt-3 space-y-1">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link to={'/guides/' + o.id} className="inline-flex min-h-11 items-center text-[17px] font-semibold text-ink underline underline-offset-2 hover:text-orange-ink">
                      {o.card}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <CtaBand />
    </article>
  );
}
