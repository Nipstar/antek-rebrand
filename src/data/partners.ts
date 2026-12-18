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

export const MANDALAI_URL = 'https://mandalai.ai/walkthroughs/?v=demonstration';

export const partners: Partner[] = [
  {
    name: 'Mandalai',
    role: 'Speed to lead partner',
    url: MANDALAI_URL,
    logo: '/mandalai-logo.svg',
    linkLabel: 'Visit Mandalai',
    description:
      'Mandalai, in Poole: practical AI for small businesses. Find new customers the easy way. Yantra’s AI agents find companies that fit what you sell, the people to talk to there and how to reach them, then they help you write to them. Yantra runs on your own hardware, so your Yantra data stays yours. We work together on speed to lead: Yantra picks up a new website enquiry, and an Antek voice agent rings the person back within minutes.',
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
