/* The "websites for <kind of business>" pages (/web-design/<id>, pages/Sector.jsx). Each one is
   built on a client project of that kind (`project` is its id in portfolio.js), so everything
   said about past work is something that was actually built. `needs` is general advice about
   what that kind of site should cover; `faqs` answer from the packages (data/services.js) and
   the case study, nothing else. No prices and no outcome claims. */
export const SECTORS = [
  {
    id: 'hair-and-beauty-salons',
    project: 'top-one-salon',
    name: 'hair and beauty salons',
    short: 'Salons',
    seoTitle: 'Web Design for Hair and Beauty Salons in London — PixelFold',
    seoDescription:
      'Websites for hair and beauty salons in London: services and prices, booking, your team and your work, designed around your salon. See the site we built for Top One Salon in Richmond.',
    title: 'Websites for',
    accent: 'hair and beauty salons.',
    sub: 'A salon website has a few jobs: show the work, list the services and prices, and get people to the booking page. We design and build them for salons in London and across the UK.',
    needsTitle: 'What a salon website needs to cover',
    needsSub: 'These are the things people look for before they book. The first conversation is about which of them matter for your salon.',
    needs: [
      { t: 'Services and prices', d: 'Hair, beauty and treatments set out clearly, with prices where you want them shown, so people aren’t left guessing.' },
      { t: 'Booking', d: 'A clear way to book from every page. If you already use a booking system, the site hands straight over to it.' },
      { t: 'Your work', d: 'Collections and galleries that show the cuts, colour and treatments you’re known for.' },
      { t: 'Your team', d: 'Who the stylists and therapists are, and what each of them does.' },
      { t: 'Offers and news', d: 'A place for current offers, and careers if you’re hiring.' },
      { t: 'Where you are', d: 'Address, opening hours, a map, and how to get in touch.' },
    ],
    builtIntro: 'Top One has been Richmond’s hair and beauty salon since 2005. We built their site from scratch.',
    faqs: [
      {
        q: 'Can customers book through the website?',
        a: 'Yes. If you already use a booking system, the site hands over to it from every page, which is how Top One Salon’s site works. If you don’t have one yet, we talk through the options on the first call.',
      },
      {
        q: 'Can we change prices and offers ourselves?',
        a: 'On a custom build we can add an editor so you can update your own pages, as we did for Top One. On the managed plans, minor text and image updates are included and handled within 48 hours.',
      },
      {
        q: 'We already have a website. Do we have to start again?',
        a: 'Not always. Bring the link and we’ll look at what’s working and what isn’t, and tell you whether to fix it or start over before any work begins. For Top One, we re-created the pages that already existed for search alongside the new ones.',
      },
      {
        q: 'How many pages does a salon site need?',
        a: 'It depends on how much you offer. A one-page Starter site covers services, prices, a map and a contact form. A Business site has 3–6 pages. Top One’s custom build has 24 core pages and 40+ in all.',
      },
      {
        q: 'How long does it take, and what does it cost?',
        a: 'On average, most projects land somewhere between 2–6 weeks. There’s no fixed price list: every project is scoped and quoted individually after a free consultation.',
      },
    ],
  },
  {
    id: 'tutors-and-academies',
    project: 'raza-academy',
    name: 'tutors and academies',
    short: 'Tutors and academies',
    seoTitle: 'Web Design for Tutors and Academies in London — PixelFold',
    seoDescription:
      'Websites for tutors, tuition centres and academies in London: courses set out clearly and an easy way for parents to sign up. See the redesign we built for Raza Academy in Hounslow.',
    title: 'Websites for',
    accent: 'tutors and academies.',
    sub: 'Parents want to see what you teach, who it’s for and how to sign up. We design and build websites for tutors, tuition centres and academies in London and across the UK.',
    needsTitle: 'What a tuition website needs to cover',
    needsSub: 'These are the things parents look for before they get in touch. The first conversation is about which of them matter for you.',
    needs: [
      { t: 'Courses and subjects', d: 'What you teach, for which ages and levels, set out so a parent can find their child’s course quickly.' },
      { t: 'Signing up', d: 'A registration or enquiry page that can be reached from anywhere on the site.' },
      { t: 'How you teach', d: 'Class sizes, in person or online, home-schooling support, and what a typical week looks like.' },
      { t: 'About you', d: 'Who the teachers are and what your approach is.' },
      { t: 'Times and location', d: 'When classes run, where they are, and a map.' },
      { t: 'Contact', d: 'A simple way to ask a question before committing.' },
    ],
    builtIntro: 'Raza Academy offers tuition in maths and Islamic studies, plus home-schooling, from Hounslow. We redesigned their whole site.',
    faqs: [
      {
        q: 'Can parents register through the website?',
        a: 'Yes. Raza Academy’s site has a registration page that parents can reach from anywhere on the site. What yours asks for is agreed in the first conversation.',
      },
      {
        q: 'We already have a website. Can you redesign it?',
        a: 'Yes. Raza Academy was a full redesign of all eight pages, and you can compare every page before and after in the case study. Bring your link and we’ll tell you whether to fix what you have or start over before any work begins.',
      },
      {
        q: 'I’m a single tutor. Do I need a full website?',
        a: 'Often a one-page Starter site is enough: who you are, what you teach, where, and a contact form. A Business site with 3–6 pages suits a centre with several courses.',
      },
      {
        q: 'Can we update term dates and timetables?',
        a: 'On the managed plans, minor text and image updates are included and handled within 48 hours. With a one-off build the site is handed over to you, and further work can be quoted separately.',
      },
      {
        q: 'How long does it take, and what does it cost?',
        a: 'On average, most projects land somewhere between 2–6 weeks. There’s no fixed price list: every project is scoped and quoted individually after a free consultation.',
      },
    ],
  },
  {
    id: 'therapists-and-clinics',
    project: 'change-work-therapies',
    name: 'therapists and clinics',
    short: 'Therapists and clinics',
    seoTitle: 'Web Design for Therapists and Clinics in London — PixelFold',
    seoDescription:
      'Websites for therapists, counsellors and clinics in London: treatments explained clearly, a calm design and simple session booking. See the site we built for Change Work Therapies.',
    title: 'Websites for',
    accent: 'therapists and clinics.',
    sub: 'People looking for a therapist want to feel at ease before they get in touch. We design and build websites for therapists, counsellors and clinics in London and across the UK.',
    needsTitle: 'What a therapy website needs to cover',
    needsSub: 'These are the things people look for before they book a first session. The first conversation is about which of them matter for your practice.',
    needs: [
      { t: 'What you treat', d: 'Your treatments and who they’re for, explained in plain language.' },
      { t: 'About you', d: 'Your training, your approach and what a first session is like.' },
      { t: 'Booking a session', d: 'A simple way to book, in person or online.' },
      { t: 'The clinic', d: 'Where you practise, how to get there, and what to expect on arrival.' },
      { t: 'Testimonials', d: 'What clients have said, in their own words and with their permission.' },
      { t: 'Contact', d: 'A quiet way to ask a question first.' },
    ],
    builtIntro: 'Change Work Therapies is a therapy practice. We built their seven-page site around putting visitors at ease.',
    faqs: [
      {
        q: 'Can clients book sessions online?',
        a: 'Yes. The site we built for Change Work Therapies has online session booking. How yours works is agreed in the first conversation.',
      },
      {
        q: 'Can the site show client testimonials?',
        a: 'Yes. Change Work Therapies has them on a page of their own. They need to be your clients’ own words, used with their permission.',
      },
      {
        q: 'I’m just starting out. Do I need a big website?',
        a: 'No. A one-page Starter site covers who you are, what you offer, where you practise and a contact form. A Business site with 3–6 pages suits a practice with several treatments.',
      },
      {
        q: 'Who looks after the site once it’s live?',
        a: 'That’s your choice. With a one-off build the site is yours, with all the files. On a managed plan we host it and handle minor updates within 48 hours.',
      },
      {
        q: 'How long does it take, and what does it cost?',
        a: 'On average, most projects land somewhere between 2–6 weeks. There’s no fixed price list: every project is scoped and quoted individually after a free consultation.',
      },
    ],
  },
];
