import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Seo from '@/components/Seo.jsx';
import PageHeader from '@/components/site/PageHeader.jsx';
import TourFrame from '@/components/site/TourFrame.jsx';
import SectionHeading from '@/components/home/SectionHeading.jsx';
import CtaBand from '@/components/home/CtaBand.jsx';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { SECTORS } from '@/data/sectors.js';
import { PORTFOLIO } from '@/data/portfolio.js';
import { HERO_CARDS } from '@/data/heroCards.js';
import NotFound from './NotFound.jsx';

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/* Websites for one kind of business (/web-design/<id>): what such a site needs, the client
   project of that kind we built, the questions that kind of owner asks, and the other kinds.
   Content is in data/sectors.js. */
export default function Sector() {
  const { id } = useParams();
  const s = SECTORS.find((x) => x.id === id);
  const p = s && PORTFOLIO.find((x) => x.id === s.project);
  if (!s || !p) return <NotFound />;
  const cs = p.caseStudy;
  const card = HERO_CARDS.find((c) => c.name === p.title);
  const others = SECTORS.filter((x) => x !== s);
  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }).replace(/</g, '\\u003c');

  return (
    <div className="leading-normal">
      <Seo title={s.seoTitle} description={s.seoDescription} path={'/web-design/' + s.id} />
      <PageHeader
        title={s.title}
        accent={s.accent}
        sub={s.sub}
        aside={card && <TourFrame name={p.title} url={card.url} still={card.tourPoster || card.img} tour={card.tour} eager />}
      >
        <Button asChild size="lg">
          <Link to="/quote">
            Get a free quote <ArrowRight />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to={'/portfolio/' + p.id}>See the {p.title} site</Link>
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

      <section className="bg-espresso py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading tone="dark" title={'What we built for ' + p.title} sub={s.builtIntro} />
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
            {cs.built.map((b) => (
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

      <section className="bg-background pb-8">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-ink">We also build websites for</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.id}>
                <Button asChild variant="outline">
                  <Link to={'/web-design/' + o.id}>
                    {o.short} <ArrowRight />
                  </Link>
                </Button>
              </li>
            ))}
            <li>
              <Button asChild variant="ghost">
                <Link to="/services">Any other small business</Link>
              </Button>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
