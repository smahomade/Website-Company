import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LOCATION_LINKS, SECTOR_LINKS, SERVICE_LINKS } from '@/data/landings.js';
import SectionHeading from './SectionHeading.jsx';

/* The pages written for one kind of business, one area or one service each, and the guides:
   three short lists, so visitors (and search engines) can reach them from the home page */
const GROUPS = [
  { title: 'By business', links: SECTOR_LINKS },
  { title: 'By area', links: LOCATION_LINKS.map(([to, label]) => [to, label + ' businesses']) },
  { title: 'By what you need', links: SERVICE_LINKS },
];

export default function Explore() {
  return (
    <section className="bg-sand/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading title="Websites for your kind of business." sub="Pick the page closest to you, or read a guide first." />
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink/60">{g.title}</h3>
              <ul className="mt-3 border-t border-ink/10">
                {g.links.map(([to, label]) => (
                  <li key={to} className="border-b border-ink/10">
                    <Link
                      to={to}
                      className="group flex min-h-12 items-center justify-between gap-3 py-2 font-display text-lg font-semibold text-ink outline-none transition-colors hover:text-orange-ink focus-visible:ring-[3px] focus-visible:ring-ring/45"
                    >
                      {label}
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-ink/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-orange-ink motion-reduce:transition-none" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8">
          <Link to="/guides" className="inline-flex min-h-11 items-center gap-1.5 font-display font-semibold text-orange-ink hover:underline">
            Read the guides <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  );
}
