import { useState, Suspense, lazy } from 'react'
import { Button } from '../../src/components/Button'
import { Card } from '../../src/components/Card'
import { Icon } from '../../src/components/Icon'
import { Container } from '../../src/components/Container'
import { HeadlineBlock } from '../../src/components/HeadlineBlock'
import { VoiceDemoButton } from '../../src/components/VoiceDemoButton'
import { QuickRecap } from '../../src/components/QuickRecap'
import { TrustStrip } from '../../src/components/TrustStrip'
import { LinkedText } from '../../src/components/LinkedText'
import { AnsweringComparisonTable } from '../../src/components/AnsweringComparisonTable'
import { RetellDemoCards } from '../../src/components/RetellDemoCards'
import { openBookingPopup } from '../../src/utils/bookingPopup'
import { PRICES, PRICE_TEXT } from '../../src/data/pricing'
import { faqs } from './faqs'

const VoiceChat = lazy(() =>
  import('../../src/components/VoiceChat').then((m) => ({ default: m.VoiceChat }))
)

const LINK = 'underline underline-offset-4 decoration-coral decoration-2 hover:text-coral transition-colors'

const ON_A_CALL = [
  {
    h: 'Answers in your name',
    b: 'First ring, with the greeting you have agreed. Callers hear your business name, not a generic answering line.',
  },
  {
    h: 'Asks your questions',
    b: 'It screens every caller the same way: who they are, what they need and how urgent it is, using the questions you would ask.',
  },
  {
    h: 'Books or passes it on',
    b: 'It books the appointment into your calendar, takes a message, or puts the caller through to you if you have live transfer switched on.',
  },
  {
    h: 'Tells you what happened',
    b: 'Every call ends with a summary sent to you: who rang, what they wanted and what was booked.',
  },
]

const AUDIENCES = [
  {
    title: 'Trades',
    body: 'You cannot answer with your hands full. A virtual receptionist picks up, takes the job details and books the visit while you finish the one you are on.',
    links: [
      { label: 'Plumbers', href: '/ai-receptionist/plumbers' },
      { label: 'Electricians', href: '/ai-receptionist/electricians' },
      { label: 'HVAC engineers', href: '/ai-receptionist/hvac' },
    ],
  },
  {
    title: 'Practices and clinics',
    body: 'The front desk is busy with the people in front of it. Calls get answered, appointments get booked and nobody is left on hold.',
    links: [
      { label: 'Dentists', href: '/ai-receptionist/dentists' },
      { label: 'Veterinary practices', href: '/ai-receptionist/veterinary-practices' },
      { label: 'Therapists', href: '/ai-receptionist/therapists' },
    ],
  },
  {
    title: 'Professional firms',
    body: 'New enquiries are screened before they reach a fee earner, and existing clients get a message taken properly the first time.',
    links: [
      { label: 'Accountants', href: '/ai-receptionist/accountants' },
      { label: 'Solicitors and law firms', href: '/ai-receptionist/lawyers' },
      { label: 'Property managers and letting agents', href: '/ai-receptionist/property-management' },
    ],
  },
]

