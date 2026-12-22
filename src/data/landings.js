import { SECTORS } from './sectors.js';

/* More pages in the same shape as data/sectors.js (components/site/Landing.jsx draws them all):
   one per area we have a client in (/web-design/<id>) and one per service people search for by
   name (/services/<id>). `projects` are ids in portfolio.js: the first is pictured in the header,
   and with `compare` ({ before, after } pictures) the header shows that instead of its tour. Everything said
   about past work is in a case study; everything said about packages is in data/services.js.
   No prices, no outcome claims, and only places a client is really in. */

const COST = {
  q: 'How long does it take, and what does it cost?',
  a: 'On average, most projects land somewhere between 2–6 weeks. There’s no fixed price list: every project is scoped and quoted individually after a free consultation.',
};

const localNeeds = (place) => [
  { t: 'Where you are', d: 'Your address, a map and your opening hours, easy to find from any page.' },
  { t: 'What you do', d: 'Your services set out clearly, with prices where you want them shown.' },
  { t: 'A way to get in touch', d: 'A phone link, WhatsApp, a contact form or booking, whichever your customers use.' },
  { t: 'Your own photos', d: 'Your premises, your work and your team, so people in ' + place + ' recognise you.' },
  { t: 'Built for phones first', d: 'People often look up a local business on their phone, so every layout starts there.' },
  { t: 'What customers say', d: 'Testimonials in your customers’ own words, used with their permission.' },
];

export const LOCATIONS = [
  {
    id: 'richmond',
    short: 'Richmond',
    projects: ['top-one-salon'],
    seoTitle: 'Web Design in Richmond, London — PixelFold',
    seoDescription:
      'Websites for small businesses in Richmond, designed and built by PixelFold. See the site we built for Top One Salon, Richmond’s hair and beauty salon since 2005.',
    title: 'Web design for',
    accent: 'Richmond businesses.',
    sub: 'We built the website for Top One Salon in Richmond. PixelFold designs and builds websites for small businesses in Richmond and across London.',
    needsTitle: 'What a local business website needs to cover',
    needsSub: 'These are the things people nearby look for before they visit or get in touch. The first conversation is about which of them matter for you.',
    needs: localNeeds('Richmond'),
    builtIntro: 'Top One has been Richmond’s hair and beauty salon since 2005. We built their site from scratch.',
    faqs: [
      {
        q: 'Are you based in Richmond?',
        a: 'PixelFold is based in London and works with small businesses across the city and the rest of the UK. In Richmond we built the website for Top One Salon.',
      },
      {
        q: 'Do we need to meet in person?',
        a: 'No. Projects run over WhatsApp, calls and email, whichever suits you, and you see the design before anything is built.',
      },
      {
        q: 'What kinds of business do you build for?',
        a: 'Any small business. So far that’s a hair and beauty salon, a tuition academy and a therapy practice, and each has a case study you can read.',
      },
      {
        q: 'We already have a website. Do we have to start again?',
        a: 'Not always. Bring the link and we’ll look at what’s working and what isn’t, and tell you whether to fix it or start over before any work begins.',
      },
      COST,
    ],
  },
  {
    id: 'hounslow',
    short: 'Hounslow',
    projects: ['raza-academy'],
    seoTitle: 'Web Design in Hounslow, London — PixelFold',
    seoDescription:
      'Websites for small businesses in Hounslow, designed and built by PixelFold. See the eight-page redesign we built for Raza Academy, with every page before and after.',
    title: 'Web design for',
    accent: 'Hounslow businesses.',
    sub: 'We redesigned the website for Raza Academy in Hounslow. PixelFold designs and builds websites for small businesses in Hounslow and across London.',
    needsTitle: 'What a local business website needs to cover',
    needsSub: 'These are the things people nearby look for before they visit or get in touch. The first conversation is about which of them matter for you.',
    needs: localNeeds('Hounslow'),
    builtIntro: 'Raza Academy offers tuition in maths and Islamic studies, plus home-schooling, from Hounslow. We redesigned their whole site.',
    faqs: [
      {
        q: 'Are you based in Hounslow?',
        a: 'PixelFold is based in London and works with small businesses across the city and the rest of the UK. In Hounslow we redesigned the website for Raza Academy.',
      },
      {
        q: 'Do we need to meet in person?',
        a: 'No. Projects run over WhatsApp, calls and email, whichever suits you, and you see the design before anything is built.',
      },
      {
        q: 'Can we see the Raza Academy site before and after?',
        a: 'Yes. The case study shows each page of the old site next to the new one, and the new site is live at razaacademy.co.uk.',
      },
      {
        q: 'What kinds of business do you build for?',
        a: 'Any small business. So far that’s a tuition academy, a hair and beauty salon and a therapy practice, and each has a case study you can read.',
      },
      COST,
    ],
  },
];

