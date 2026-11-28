/** Content shown inside the HTML/CSS product mockups (hero app window) */
export type MockCard = {
  title: string;
  tag: string;
  due: string;
  who: string;
  urgent?: boolean;
  done?: boolean;
  comments?: number;
};

export const appMockup: {
  workspace: string;
  sidebar: { label: string; icon: string; count?: number }[];
  boards: { label: string; active?: boolean }[];
  board: string;
  tabs: string[];
  columns: { name: string; count: number; cards: MockCard[] }[];
  thread: { task: string; messages: { who: string; name: string; text: string }[] };
} = {
  workspace: 'Halden Studio',
  sidebar: [
    { label: 'Inbox', icon: 'inbox', count: 3 },
    { label: 'My tasks', icon: 'circle-check', count: 7 },
    { label: 'Timeline', icon: 'calendar-range' },
  ],
  boards: [
    { label: 'Website relaunch', active: true },
    { label: 'Q1 content plan' },
    { label: 'Mossfield retainer' },
    { label: 'Hiring: designer' },
  ],
  board: 'Website relaunch',
  tabs: ['Board', 'Timeline', 'Files'],
  columns: [
    {
      name: 'To do',
      count: 4,
      cards: [
        { title: 'Write copy for pricing page', tag: 'Copy', due: 'Dec 4', who: 'IC' },
        { title: 'Collect logos from 6 clients', tag: 'Assets', due: 'Dec 6', who: 'MO' },
      ],
    },
    {
      name: 'In progress',
      count: 3,
      cards: [
        { title: 'Homepage hero, round 2', tag: 'Design', due: 'Today', who: 'MO', urgent: true, comments: 5 },
        { title: 'Set up redirects from old URLs', tag: 'Dev', due: 'Dec 3', who: 'JW', comments: 2 },
      ],
    },
    {
      name: 'Review',
      count: 2,
      cards: [{ title: 'Case study: Okapi Print', tag: 'Copy', due: 'Dec 2', who: 'IC', comments: 8 }],
    },
    {
      name: 'Done',
      count: 12,
      cards: [{ title: 'Sitemap and page list approved', tag: 'Plan', due: 'Nov 26', who: 'DP', done: true }],
    },
  ],
  thread: {
    task: 'Homepage hero, round 2',
    messages: [
      { who: 'JW', name: 'Jonas', text: 'Can we keep the product shot above the fold on mobile?' },
      { who: 'MO', name: 'Maya', text: 'Yes, cropping it to the board only. New version by 3 pm.' },
    ],
  },
};

/** Content for the small mockups inside the bento feature cards */
export const featureMockups = {
  board: [
    { name: 'To do', cards: ['Pricing page copy', 'Client logos'] },
    { name: 'Doing', cards: ['Hero, round 2', 'Redirects'] },
    { name: 'Done', cards: ['Sitemap approved'] },
  ],
  timeline: {
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    today: 2, // index of "today" in days
    tasks: [
      { title: 'Hero, round 2', start: 0, span: 3, who: 'MO', late: false },
      { title: 'Pricing copy', start: 1, span: 2, who: 'IC', late: false },
      { title: 'Old URL redirects', start: 1, span: 2, who: 'JW', late: true },
      { title: 'QA on mobile', start: 3, span: 2, who: 'DP', late: false },
      { title: 'Launch', start: 4, span: 1, who: 'MO', late: false },
    ],
  },
  chat: [
    { who: 'IC', text: 'Pricing copy is in. Can someone check the FAQ tone?' },
    { who: 'DP', text: 'On it, will leave notes here by 4.' },
  ],
  files: [
    { name: 'Brief_relaunch_v3.pdf', size: '2.4 MB', kind: 'pdf' },
    { name: 'hero-mobile.png', size: '860 KB', kind: 'image' },
    { name: 'kickoff-call.mp4', size: '48 MB', kind: 'video' },
  ],
  phone: {
    title: 'Today',
    date: 'Wed, Dec 3',
    tasks: [
      { title: 'Review hero', done: false, due: '3:00 pm' },
      { title: 'Call Mossfield', done: true, due: '11:30 am' },
      { title: 'Invoice #214', done: false, due: '5:00 pm' },
    ],
  },
};