export default function Page() {
  const [isVoiceChatOpen, setIsVoiceChatOpen] = useState(false)

  return (
    <div>
      {/* ── HERO ── */}
      <section className="bg-ink border-b border-hairline">
        <Container className="py-20 md:py-28">
          <div className="max-w-4xl">
            <HeadlineBlock as="h1" kicker={<>VIRTUAL RECEPTIONIST &bull; UK &bull; RUN BY AI</>}>
              A Virtual Receptionist <span className="text-coral">That Answers Every Call</span>
            </HeadlineBlock>
            <p className="text-lg md:text-xl text-body leading-normal mb-6 mt-6 max-w-[60ch]">
              All the cover of a virtual receptionist service, without paying by the call or waiting for someone to be free.
            </p>
            <p className="text-lg text-body leading-normal mb-8 max-w-[60ch]">
              Antek Automation&rsquo;s virtual receptionist is an AI voice agent that answers your business calls 24/7 in your business name, screens callers, books appointments and sends you a summary. It is built for UK small businesses, costs from {PRICE_TEXT.receptionistMonthly} plus setup, and can be live within {PRICES.receptionist.goLive}.
            </p>
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              <a href="#demo">
                <Button variant="primary">Hear It Answer a Call</Button>
              </a>
              <Button variant="secondary" onClick={() => openBookingPopup('virtual-receptionist-hero')}>
                Book a 30-min discovery call
              </Button>
            </div>
            <p className="text-sm text-muted mt-4 tracking-wide">
              From {PRICE_TEXT.receptionistMonthly} &middot; {PRICE_TEXT.receptionistMinutes} &middot; Setup from &pound;{PRICES.receptionist.setupFrom} &middot; Certified Retell Gold Partner
            </p>
            <TrustStrip className="mt-6" />
          </div>
        </Container>
      </section>

      {/* ── WHAT IT IS ── */}
      <section className="py-20 md:py-28 border-b border-hairline">
        <Container>
          <HeadlineBlock className="mb-8">
            What Is a <span className="text-coral">Virtual Receptionist?</span>
          </HeadlineBlock>
          <div className="space-y-6 text-lg text-body leading-normal max-w-[65ch]">
            <p>
              A virtual receptionist answers your business phone without sitting in your office. Traditionally that is a person at an outside company, answering in your business name and passing messages on.
            </p>
            <p>
              Let&rsquo;s be upfront: ours is AI, not a person. An AI voice agent answers in a natural voice, using what it has been told about your business. If a caller asks whether they are talking to a person, it tells them honestly.
            </p>
            <p>
              What you get is the same job done differently. Every call is answered on the first ring, several at once if they come in together, and the caller ends up booked in rather than on a list for you to ring back.
            </p>
          </div>
        </Container>
      </section>

      {/* ── WHAT IT DOES ON A CALL ── */}
      <section className="bg-ink border-b border-hairline py-20 md:py-28">
        <Container>
          <HeadlineBlock className="mb-6">
            What It Does <span className="text-coral">on a Call</span>
          </HeadlineBlock>
          <p className="text-lg text-body mb-12 max-w-[65ch]">
            You set it up once. It follows the same steps on every call, at any hour.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {ON_A_CALL.map((step, i) => (
              <Card key={step.h} className="bg-charcoal h-full !p-6 md:!p-8">
                <Icon letter={String(i + 1).padStart(2, '0')} size="md" mono />
                <h3 className="font-display font-extrabold text-lg uppercase text-cream mt-4 mb-3">{step.h}</h3>
                <p className="text-body leading-normal">{step.b}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ── AI OR HUMAN ── */}
      <section className="py-20 md:py-28 border-b border-hairline">
        <Container>
          <HeadlineBlock className="mb-6">
            AI or a Human <span className="text-coral">Virtual Receptionist?</span>
          </HeadlineBlock>
          <div className="space-y-4 mb-12 max-w-[65ch]">
            <p className="text-lg text-body leading-normal">
              A human virtual receptionist is the better choice when calls need real judgement: a distressed caller, a complaint, or a conversation that goes somewhere nobody planned for.
            </p>
            <p className="text-lg text-body leading-normal">
              AI is the better choice when the calls are mostly the same few things, they arrive at all hours, and you want to know the bill before the month starts. Most small service businesses are in the second group.
            </p>
          </div>
          <AnsweringComparisonTable />
          <p className="text-body leading-normal mt-10 max-w-[65ch]">
            Only need messages taken? Compare it with a <a href="/call-answering-service" className={LINK}>call answering service</a>. For the full product detail, see our <a href="/ai-receptionist" className={LINK}>AI receptionist</a> page.
          </p>
        </Container>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="bg-ink border-b border-hairline py-20 md:py-28">
        <Container>
          <HeadlineBlock className="mb-6">
            Virtual Receptionist <span className="text-coral">Pricing</span>
          </HeadlineBlock>
          <div className="space-y-6 text-lg text-body leading-normal max-w-[65ch] mb-10">
            <p>
              A fixed monthly fee with minutes included, not a charge for every call.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-coral font-bold text-lg leading-none mt-0.5 shrink-0">&bull;</span>
                <span>Starter: {PRICE_TEXT.receptionistMonthly}, {PRICES.receptionist.starter.minutes} minutes included</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-coral font-bold text-lg leading-none mt-0.5 shrink-0">&bull;</span>
                <span>Standard: {PRICE_TEXT.receptionistStandardMonthly}, {PRICES.receptionist.standard.minutes} minutes included, plus CRM and API integrations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-coral font-bold text-lg leading-none mt-0.5 shrink-0">&bull;</span>
                <span>Extra minutes {PRICE_TEXT.receptionistOverage}; one-off setup from &pound;{PRICES.receptionist.setupFrom}</span>
              </li>
            </ul>
            <p>
              Plans roll monthly with {PRICES.noticeDays} days&rsquo; notice, and every plan includes <a href="/missed-call-text-back" className={LINK}>missed call text back</a>. Full detail on our <a href="/pricing#ai-receptionist" className={LINK}>AI receptionist pricing</a> page.
            </p>
          </div>
          <Button variant="primary" onClick={() => openBookingPopup('virtual-receptionist-pricing')}>
            Book a 30-min discovery call
          </Button>
        </Container>
      </section>

      {/* ── WHO USES IT ── */}
      <section className="py-20 md:py-28 border-b border-hairline">
        <Container>
          <HeadlineBlock className="mb-12">
            Who Uses a <span className="text-coral">Virtual Receptionist</span>
          </HeadlineBlock>
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {AUDIENCES.map((a) => (
              <Card key={a.title} className="h-full !p-6 md:!p-8">
                <h3 className="font-display font-extrabold text-xl uppercase text-cream mb-3">{a.title}</h3>
                <p className="text-body leading-normal mb-4">{a.body}</p>
                <ul className="space-y-2">
                  {a.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className={`${LINK} font-bold text-cream text-sm`}>
                        AI receptionist for {l.label.toLowerCase()} &rarr;
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ── DEMO ── */}
      <div id="demo">
        <RetellDemoCards
          subhead="Tap an industry and talk to a real AI voice agent in your browser. This is what your callers would hear."
        />
      </div>

      <QuickRecap items={[
        'A virtual receptionist for UK businesses, run by AI: every call answered 24/7 in your business name',
        'It screens callers with your questions, books appointments and sends you a summary of every call',
        'It is AI, not a person, and says so if asked; live transfer to your phone is available as an option',
        `From ${PRICE_TEXT.receptionistMonthly} with ${PRICES.receptionist.starter.minutes} minutes included, ${PRICE_TEXT.receptionistOverage}, ${PRICE_TEXT.receptionistSetup}: <a href="/pricing#ai-receptionist" class="underline underline-offset-4 decoration-coral decoration-2 hover:text-coral transition-colors">see full pricing</a>`,
        `Live within ${PRICES.receptionist.goLive}; built by Antek Automation, a Certified Retell Gold Partner based in Andover, Hampshire`,
      ]} />

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28">
        <Container>
          <HeadlineBlock className="mb-10">
            Virtual Receptionist <span className="text-coral">Questions</span>
          </HeadlineBlock>
          <div className="space-y-4 max-w-[65ch]">
            {faqs.map((faq, i) => (
              <details key={i} className="border-2 border-hairline bg-ink group">
                <summary className="font-display font-extrabold text-lg text-cream px-6 py-5 cursor-pointer list-none flex justify-between items-center gap-4">
                  <span>{faq.q}</span>
                  <span className="text-coral text-2xl group-open:rotate-45 transition-transform flex-shrink-0">+</span>
                </summary>
                <div className="px-6 pb-6 text-body leading-relaxed border-t border-hairline pt-4">
                  <LinkedText text={faq.a} links={faq.links} />
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bg-charcoal border-t-2 border-coral py-24 md:py-32">
        <Container>
          <HeadlineBlock className="mb-6">
            A Receptionist on Every Call. <span className="text-coral">Starting This Week.</span>
          </HeadlineBlock>
          <p className="text-lg md:text-xl text-body leading-normal mb-10 max-w-[65ch]">
            Talk to the demo, then book a 30-minute call. We&rsquo;ll tell you straight whether AI or a human service is the better fit for your calls.
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <VoiceDemoButton onClick={() => setIsVoiceChatOpen(true)} />
            <a href="/contact">
              <Button variant="secondary">Book a 30-Min Discovery Call</Button>
            </a>
          </div>
        </Container>
      </section>

      {isVoiceChatOpen && (
        <Suspense fallback={null}>
          <VoiceChat isOpen={isVoiceChatOpen} onClose={() => setIsVoiceChatOpen(false)} />
        </Suspense>
      )}
    </div>
  )
}
