import type { InlineLink } from '../../src/components/LinkedText'
import { PRICES, PRICE_TEXT } from '../../src/data/pricing'

// Shared by +Page.tsx (visible FAQ) and +Head.tsx (FAQPage JSON-LD) so the
// schema matches the visible answers word for word.
export const faqs: { q: string; a: string; links?: InlineLink[] }[] = [
  {
    q: 'What is a call answering service?',
    a: 'A call answering service answers your business calls when you can’t, takes the caller’s details and passes them on to you. Traditionally that’s a team of people in a call centre. Ours is run by AI, so every call is answered straight away, 24/7, and it can book appointments as well as take messages.',
  },
  {
    q: 'How much does a call answering service cost?',
    a: `Ours costs from ${PRICE_TEXT.receptionistMonthly} with ${PRICES.receptionist.starter.minutes} minutes included, or ${PRICE_TEXT.receptionistStandardMonthly} with ${PRICES.receptionist.standard.minutes} minutes, plus ${PRICE_TEXT.receptionistSetup}. Extra minutes are £${PRICES.receptionist.overagePerMin.toFixed(2)} each. Human answering services typically charge per call or per minute, so the cost varies by provider and by how busy your phone is.`,
  },
  {
    q: 'Is a telephone answering service the same as a call answering service?',
    a: 'Yes. They are two names for the same thing: someone, or in our case an AI voice agent, answers your business phone when you can’t and passes the details on to you.',
  },
  {
    q: 'What is the difference between a call answering service and a virtual receptionist?',
    a: 'Very little. A call answering service traditionally takes messages, while a virtual receptionist also screens callers, books appointments and puts calls through. Ours does both jobs on every plan. A human service is better at judgement calls, so our AI takes a message or passes the call on when a conversation needs a person. See our virtual receptionist page for more.',
    links: [{ text: 'virtual receptionist', href: '/virtual-receptionist' }],
  },
  {
    q: 'Do I keep my existing phone number?',
    a: 'Yes. You keep your number and forward calls from it to the service. Your customers ring the same number they always have.',
  },
  {
    q: 'Can it handle calls out of hours?',
    a: 'Yes. It answers 24/7, including evenings, weekends and bank holidays, and flags anything urgent so you see it first. See our out of hours call answering page for how urgent calls are handled.',
    links: [{ text: 'out of hours call answering', href: '/out-of-hours-call-answering' }],
  },
  {
    q: 'How quickly can it be live?',
    a: `Usually within ${PRICES.receptionist.goLive}. We build the knowledge base from your website, you tell us your screening questions, and you forward your number. Forwarding takes about 30 seconds.`,
  },
]
