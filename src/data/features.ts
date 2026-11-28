/**
 * Features for the bento grid.
 * `size` controls the cell span in the grid, `visual` picks the mini product mockup inside the card.
 */
export type Feature = {
  id: string;
  icon: 'kanban' | 'calendar-clock' | 'messages-square' | 'folder-open' | 'smartphone' | 'plug' | 'repeat' | 'bell';
  title: string;
  text: string;
  size: 'wide' | 'tall' | 'small' | 'medium'; // medium = full row on tablet, one cell on desktop
  visual?: 'board' | 'timeline' | 'chat' | 'files' | 'phone' | 'integrations';
};

export const features: Feature[] = [
  {
    id: 'boards',
    icon: 'kanban',
    title: 'Boards that stay readable',
    text: 'Drag tasks between columns, group by owner or priority, and collapse what’s done. Twelve people on one board still feels light.',
    size: 'wide',
    visual: 'board',
  },
  {
    id: 'deadlines',
    icon: 'calendar-clock',
    title: 'Deadlines you can see coming',
    text: 'A timeline view shows what’s due this week and what’s slipping, before the Friday surprise.',
    size: 'tall',
    visual: 'timeline',
  },
  {
    id: 'chat',
    icon: 'messages-square',
    title: 'Chat next to the task',
    text: 'Every task has its own thread. Decisions stay with the work, not lost in a channel from last Tuesday.',
    size: 'small',
    visual: 'chat',
  },
  {
    id: 'files',
    icon: 'folder-open',
    title: 'Files in context',
    text: 'Drop briefs, mockups and invoices straight onto a task. Previews for PDF, images and video.',
    size: 'small',
    visual: 'files',
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Mobile app for iOS and Android',
    text: 'Check today’s tasks, reply in threads and move cards from your phone. Works offline and syncs when you’re back.',
    size: 'medium',
    visual: 'phone',
  },
  {
    id: 'integrations',
    icon: 'plug',
    title: 'Plays well with your stack',
    text: 'Connect your calendar, email, Git repos and storage in two clicks. Webhooks and an open API for the rest.',
    size: 'wide',
    visual: 'integrations',
  },
  {
    id: 'recurring',
    icon: 'repeat',
    title: 'Recurring tasks',
    text: 'Weekly reports, monthly invoices, Monday planning. Set it once and Flowmate creates the task on time.',
    size: 'small',
  },
  {
    id: 'digest',
    icon: 'bell',
    title: 'Quiet notifications',
    text: 'One morning digest instead of fifty pings. Mentions and due dates still reach you right away.',
    size: 'small',
  },
];
