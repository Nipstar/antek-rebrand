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
import { openBookingPopup } from '../../src/utils/bookingPopup'
import { PRICES, PRICE_TEXT } from '../../src/data/pricing'
import { faqs } from './faqs'

const VoiceChat = lazy(() =>
  import('../../src/components/VoiceChat').then((m) => ({ default: m.VoiceChat }))
)

const LINK = 'underline underline-offset-4 decoration-coral decoration-2 hover:text-coral transition-colors'

// Demo line: ring it, hang up, and the text arrives.
const DEMO_TEL = 'tel:+447782214455'
const DEMO_DISPLAY = '07782 214455'

const STEPS = [
  {
    h: 'A call goes unanswered',
    b: 'You are on a job, on another call or it is after hours. The caller hears it ring out, or hangs up before voicemail.',
  },
  {
    h: 'They get a text in seconds',
    b: 'A short message goes to their mobile straight away. It names your business, says you have seen the call and asks what they need.',
  },
  {
    h: 'They reply, you pick it up',
    b: 'The caller replies by text with the job. You see who rang and what they want, and call back when you are free.',
  },
]

const AUDIENCES = [
  {
    title: 'Trades',
    body: 'Plumbers, electricians and heating engineers miss calls because their hands are full. A text within seconds keeps the enquiry with you while you finish the job.',
    links: [
      { label: 'Plumbers', href: '/ai-receptionist/plumbers' },
      { label: 'Electricians', href: '/ai-receptionist/electricians' },
      { label: 'HVAC engineers', href: '/ai-receptionist/hvac' },
    ],
  },
  {
    title: 'Clinics and practices',
    body: 'Front desks get busy and the phone rings out. A text tells the patient or client you will come back to them, and lets them say what they need.',
    links: [
      { label: 'Dentists', href: '/ai-receptionist/dentists' },
      { label: 'Veterinary practices', href: '/ai-receptionist/veterinary-practices' },
    ],
  },
  {
    title: 'Property',
    body: 'Tenants and applicants ring at lunchtime and in the evening, when the office is stretched. Text back catches the ones who would not have left a voicemail.',
    links: [{ label: 'Property managers and letting agents', href: '/ai-receptionist/property-management' }],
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
            <HeadlineBlock as="h1" kicker={<>MISSED CALLS &bull; TEXT BACK &bull; UK BUSINESSES</>}>
              Missed Call Text Back, <span className="text-coral">Done for You</span>
            </HeadlineBlock>
            <p className="text-lg md:text-xl text-body leading-normal mb-6 mt-6 max-w-[60ch]">
              Most people who reach voicemail do not leave a message. They ring someone else.
            </p>
            <p className="text-lg text-body leading-normal mb-8 max-w-[60ch]">
              Antek Automation&rsquo;s missed call text back service sends a text to every caller you could not answer, within seconds of the missed call. They reply by text and the enquiry stays with you. It is set up for you and included with our AI receptionist plans, from {PRICE_TEXT.receptionistMonthly}.
            </p>
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              <a href={DEMO_TEL}>
                <Button variant="primary">Try it: call {DEMO_DISPLAY}</Button>
              </a>
              <Button variant="secondary" onClick={() => openBookingPopup('text-back-hero')}>
                Book a 30-min discovery call
              </Button>
            </div>
            <p className="text-sm text-muted mt-4 max-w-[60ch]">
              Ring the demo line from your mobile, hang up after a couple of rings and watch the text arrive.
            </p>
            <TrustStrip className="mt-6" />
          </div>
        </Container>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 md:py-28 border-b border-hairline">
        <Container>
          <HeadlineBlock className="mb-6">
            How Missed Call Text Back <span className="text-coral">Works</span>
          </HeadlineBlock>
          <p className="text-lg text-body mb-12 max-w-[65ch]">
            Three steps, and none of them need you to pick up the phone.
          </p>
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {STEPS.map((step, i) => (
              <Card key={step.h} className="bg-charcoal h-full !p-6 md:!p-8">
                <Icon letter={String(i + 1).padStart(2, '0')} size="md" mono />
                <h3 className="font-display font-extrabold text-lg uppercase text-cream mt-4 mb-3">{step.h}</h3>
                <p className="text-body leading-normal">{step.b}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ── TEXT BACK OR AI RECEPTIONIST ── */}
      <section className="bg-ink border-b border-hairline py-20 md:py-28">
        <Container>
          <HeadlineBlock className="mb-8">
            Text Back or an <span className="text-coral">AI Receptionist?</span>
          </HeadlineBlock>
          <div className="space-y-6 text-lg text-body leading-normal max-w-[65ch]">
            <p>
              Text back works for callers who are happy to text: quote requests, routine bookings, people ringing round for prices. It keeps them from moving on to the next business.
            </p>
            <p>
              It does less for someone with water coming through the ceiling. That caller wants to speak to somebody now. An <a href="/ai-receptionist" className={LINK}>AI receptionist</a> answers the call instead of letting it ring out, takes the details, books the job and texts you anything urgent.
            </p>
            <p>
              You do not have to choose. Text back comes as part of the same setup, so calls are answered where that matters and followed up by text where it does not. For evenings and weekends, see <a href="/out-of-hours-call-answering" className={LINK}>out of hours call answering</a>.
            </p>
          </div>
        </Container>
      </section>

      {/* ── WHO USES IT ── */}
      <section className="py-20 md:py-28 border-b border-hairline">
        <Container>
          <HeadlineBlock className="mb-12">
            Who Uses Missed Call <span className="text-coral">Text Back</span>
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

      {/* ── PRICING ── */}
      <section className="bg-ink border-b border-hairline py-20 md:py-28">
        <Container>
          <HeadlineBlock className="mb-6">
            Missed Call Text Back <span className="text-coral">Pricing</span>
          </HeadlineBlock>
          <div className="space-y-6 text-lg text-body leading-normal max-w-[65ch] mb-10">
            <p>
              Text back is included with every AI receptionist plan at no extra cost, set up for you.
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
              Plans roll monthly with {PRICES.noticeDays} days&rsquo; notice. See the full <a href="/pricing#ai-receptionist" className={LINK}>AI receptionist pricing</a>, or compare it with a human <a href="/call-answering-service" className={LINK}>call answering service</a>.
            </p>
          </div>
          <Button variant="primary" onClick={() => openBookingPopup('text-back-pricing')}>
            Book a 30-min discovery call
          </Button>
        </Container>
      </section>

      {/* ── TEXT BACK ON ITS OWN ── */}
      <section id="standalone" className="py-20 md:py-28 border-b border-hairline">
        <Container>
          <HeadlineBlock className="mb-8">
            Just Want Text Back <span className="text-coral">on Its Own?</span>
          </HeadlineBlock>
          <div className="space-y-6 text-lg text-body leading-normal max-w-[65ch] mb-10">
            <p>
              You do not have to take the AI receptionist to get it. If all you want is a text going out to every missed caller, we can set that up as a separate service on your existing number.
            </p>
            <p>
              The price depends on your call volume and how you want replies handled, so we quote it after a short call. Tell us roughly how many calls you miss in a week and we will give you a fixed monthly figure.
            </p>
          </div>
          <Button variant="primary" onClick={() => openBookingPopup('text-back-standalone')}>
            Talk to us about text back only
          </Button>
        </Container>
      </section>

      <QuickRecap items={[
        'Missed call text back: every caller you could not answer gets a text within seconds',
        'They reply by text, so the enquiry stays with you instead of going to the next business',
        'Set up for you, on your existing number, with the message written around your business',
        'Available on its own as a separate service, quoted after a short call',
        `Included with the AI receptionist from ${PRICE_TEXT.receptionistMonthly}, no separate text back fee: <a href="/pricing#ai-receptionist" class="underline underline-offset-4 decoration-coral decoration-2 hover:text-coral transition-colors">see full pricing</a>`,
        `Live within ${PRICES.receptionist.goLive}; built by Antek Automation, a Certified Retell Gold Partner based in Andover, Hampshire`,
      ]} />

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28">
        <Container>
          <HeadlineBlock className="mb-10">
            Missed Call Text Back <span className="text-coral">Questions</span>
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
            Stop Losing Jobs to <span className="text-coral">a Ringing Phone</span>
          </HeadlineBlock>
          <p className="text-lg md:text-xl text-body leading-normal mb-10 max-w-[65ch]">
            Call the demo line on {DEMO_DISPLAY} and hang up, or talk to the AI receptionist. Then book a 30-minute call and we will set it up around your business.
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
