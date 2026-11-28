/** Pricing plans in USD, per user per month. Yearly = billed annually. */
export type Plan = {
  id: string;
  name: string;
  description: string;
  price: { monthly: number; yearly: number };
  unit: string;
  cta: { label: string; href: string };
  highlighted?: boolean;
  features: string[];
};

export const yearlyDiscountLabel = 'Save up to 20%';

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'For small teams getting organised.',
    price: { monthly: 0, yearly: 0 },
    unit: 'forever, up to 5 members',
    cta: { label: 'Start free', href: '/start' },
    features: ['Unlimited tasks', '3 boards', 'Task threads and mentions', '1 GB file storage', 'iOS and Android apps'],
  },
  {
    id: 'team',
    name: 'Team',
    description: 'For growing teams that ship every week.',
    price: { monthly: 10, yearly: 8 },
    unit: 'per user / month',
    cta: { label: 'Start 14-day trial', href: '/start' },
    highlighted: true,
    features: [
      'Everything in Free',
      'Unlimited boards and members',
      'Timeline and workload views',
      'Recurring tasks',
      'All integrations',
      '50 GB storage per user',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For companies with more people and more rules.',
    price: { monthly: 17, yearly: 14 },
    unit: 'per user / month',
    cta: { label: 'Book a demo', href: '/demo' },
    features: [
      'Everything in Team',
      'SSO and SCIM provisioning',
      'Admin roles and audit log',
      'Guest access for clients',
      'Priority support, 4-hour response',
      'Unlimited storage',
    ],
  },
];