export const SERVICE_PAGES = [
  {
    id: 'website-redesign',
    short: 'Website redesign',
    projects: ['raza-academy', 'top-one-salon'],
    /* small copies of the first project's home page, cropped to the top (the full screenshots are several MB) */
    compare: { before: '/images/case-studies/raza-academy-before-1000.webp', after: '/images/case-studies/raza-academy-1-1000.webp' },
    seoTitle: 'Website Redesign for Small Businesses in London — PixelFold',
    seoDescription:
      'Website redesign for small businesses: a new look, layouts that work on phones, and the pages you already have in search kept in place. See two client sites before and after.',
    title: 'Website redesign for',
    accent: 'small businesses.',
    sub: 'If your site looks dated, is awkward on a phone or no longer says what you do, we can rebuild it. Drag the handle to see Raza Academy’s home page before and after.',
    needsTitle: 'What a redesign looks at',
    needsSub: 'It starts with a free review of the site you have, before any work is agreed.',
    needs: [
      { t: 'What’s already working', d: 'The pages and wording that do their job stay. A redesign doesn’t have to mean throwing everything out.' },
      { t: 'Look and layout', d: 'A design drawn around your brand, with a clearer route to the things visitors come for.' },
      { t: 'Phones', d: 'Every page laid out for a phone first, then tablets and desktops.' },
      { t: 'Pages already in search', d: 'Existing pages and their addresses can be kept or re-created, so links to them still work.' },
      { t: 'The words', d: 'Text trimmed, updated or rewritten with you where it no longer fits the business.' },
      { t: 'Where it lives', d: 'If you already have a domain and hosting, we work with what you’ve got.' },
    ],
    builtTitle: 'Two redesigns, before and after',
    builtIntro: 'Both case studies show the old site next to the new one, page by page.',
    faqs: [
      {
        q: 'Should we fix the site we have or start again?',
        a: 'Bring the link. We’ll look at what’s working and what isn’t, and tell you whether to fix it or start over before any work begins.',
      },
      {
        q: 'Will a redesign affect where we appear in Google?',
        a: 'A redesign can keep the pages and addresses that already appear in search. For Top One Salon we re-created their existing search pages alongside the new ones. Rankings are Google’s decision, so nobody can promise them.',
      },
      {
        q: 'Our site is on Wix or WordPress. Can you work with it?',
        a: 'Yes. We work with most platforms. On Wix or WordPress you can carry on making your own changes afterwards, because they’re drag-and-drop.',
      },
      {
        q: 'Can you just fix a few things instead?',
        a: 'Yes. Fixes, layout changes, speed and mobile improvements and content updates are all things we take on for existing sites.',
      },
      {
        q: 'How long does it take, and what does it cost?',
        a: 'On average, most projects land somewhere between 2–6 weeks. Pricing is quoted after a free review of your current site.',
      },
    ],
  },
  {
    id: 'one-page-websites',
    short: 'One-page websites',
    projects: [],
    seoTitle: 'One-Page Websites for Small Businesses — PixelFold',
    seoDescription:
      'One-page websites for freelancers, sole traders and new businesses: who you are, what you do, where you are and a contact form, on a single page designed around your brand.',
    title: 'One-page websites for',
    accent: 'small businesses.',
    sub: 'A single page that covers who you are, what you do, where you are and how to get in touch. It’s our Starter package: the smallest site we build.',
    needsTitle: 'What goes on the page',
    needsSub: 'It suits freelancers, sole traders and new businesses. The sections are agreed in the first conversation.',
    needs: [
      { t: 'Who you are', d: 'A clear opening that says what the business does and who it’s for.' },
      { t: 'What you offer', d: 'Your services, with prices where you want them shown.' },
      { t: 'A contact form', d: 'Enquiries sent to you from the page.' },
      { t: 'A map', d: 'A Google Maps embed, so people can find you.' },
      { t: 'Mobile-friendly design', d: 'Laid out for phones first, then tablets and desktops.' },
      { t: 'The basics for search', d: 'A page title, description and headings set up properly.' },
    ],
    faqs: [
      {
        q: 'Is one page enough for a business?',
        a: 'For many it is. If there’s nothing people need beyond who you are, what you offer, where you are and how to reach you, one page covers it. A Business site has 3–6 pages for when there’s more to say.',
      },
      {
        q: 'Can it grow later?',
        a: 'Yes. Further work can be quoted separately once the site is live.',
      },
      {
        q: 'Who hosts it?',
        a: 'That’s your choice. With the Starter Build the finished site is handed over and you arrange your own hosting and domain. With Starter Managed we host it, set up the domain and handle minor updates within 48 hours.',
      },
      {
        q: 'Do I own it?',
        a: 'Yes. With a one-off build the site is entirely yours, with all the files. On a managed plan we look after it for you, and you can leave at any time.',
      },
      COST,
    ],
  },
  {
    id: 'hosting-and-care-plans',
    short: 'Hosting and care plans',
    projects: [],
    seoTitle: 'Website Hosting and Care Plans for Small Businesses — PixelFold',
    seoDescription:
      'Managed website plans from PixelFold: hosting included, domain set-up handled and changes turned around within 48 hours, on a rolling monthly basis.',
    title: 'Website hosting and',
    accent: 'care plans.',
    sub: 'On a managed plan we host your site, set up the domain and make changes for you, on a rolling monthly basis.',
    needsTitle: 'What the managed plans cover',
    needsSub: 'There are three levels, Managed, Priority and Pro, for both one-page and multi-page sites.',
    needs: [
      { t: 'Hosting', d: 'Included in every managed plan, so there’s no separate account for you to run.' },
      { t: 'Your domain', d: 'Set-up handled for you. If you already have one, we work with it.' },
      { t: 'Minor updates', d: 'Text and image changes on request, handled within 48 hours.' },
      { t: 'Bigger changes', d: 'On Priority and Pro, major and minor changes are turned around in under 48 hours.' },
      { t: 'Monitoring', d: 'Security and uptime monitoring on the site.' },
      { t: 'Rolling monthly', d: 'No long contract. You can cancel at any time.' },
    ],
    faqs: [
      {
        q: 'What’s the difference between Managed, Priority and Pro?',
        a: 'Managed covers hosting, the domain and minor text and image updates within 48 hours. Priority adds major changes, also in under 48 hours, and a priority support queue. Pro adds log-in and sign-up features for your customers.',
      },
      {
        q: 'What counts as a minor change?',
        a: 'Text and image updates. New pages and structural redesigns aren’t part of the Managed level. Priority covers major changes as well, and anything beyond a plan can be quoted separately.',
      },
      {
        q: 'When does the 48 hours start?',
        a: 'It runs during UK business hours. A request sent at the weekend counts from the next working day.',
      },
      {
        q: 'Can I leave?',
        a: 'Yes. The plans are rolling monthly and you can leave at any time with no penalty.',
      },
      {
        q: 'Do you look after sites you didn’t build?',
        a: 'Ongoing maintenance is available for existing sites. It’s quoted after a free review of the site.',
      },
    ],
  },
];

/* Link lists for the footer, the home page and the guides page: [address, label] */
export const SECTOR_LINKS = SECTORS.map((s) => ['/web-design/' + s.id, s.short]);
export const LOCATION_LINKS = LOCATIONS.map((l) => ['/web-design/' + l.id, l.short]);
export const SERVICE_LINKS = SERVICE_PAGES.map((s) => ['/services/' + s.id, s.short]);
