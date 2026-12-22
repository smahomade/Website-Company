/* The guides (/guides and /guides/<id>, pages/Guides.jsx and pages/Guide.jsx): plain answers to
   questions small business owners search for. Each section is a heading, then paragraphs (`p`)
   and an optional list (`list`, items as [bold start, rest]). General advice only: no prices,
   no figures we can't stand behind, no outcome claims. `updated` is shown and goes in the
   structured data, so change it when the text changes. */
export const GUIDES = [
  {
    id: 'what-decides-website-cost',
    updated: '2026-12-22',
    seoTitle: 'What Decides the Cost of a Small Business Website? — PixelFold',
    seoDescription:
      'Why website quotes for small businesses differ so much: pages, design, features, content and the costs that carry on after launch. Plus the questions to ask before you accept a quote.',
    title: 'What decides the cost of',
    accent: 'a small business website?',
    card: 'What decides the cost of a small business website?',
    intro:
      'Two quotes for “a website” can be far apart, and both can be fair. The difference is nearly always in what is being built and what happens after it goes live. This guide goes through what moves the price, so you can read a quote and know what you’re looking at.',
    sections: [
      {
        h: 'The five things that move the price',
        list: [
          ['Number of pages.', 'A single page that covers who you are, what you do and how to get in touch is a smaller job than six pages, and six is a smaller job than forty.'],
          ['How bespoke the design is.', 'A design drawn around your brand takes longer than a ready-made template with your logo dropped in.'],
          ['What the site has to do.', 'Showing information is the simple end. Booking, customer log-ins, taking payments or an editor so you can change pages yourself each add work.'],
          ['Who supplies the words and pictures.', 'If you bring the text and photos, the job is building. If they need writing, taking or sourcing, that’s extra time.'],
          ['What you’re starting from.', 'A redesign may mean moving existing pages across and keeping the addresses that already appear in search results.'],
        ],
      },
      {
        h: 'The costs that carry on after launch',
        p: ['The build is paid for once. A few things are not, and a quote should say who pays for each and how.'],
        list: [
          ['The domain.', 'Your web address is rented, usually by the year, and needs renewing.'],
          ['Hosting.', 'The site has to live on a server somewhere. Some builders include it in a monthly fee; with others you arrange your own.'],
          ['Changes.', 'New prices, new photos, a new page. Ask whether these are included, charged each time, or yours to do.'],
          ['Upkeep.', 'Sites built on platforms with plug-ins need updates to stay secure. Ask who does them.'],
        ],
      },
      {
        h: 'Three ways to get a website',
        list: [
          ['Build it yourself', 'on a site builder such as Wix or Squarespace. The lowest outlay, paid monthly, and you can change it whenever you like. The cost is your own time, and the design is limited to what the templates allow.'],
          ['A freelancer or small studio.', 'You deal with the person doing the work, and the site is designed for your business. Quotes vary with the scope, which is why the first conversation matters.'],
          ['A larger agency.', 'A team with separate designers, developers and project managers. It suits bigger projects, and the price reflects the number of people involved.'],
        ],
      },
      {
        h: 'Questions to ask before you accept a quote',
        list: [
          ['Who owns the site when it’s finished?', 'Do you get the files, and can you move it elsewhere?'],
          ['What exactly is included?', 'How many pages, how many rounds of changes, and who writes the content.'],
          ['What do I pay after launch?', 'Domain, hosting and changes, and whether there’s a contract or you can leave when you like.'],
          ['How long will it take?', 'And what it depends on from your side.'],
          ['Can I see sites you’ve built?', 'Live ones, for businesses like yours if possible.'],
        ],
      },
      {
        h: 'How PixelFold quotes',
        p: [
          'There’s no fixed price list. Every project is scoped and quoted individually after a free consultation, and the scope, timeline and quote are agreed in writing before any work starts.',
          'With a one-off build the site is yours, with all the files. On a managed plan we host it and handle changes, on a rolling monthly basis.',
        ],
        links: [
          ['/services', 'See what each package covers'],
          ['/quote', 'Ask for a quote'],
        ],
      },
    ],
  },
  {
    id: 'website-or-instagram',
    updated: '2026-12-22',
    seoTitle: 'Do I Need a Website If My Business Is on Instagram? — PixelFold',
    seoDescription:
      'What Instagram does well for a small business, where a website does a different job, and when a simple one-page site is enough to sit alongside your profile.',
    title: 'Do I need a website if my business is',
    accent: 'on Instagram?',
    card: 'Do I need a website if my business is on Instagram?',
    intro:
      'Plenty of small businesses run on Instagram alone, and for some that’s enough. The two do different jobs, though, so the useful question is which jobs your business needs doing.',
    sections: [
      {
        h: 'What Instagram does well',
        list: [
          ['Showing your work.', 'For hair, beauty, food, crafts and anything visual, a feed is a portfolio that updates itself as you post.'],
          ['Staying in front of people who already follow you.', 'Regulars see what’s new without having to look for it.'],
          ['Quick conversations.', 'Messages are an easy way for people to ask a question.'],
        ],
      },
      {
        h: 'Where a website does a different job',
        list: [
          ['The facts in one place.', 'Services, prices, opening hours, address and how to book are easy to lay out on a page, and awkward to dig out of a feed or a set of highlights.'],
          ['People who aren’t on Instagram.', 'Someone without an account may be asked to log in before they can look around your profile.'],
          ['Searches.', 'When someone searches for a kind of business in their area, search engines mostly list websites and business listings.'],
          ['It’s yours.', 'A profile sits on someone else’s platform, under their rules. A website on your own domain stays where it is.'],
          ['Your own address.', 'A domain name gives you something to put on a card, a van or a shop window.'],
        ],
      },
      {
        h: 'When Instagram on its own may be enough',
        p: [
          'If your customers all come by word of mouth and from followers, you’re as busy as you want to be, and there’s nothing people need to look up before contacting you, a website may not change much yet.',
        ],
      },
      {
        h: 'The middle ground: one page',
        p: [
          'A website doesn’t have to be big. A single page with who you are, what you offer, where you are and a contact form covers the jobs Instagram doesn’t, and your profile carries on doing what it’s good at.',
          'The two then point at each other: the link in your bio goes to the site, and the site links to your profile for the latest work.',
        ],
        links: [
          ['/services?package=starter#services', 'See the one-page Starter packages'],
          ['/portfolio', 'See sites we’ve built'],
        ],
      },
    ],
  },
  {
    id: 'wix-or-custom-website',
    updated: '2026-12-22',
    seoTitle: 'Wix or a Custom-Built Website for a Small Business? — PixelFold',
    seoDescription:
      'Site builders like Wix and Squarespace compared with a custom-built website: who makes the changes, who owns it, what each is good at, and how to choose for a small business.',
    title: 'Wix or a custom-built website:',
    accent: 'which suits a small business?',
    card: 'Wix or a custom-built website: which suits a small business?',
    intro:
      'Both can give you a good website. They differ in who does the work, who can change it afterwards and what you’re left holding, so the right one depends on how you want to run it.',
    sections: [
      {
        h: 'What a site builder gives you',
        p: ['Wix, Squarespace and similar services let you pick a template and fill it in yourself, for a monthly fee.'],
        list: [
          ['You can change it yourself.', 'Text, photos and pages are edited by dragging and dropping, with no code.'],
          ['Hosting is part of the fee.', 'There’s nothing separate to set up.'],
          ['The design starts from a template.', 'You can adjust it, within what the template and the builder allow.'],
          ['The site stays on that platform.', 'It can’t be lifted out and hosted somewhere else as it is, so moving later means rebuilding.'],
          ['Your time is the main cost.', 'Choosing a template, writing, arranging and fixing the phone layout is all yours to do.'],
        ],
      },
      {
        h: 'What a custom-built website gives you',
        p: ['A custom site is designed and coded for your business by someone else.'],
        list: [
          ['The design is drawn around your brand.', 'It isn’t limited to what a template offers.'],
          ['It can be yours outright.', 'With a one-off build you get the files and can host them where you like.'],
          ['Someone else does the work.', 'You give feedback; you don’t build.'],
          ['Changes usually need a developer.', 'Unless you know how to code or an editor is built in, updates go through whoever looks after the site.'],
        ],
      },
      {
        h: 'How to choose',
        list: [
          ['A builder suits you if', 'you’re comfortable doing it yourself, want to change things often on your own, and a template look is fine for now.'],
          ['A custom build suits you if', 'you’d rather hand the job over, want a design that’s yours, or need something a template doesn’t do.'],
          ['There’s a middle route.', 'A designer can also build or tidy up a site on Wix or WordPress, so it’s done for you and you can still edit it afterwards.'],
        ],
      },
      {
        h: 'Where PixelFold fits',
        p: [
          'We build custom sites, as one-off builds you own or on managed plans where we host the site and make the changes. We also work on existing sites, including ones on Wix and WordPress.',
        ],
        links: [
          ['/services', 'See the packages'],
          ['/services/website-redesign', 'Help with a site you already have'],
        ],
      },
    ],
  },
  {
    id: 'what-pages-does-a-website-need',
    updated: '2026-12-22',
    seoTitle: 'What Pages Does a Small Business Website Need? — PixelFold',
    seoDescription:
      'The pages a small business website needs, the ones worth adding, and how to tell whether one page is enough or you need several.',
    title: 'What pages does a small business',
    accent: 'website need?',
    card: 'What pages does a small business website need?',
    intro:
      'Fewer than most people expect. A visitor wants to know what you do, whether you’re right for them and how to reach you. Every page should help with one of those.',
    sections: [
      {
        h: 'The four most sites start with',
        list: [
          ['Home.', 'What you do, who it’s for and where you are, with a clear next step.'],
          ['Services.', 'What you offer, in enough detail to answer the obvious questions, with prices where you want them shown.'],
          ['About.', 'Who is behind the business, and how you work.'],
          ['Contact.', 'How to reach you, your address and opening hours if you have premises, and a map.'],
        ],
      },
      {
        h: 'Pages worth adding when they apply',
        list: [
          ['Gallery or portfolio.', 'If your work is visual, show it.'],
          ['Testimonials.', 'What customers have said, in their own words and with their permission.'],
          ['Booking.', 'If people book appointments or sessions, a page that takes them straight there.'],
          ['Questions.', 'The things you’re asked every week, answered once.'],
          ['A page per service.', 'When services are different enough that each needs its own explanation.'],
        ],
      },
      {
        h: 'The one people forget',
        p: [
          'If your site has a contact form or uses analytics, it collects personal information, and UK data protection law expects you to tell visitors what you collect and why. That’s a privacy page.',
        ],
      },
      {
        h: 'One page or several?',
        p: [
          'All of the above can be sections of a single page if there isn’t much to say under each. That suits freelancers, sole traders and new businesses.',
          'Several pages make sense when a section grows long enough that people would have to scroll past a lot to find what they came for.',
        ],
        links: [
          ['/services/one-page-websites', 'One-page websites'],
          ['/services?package=business#services', 'Business sites, 3–6 pages'],
        ],
      },
    ],
  },
  {
    id: 'how-long-does-a-website-take',
    updated: '2026-12-22',
    seoTitle: 'How Long Does It Take to Build a Small Business Website? — PixelFold',
    seoDescription:
      'How long a small business website takes to build, what the time goes on, and what you can do to keep a project moving.',
    title: 'How long does it take to build',
    accent: 'a small business website?',
    card: 'How long does it take to build a small business website?',
    intro:
      'For our projects, most land somewhere between 2–6 weeks on average. Where a project falls in that range has less to do with the building than with everything around it.',
    sections: [
      {
        h: 'Where the time goes',
        list: [
          ['The number of pages.', 'One page is quicker than six, and six is quicker than forty.'],
          ['Design rounds.', 'How many ideas are tried before one is right.'],
          ['Content.', 'Waiting for text and photos is the most common reason a project stalls.'],
          ['Changes mid-build.', 'New ideas are welcome, and each one adds time.'],
          ['Features.', 'Booking, log-ins or an editor take longer than pages that only show information.'],
        ],
      },
      {
        h: 'The four stages',
        list: [
          ['Consultation.', 'A conversation about the business, what you like and where you’re starting from.'],
          ['Design.', 'The layout is sketched and designed around your brand, and you see it before anything is coded.'],
          ['Build.', 'The site is built and tested on real devices, and you see progress as it happens.'],
          ['Launch.', 'Once it’s signed off, the site goes live and is handed over with an explanation of the domain, security and hosting.'],
        ],
        links: [['/how-it-works', 'How it works, step by step']],
      },
      {
        h: 'What keeps a project moving',
        list: [
          ['Have the content ready.', 'Even rough text and phone photos give the design something real to work with.'],
          ['Reply to feedback requests quickly.', 'The more responsive you are, the faster things move.'],
          ['Have one person decide.', 'Feedback from one voice is quicker to act on than feedback from several.'],
          ['Sort the domain early.', 'If you already own a web address, find the log-in before launch week.'],
        ],
      },
    ],
  },
];
