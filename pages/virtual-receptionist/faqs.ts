import type { InlineLink } from '../../src/components/LinkedText'
import { PRICES, PRICE_TEXT } from '../../src/data/pricing'

// Shared by +Page.tsx (visible FAQ) and +Head.tsx (FAQPage JSON-LD) so the
// schema matches the visible answers word for word.
export const faqs: { q: string; a: string; links?: InlineLink[] }[] = [
  {
    q: 'What is a virtual receptionist?',
    a: 'A virtual receptionist answers your business phone without sitting in your office. Traditionally that means a person at an outside company answering in your business name and passing messages on. Ours does the same job with an AI voice agent instead of a person.',
  },
  {
    q: 'Is this a real person or AI?',
    a: 'It is AI. An AI voice agent answers in a natural voice, using what it has been told about your business. It does not pretend to be human if a caller asks, and if someone wants a person it takes a message or passes the call on.',
  },
  {
    q: 'How much does a virtual receptionist cost?',
    a: `Our AI virtual receptionist costs from ${PRICE_TEXT.receptionistMonthly} with ${PRICES.receptionist.starter.minutes} minutes included, ${PRICE_TEXT.receptionistOverage}, plus ${PRICE_TEXT.receptionistSetup}. Human virtual receptionist services typically charge per call or per minute, and prices vary by provider.`,
    links: [{ text: 'AI virtual receptionist', href: '/pricing#ai-receptionist' }],
  },
  {
    q: 'Can it put a call through to me?',
    a: 'Yes. Live transfer is available as an option, so the callers you choose are put straight through to your phone. Otherwise it takes the details and sends them to you by text, with a summary of every call.',
  },
  {
    q: 'Does it answer in my business name?',
    a: 'Yes. We write the greeting with you, so callers hear your business name and the questions you would ask yourself.',
  },
  {
    q: 'How quickly can a virtual receptionist be live?',
    a: `Usually within ${PRICES.receptionist.goLive}. We build it from your website, you tell us how calls should be screened, and you forward your number.`,
  },
]
