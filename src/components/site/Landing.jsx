import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Seo from '@/components/Seo.jsx';
import BreadcrumbSchema from '@/components/BreadcrumbSchema.jsx';
import PageHeader from '@/components/site/PageHeader.jsx';
import TourFrame from '@/components/site/TourFrame.jsx';
import BeforeAfter from '@/components/site/BeforeAfter.jsx';
import SectionHeading from '@/components/home/SectionHeading.jsx';
import CtaBand from '@/components/home/CtaBand.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { PORTFOLIO } from '@/data/portfolio.js';
import { HERO_CARDS } from '@/data/heroCards.js';

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/* The picture beside the heading: the first project's tour, or (compare) its home page before
   and after */
function HeaderPicture({ p, compare }) {
  if (compare) return <BeforeAfter before={compare.before} after={compare.after} label={p.title + ' home page'} caption={p.title + ', before and after.'} eager />;
  const card = HERO_CARDS.find((c) => c.name === p.title);
  return card ? <TourFrame name={p.title} url={card.url} still={card.tourPoster || card.img} tour={card.tour} eager /> : null;
}

/* One landing page: websites for a kind of business, an area or a service (data/sectors.js and
   data/landings.js). What such a site needs, the client work behind it (one project in full, or
   several as cards), that page's questions, and links to the pages beside it. `path` is its
   address; `related` is { title, links: [[to, label]] }; `parent` is the
   [name, path] of the page above it, if there is one. */
export default function Landing({ page: s, path, related, parent }) {
  const projects = (s.projects || []).map((id) => PORTFOLIO.find((x) => x.id === id)).filter(Boolean);
  const p = projects[0];
  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }).replace(/</g, '\\u003c');

  return (
    <div className="leading-normal">
      <Seo title={s.seoTitle} description={s.seoDescription} path={path} />
      <BreadcrumbSchema trail={[...(parent ? [parent] : []), [s.short, path]]} />
      <PageHeader title={s.title} accent={s.accent} sub={s.sub} aside={p && <HeaderPicture p={p} compare={s.compare} />}>
        <Button asChild size="lg">
          <Link to="/quote">
            Get a free quote <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          {p ? <Link to={'/portfolio/' + p.id}>See the {p.title} site</Link> : <Link to="/services">See the packages</Link>}
        </Button>
      </PageHeader>

      <section className="bg-background pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading title={s.needsTitle} sub={s.needsSub} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.needs.map((n) => (
              <li key={n.t} className="rounded-[22px] border border-ink/10 bg-card p-6">
                <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-ink">{n.t}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{n.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {projects.length === 1 && (
        <section className="bg-espresso py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading tone="dark" title={s.builtTitle || 'What we built for ' + p.title} sub={s.builtIntro} />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to={'/portfolio/' + p.id}>
                    Read the case study <ArrowRight />
                  </Link>
                </Button>
                {p.liveUrl && (
                  <Button asChild variant="outline-light">
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                      Visit {host(p.liveUrl)} <ArrowUpRight />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </Button>
                )}
              </div>
            </div>
            <ul className="space-y-4 rounded-[28px] border border-cream/10 bg-[#24211d] p-7 md:p-9">
              {p.caseStudy.built.map((b) => (
                <li key={b} className="flex items-start gap-3 text-lg leading-relaxed text-cream/85">
                  <span className="theme-light mt-1.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-ink">
                    <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {projects.length > 1 && (
        <section className="bg-espresso py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <SectionHeading tone="dark" title={s.builtTitle} sub={s.builtIntro} />
            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {projects.map((x) => (
                <li key={x.id}>
                  <Link
                    to={'/portfolio/' + x.id}
                    className="group flex h-full flex-col rounded-[28px] border border-cream/10 bg-[#24211d] p-7 outline-none transition-colors hover:border-cream/30 focus-visible:ring-[3px] focus-visible:ring-ring/45 md:p-9"
                  >
                    <p className="text-sm font-semibold text-cream/60">{x.industry} · {x.caseStudy.pages}</p>
                    <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-cream">{x.title}</h3>
                    <p className="mt-3 flex-1 text-lg leading-relaxed text-cream/70">{x.caseStudy.summary}</p>
                    <p className="mt-6 inline-flex items-center gap-1.5 font-display font-semibold text-orange-soft">
                      See it before and after
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              title="Questions,"
              accent="answered."
              sub="The four steps are the same for every project: a conversation, a design you see first, the build, and a handover."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link to="/how-it-works">How it works</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link to="/services">See the packages</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[28px] border border-ink/10 bg-card px-6 py-2 md:px-8">
            <Accordion type="single" collapsible defaultValue="faq-0">
              {s.faqs.map((f, i) => (
                <AccordionItem key={f.q} value={'faq-' + i}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>
                    <p>{f.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      </section>

      {related && related.links.length > 0 && (
        <section className="bg-background pb-8">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">{related.title}</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {related.links.map(([to, label]) => (
                <li key={to}>
                  <Button asChild variant="outline">
                    <Link to={to}>
                      {label} <ArrowRight />
                    </Link>
                  </Button>
                </li>
              ))}
              <li>
                <Button asChild variant="ghost">
                  <Link to="/services">All packages</Link>
                </Button>
              </li>
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </div>
  );
}
