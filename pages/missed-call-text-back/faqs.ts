import type { InlineLink } from '../../src/components/LinkedText'
import { PRICES, PRICE_TEXT } from '../../src/data/pricing'

// Shared by +Page.tsx (visible FAQ) and +Head.tsx (FAQPage JSON-LD) so the
// schema matches the visible answers word for word.
export const faqs: { q: string; a: string; links?: InlineLink[] }[] = [
  {
    q: 'What is missed call text back?',
    a: 'Missed call text back sends a text message to a caller straight after a call to your business goes unanswered. The caller knows you have seen the call and can reply by text, instead of ringing the next business on the list.',
  },
  {
    q: 'How much does missed call text back cost?',
    a: `It is included with our AI receptionist plans at no extra cost: from ${PRICE_TEXT.receptionistMonthly} with ${PRICES.receptionist.starter.minutes} minutes included, ${PRICE_TEXT.receptionistOverage}, plus ${PRICE_TEXT.receptionistSetup}. If you only want text back, we can set it up on its own and quote a fixed monthly price after a short call.`,
    links: [{ text: 'AI receptionist plans', href: '/pricing#ai-receptionist' }],
  },
  {
    q: 'Do I have to change my phone number?',
    a: 'No. You keep your number. We set up call forwarding so that calls you cannot take are handled for you, and you can switch it off whenever you like.',
  },
  {
    q: 'Does the text come from my own number?',
    a: 'Not always. Most UK landlines cannot send text messages, so the text is sent from a mobile-capable number we set up for your business. It names your business in the first line, so the caller knows who it is from.',
  },
  {
    q: 'Is missed call text back enough, or do I need the AI receptionist?',
    a: 'Text back recovers callers who are happy to text. Callers with an urgent job usually want to speak to someone, which is where the AI receptionist comes in: it answers the call, takes the details and books the job. Most businesses use both together, but text back is available on its own if that is all you need.',
    links: [{ text: 'AI receptionist', href: '/ai-receptionist' }],
  },
  {
    q: 'How quickly can it be live?',
    a: `Usually within ${PRICES.receptionist.goLive}. We write the message with you, set up the forwarding and test it on your number before it goes live.`,
  },
]
