// Industry voice demos. Each one runs through /api/retell-web-call, which starts
// the latest PUBLISHED version of the agent mapped to `slug` in api/_demoAgents.ts.
// Do not go back to Retell share links (agent.retellai.com/orb/...): they stayed on
// the agent version they were shared from, so newer versions never reached visitors.
//
// To add an industry: map the slug in api/_demoAgents.ts, then add a card here.
// The standalone/embeddable page is /demo/<slug>.

export interface RetellDemo {
  /** stable key used for filtering + React keys */
  industry: string;
  /** card title */
  label: string;
  /** one-line card description */
  blurb: string;
  /** single letter for the brand Icon tile */
  icon: string;
  /** /demo/<slug>, and the key in api/_demoAgents.ts */
  slug: string;
}

export const retellDemos: RetellDemo[] = [
  {
    industry: 'heating',
    label: 'Plumbing & Heating',
    blurb: 'Hear the AI take a boiler or leak call — book the job, capture the details, never miss a lead.',
    icon: 'P',
    slug: 'plumbing',
  },
  {
    industry: 'hvac',
    label: 'HVAC',
    blurb: 'A cooling callout in a heatwave — the AI books it, triages the urgent ones and logs the rest.',
    icon: 'A',
    slug: 'hvac',
  },
  {
    industry: 'electrical',
    label: 'Electricians',
    blurb: 'A fault call mid-job — the AI captures the address and the problem and books the visit.',
    icon: 'E',
    slug: 'electrical',
  },
  {
    industry: 'legal',
    label: 'Accident & Injury',
    blurb: 'An after-hours personal-injury enquiry — the AI runs the intake and captures the claim while the office is shut.',
    icon: 'L',
    slug: 'injury',
  },
  {
    industry: 'restaurant',
    label: 'Restaurant & Hospitality',
    blurb: 'A booking between services — the AI takes the reservation and answers the regulars without anyone leaving the floor.',
    icon: 'R',
    slug: 'restaurant',
  },
  {
    industry: 'lawyer',
    label: 'Solicitors',
    blurb: 'A new client calling for advice — the AI screens the matter, captures the details and books the consultation.',
    icon: 'S',
    slug: 'solicitors',
  },
];

// Embedded by aireceptionistforlocksmiths.co.uk; not shown as a card on this site.
const embedOnlyDemos: RetellDemo[] = [
  {
    industry: 'locksmith',
    label: 'Locksmiths',
    blurb: 'A lockout at midnight — the AI takes the address, checks the lock and gets the job to you.',
    icon: 'K',
    slug: 'locksmith',
  },
];

export const allDemos: RetellDemo[] = [...retellDemos, ...embedOnlyDemos];

// The curated set shown on every location page (the voice service page shows all six).
// Trim or reorder these industry keys to change what features on the town pages.
export const LOCATION_DEMO_INDUSTRIES: string[] = ['heating', 'hvac', 'electrical', 'lawyer', 'restaurant'];
