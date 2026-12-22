import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo.jsx';
import PageHeader from '@/components/site/PageHeader.jsx';
import CtaBand from '@/components/home/CtaBand.jsx';
import { GUIDES } from '@/data/guides.js';
import { LOCATION_LINKS, SECTOR_LINKS, SERVICE_LINKS } from '@/data/landings.js';
import { longDate } from './Guide.jsx';

/* The list of guides (/guides), and the "websites for" pages underneath */
export default function Guides() {
  return (
    <div className="leading-normal">
      <Seo
        title="Website Guides for Small Businesses — PixelFold"
        description="Plain-English guides for small business owners thinking about a website: what decides the cost, how long it takes, which pages you need, and whether a site builder would do."
        path="/guides"
      />
      <PageHeader
        title="Guides,"
        accent="in plain English."
        sub="Answers to the questions small business owners ask before getting a website, written without the jargon."
      />
      <section className="bg-background pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ul className="grid gap-5 md:grid-cols-2">
            {GUIDES.map((g) => (
              <li key={g.id}>
                <Link
                  to={'/guides/' + g.id}
                  className="group flex h-full flex-col rounded-[28px] border border-ink/10 bg-card p-7 outline-none transition-shadow hover:shadow-lg focus-visible:ring-[3px] focus-visible:ring-ring/45 md:p-9"
                >
                  <h2 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-ink text-balance md:text-3xl">{g.card}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{g.seoDescription}</p>
                  <p className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-5 text-sm text-muted-foreground">
                    Updated {longDate(g.updated)}
                    <span className="inline-flex items-center gap-1.5 font-display text-[15px] font-semibold text-orange-ink">
                      Read the guide <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 font-display text-2xl font-bold tracking-[-0.02em] text-ink">More from PixelFold</h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-1">
            {[...SECTOR_LINKS, ...LOCATION_LINKS, ...SERVICE_LINKS].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="inline-flex min-h-11 items-center text-[17px] font-semibold text-ink underline underline-offset-2 hover:text-orange-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
