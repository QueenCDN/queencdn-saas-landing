/** Texts for inner pages: /demo, /start, /changelog, /thanks, 404 */
export const demoPage = {
  meta: {
    title: 'Book a demo',
    description:
      'Book a 30-minute Flowmate demo. We set up a board with your real projects, show the timeline and chat, and answer questions about pricing, import and security.',
  },
  label: 'Book a demo',
  title: 'See Flowmate on your own projects.',
  intro: 'A 30-minute video call with someone from our team, not a sales script. Bring one real project and we’ll set it up together.',
  agenda: [
    { time: '00:00', text: 'Your team and how you plan work today' },
    { time: '00:10', text: 'Live setup of a board with one of your projects' },
    { time: '00:20', text: 'Timeline, task threads and the mobile app' },
    { time: '00:25', text: 'Pricing, import and security questions' },
  ],
  quote: { text: 'The demo was basically our first planning session. We kept the board.', name: 'Daniel Park, Tidewater Co.' },
  form: {
    title: 'Pick a time that works',
    teamSizes: ['1–5 people', '6–15 people', '16–50 people', '51+ people'],
    submit: 'Request a demo',
    note: 'We reply within one business day with 3 time slots.',
  },
  success: {
    title: 'Request received.',
    text: 'Thanks! We’ll email you within one business day with three time slots for the call. Meanwhile, you can start a free workspace and look around.',
    primary: { label: 'Start free', href: '/start' },
    secondary: { label: 'Back to home', href: '/' },
  },
};

export const startPage = {
  meta: {
    title: 'Start free',
    description:
      'Create a free Flowmate workspace for your team in two minutes. Free for up to 5 people, no credit card. Boards, deadlines and team chat in one calm place.',
  },
  label: 'Start free',
  title: 'Create your workspace.',
  intro: 'Free for teams up to 5. No credit card, no trial clock. Upgrade only when you need to.',
  form: {
    submit: 'Create workspace',
    emailHint: 'We’ll send a sign-in link here.',
    teamPlaceholder: 'e.g. Halden Studio',
    terms: 'By continuing you agree to the Terms and Privacy Policy.',
  },
  preview: {
    label: 'Preview',
    fallbackName: 'Your team',
    board: 'First week',
    columns: ['To do', 'In progress', 'Done'],
    tasks: ['Invite teammates', 'Import tasks from CSV', 'Plan Monday'],
  },
  perks: ['Unlimited tasks', '3 boards', 'iOS and Android apps'],
  demoLink: { text: 'Bigger team or special needs?', label: 'Book a demo', href: '/demo' },
  success: {
    title: 'Check your inbox.',
    text: 'We sent a sign-in link to your email. Open it on this device to finish setting up your workspace. The link works for 30 minutes.',
    secondary: { label: 'Back to home', href: '/' },
  },
};

export const changelogPage = {
  meta: {
    title: 'Changelog',
    description:
      'What’s new in Flowmate: recurring tasks, weekly digests, a faster timeline, guest access for clients and more. Product updates from the team, newest first.',
  },
  label: 'Changelog',
  title: 'What’s new in Flowmate.',
  intro: 'We ship small improvements every week and bigger features about once a month. Here’s everything worth knowing.',
  cta: { text: 'Want to try the latest version?', label: 'Start free', href: '/start' },
};

export const notFoundPage = {
  meta: { title: 'Page not found', description: 'This page does not exist. Go back to the Flowmate home page, see pricing or read the changelog.' },
  code: '404',
  title: 'This page was moved to Done.',
  text: 'Or it never existed. Either way, here are a few places that definitely do.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Book a demo', href: '/demo' },
  ],
};

export const thanksPage = {
  meta: { title: 'Thank you', description: 'Your request has been sent to the Flowmate team. We will get back to you within one business day.' },
  title: 'Thanks, it’s on our board.',
  text: 'We received your request and will reply within one business day.',
  link: { label: 'Back to home', href: '/' },
};
