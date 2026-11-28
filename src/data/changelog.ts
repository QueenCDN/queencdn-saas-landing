/** Product updates, newest first */
export type ChangelogEntry = {
  date: string; // ISO date
  version: string;
  title: string;
  tag: 'New' | 'Improved' | 'Fixed';
  summary: string;
  items: string[];
};

export const changelog: ChangelogEntry[] = [
  {
    date: '2026-11-18',
    version: '2.6',
    title: 'Recurring tasks and weekly digests',
    tag: 'New',
    summary: 'Repeat any task on a schedule and get one calm summary of the week every Friday.',
    items: [
      'Repeat tasks daily, weekly, monthly or on custom days',
      'Friday digest email with shipped, slipped and upcoming tasks',
      'Digest time and timezone can be set per member',
    ],
  },
  {
    date: '2026-10-29',
    version: '2.5',
    title: 'Timeline view, rebuilt',
    tag: 'Improved',
    summary: 'The timeline is now twice as fast on large boards and shows workload per person.',
    items: [
      'Drag to change due dates directly on the timeline',
      'Workload bar shows who has too much this week',
      'Boards with 2,000+ tasks load in under a second',
    ],
  },
  {
    date: '2026-10-07',
    version: '2.4',
    title: 'Guest access for clients',
    tag: 'New',
    summary: 'Share a single board with clients or freelancers without giving them the whole workspace.',
    items: ['Invite guests by email to selected boards', 'Guests can comment and upload files', 'Guests are free on Business'],
  },
  {
    date: '2026-09-16',
    version: '2.3.2',
    title: 'Faster mobile sync',
    tag: 'Fixed',
    summary: 'Offline changes on mobile now sync reliably after long periods without a connection.',
    items: [
      'Fixed duplicate tasks after reconnecting on Android',
      'Attachments over 20 MB no longer stall the sync queue',
      'Push notifications respect quiet hours on iOS',
    ],
  },
  {
    date: '2026-08-27',
    version: '2.3',
    title: 'CSV import with column mapping',
    tag: 'Improved',
    summary: 'Move from spreadsheets in minutes: map any column to owners, due dates, labels or custom fields.',
    items: ['Preview the first 20 rows before importing', 'Auto-detects dates in 14 formats', 'Undo an import within 24 hours'],
  },
];
