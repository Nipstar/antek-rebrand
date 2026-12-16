/** Partners shown on the About page. Mandalai's wording is checked with Mandalai before it changes. */
export interface Partner {
  name: string;
  role: string;
  url: string;
  linkLabel: string;
  description: string;
  /** file in /public; the name is shown as text until there is one */
  logo?: string;
  more?: { href: string; label: string };
  /** true where money changes hands for referrals: adds the note and rel="sponsored" */
  referral?: boolean;
}

export const MANDALAI_URL = 'https://mandalai.ai/';

export const partners: Partner[] = [
  {
    name: 'Mandalai',
    role: 'Speed to lead partner',
    url: MANDALAI_URL,
    linkLabel: 'Visit Mandalai',
    description:
      'Mandalai, in Poole, builds practical AI tools for small businesses that run on the customer’s own hardware. We work together on speed to lead: their Yantra Workbench picks up a new website enquiry, and an Antek voice agent rings the person back within minutes.',
    more: { href: '/services/ai-voice-assistants#yantra-workbench', label: 'How it works with Yantra' },
    referral: true,
  },
  {
    name: 'Retell AI',
    role: 'Certified Retell Gold Partner',
    url: 'https://www.retellai.com/partner/antek-automation',
    linkLabel: 'See our Retell listing',
    description:
      'Retell AI is the platform behind our voice agents. As a certified partner, we have direct access to their engineering team, early access to new features, and proven experience building voice agents that answer real calls every day.',
  },
];
