import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import Seo from '@/components/Seo.jsx';
import PageHeader from '@/components/site/PageHeader.jsx';
import ProjectViewer from '@/components/site/ProjectViewer.jsx';
import Quotes from '@/components/home/Quotes.jsx';
import CtaBand from '@/components/home/CtaBand.jsx';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PORTFOLIO } from '@/data/portfolio.js';
import { LOGO } from '@/lib/site.js';

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/* how many pages a project has, as a number ('40+ pages' → 40) */
const pageCount = (p) => parseInt(p.caseStudy?.pages, 10) || 0;
/* biggest job first */
const PROJECTS = [...PORTFOLIO].sort((a, b) => pageCount(b) - pageCount(a));
/* The figures under the heading, worked out from the projects so they can't drift from them */
const STATS = [
  { n: String(PORTFOLIO.filter((p) => p.status === 'live').length), label: 'Client sites live' },
  {
    n: PORTFOLIO.reduce((sum, p) => sum + pageCount(p), 0) + (PORTFOLIO.some((p) => /\+/.test(p.caseStudy?.pages || '')) ? '+' : ''),
    label: 'Pages designed and built',
  },
  { n: String(new Set(PORTFOLIO.map((p) => p.industry)).size), label: 'Industries so far' },
];

const num = (i) => String(i + 1).padStart(2, '0');
const rowGrid = 'grid gap-x-8 gap-y-5 py-8 md:grid-cols-[64px_minmax(0,300px)_minmax(0,1fr)] md:items-center md:py-10 lg:grid-cols-[80px_340px_minmax(0,1fr)]';
const numClass = 'font-hand text-6xl font-bold leading-none md:text-7xl';

/* One project as a row of the list: its number, its home page, what it was, and the ways in */
function ProjectRow({ p, i, onPages }) {
  const shot = p.caseStudy ? p.caseStudy.shots + '-1-' : null;
  const to = '/portfolio/' + p.id;
  return (
    <li className={rowGrid + ' border-b border-ink/10'}>
      <p aria-hidden="true" className={numClass + ' text-orange-ink max-md:hidden'}>{num(i)}</p>
      <Link to={to} tabIndex={-1} aria-hidden="true" className="group block overflow-hidden rounded-2xl border border-ink/10 bg-sand">
        <img
          src={shot ? shot + '1000.webp' : p.preview}
          srcSet={shot ? shot + '600.webp 600w, ' + shot + '1000.webp 1000w' : undefined}
          sizes="(min-width: 768px) 340px, 100vw"
          alt=""
          width="1000"
          height="625"
          loading={i < 2 ? 'eager' : 'lazy'}
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </Link>
      <div>
        <h2 className="flex items-baseline gap-3 font-display text-3xl font-bold tracking-[-0.02em] text-ink md:text-4xl">
          <span aria-hidden="true" className="font-hand text-5xl leading-none text-orange-ink md:hidden">{num(i)}</span>
          <Link to={to} className="rounded-sm outline-none hover:text-orange-ink focus-visible:ring-[3px] focus-visible:ring-ring/45">
            {p.title}
          </Link>
        </h2>
        <p className="mt-3 flex flex-wrap items-center gap-2">
          <Badge>{p.industry}</Badge>
          {p.caseStudy && <Badge variant="outline">{p.caseStudy.pages}</Badge>}
          {p.note && <span className="text-sm font-semibold text-muted-foreground">{p.note}</span>}
          {p.status === 'live' && (
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1f7a46] dark:text-[#5cc98a]">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#22a35a]" />
              Live
            </span>
          )}
        </p>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{p.caseStudy ? p.caseStudy.summary : p.desc}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {p.caseStudy && (
            <Button asChild>
              <Link to={to}>
                Read the case study <ArrowRight />
              </Link>
            </Button>
          )}
          {p.slides && (
            <Button variant="outline" onClick={() => onPages(p)} aria-haspopup="dialog">
              <Images /> See every page
            </Button>
          )}
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 px-2 text-[15px] font-semibold text-orange-ink outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/45"
            >
              {host(p.liveUrl)} <ArrowUpRight className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Portfolio() {
  const [open, setOpen] = useState(null);

  return (
    <div className="leading-normal">
      <Seo
        title="Web Design Portfolio and Case Studies — PixelFold"
        description="Live websites PixelFold has built for small businesses, from a Richmond salon to a therapy practice, each with a case study of what we did and why."
        path="/portfolio"
      />
      <PageHeader
        title="Three sites live."
        accent="Every page shown."
        sub="Each project has a case study with what the client needed, what we built, and every page to flick through."
      />

      <section className="bg-background pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <dl className="grid grid-cols-3 gap-4 md:gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-t-2 border-ink pt-4">
                <dt className="mt-2 text-sm leading-snug text-muted-foreground md:text-base">{s.label}</dt>
                <dd className="font-display text-[clamp(2.4rem,6vw,4rem)] font-bold leading-none tracking-[-0.03em] text-ink">{s.n}</dd>
              </div>
            ))}
          </dl>

          <ol className="mt-12 border-t border-ink/10 md:mt-16">
            {PROJECTS.map((p, i) => (
              <ProjectRow key={p.id} p={p} i={i} onPages={setOpen} />
            ))}
            {/* the open slot: invites the next project instead of showing a dummy row */}
            <li className={rowGrid}>
              <p aria-hidden="true" className={numClass + ' text-ink/30 max-md:hidden'}>{num(PROJECTS.length)}</p>
              <div className="theme-light grid aspect-[16/10] place-items-center rounded-2xl border border-folder/60 bg-note max-md:hidden">
                <img src={LOGO.mark} alt="" width="202" height="205" loading="lazy" className="h-auto w-24" />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink/60 md:text-4xl">Yours could be next.</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                  We’re taking on new projects. Tell us what you need and we’ll come back within 24 hours with a plan.
                </p>
                <Button asChild className="mt-5">
                  <Link to="/quote">
                    Start a project <ArrowRight />
                  </Link>
                </Button>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <Quotes />
      <CtaBand />
      <ProjectViewer project={open} onClose={() => setOpen(null)} />
    </div>
  );
}
