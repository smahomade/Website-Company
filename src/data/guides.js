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
];
