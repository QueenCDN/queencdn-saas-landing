/**
 * Integrations. Shown by category, without real brand names or logos (brief, section 6).
 */
export const integrations = [
  { icon: 'calendar', name: 'Calendars', text: 'Two-way sync for due dates and meetings.' },
  { icon: 'mail', name: 'Email', text: 'Forward any email to turn it into a task.' },
  { icon: 'git-branch', name: 'Git repositories', text: 'Link commits and pull requests to tasks.' },
  { icon: 'hard-drive', name: 'Cloud storage', text: 'Attach files without downloading them.' },
  { icon: 'message-circle', name: 'Team messengers', text: 'Post task updates to your channels.' },
  { icon: 'file-spreadsheet', name: 'Spreadsheets & CSV', text: 'Import and export boards in one click.' },
  { icon: 'webhook', name: 'Webhooks', text: 'Trigger anything when a task changes.' },
  { icon: 'code', name: 'REST API', text: 'Build your own tools on top of Flowmate.' },
] as const;
