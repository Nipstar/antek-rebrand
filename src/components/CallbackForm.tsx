import React, { useEffect, useRef, useState } from 'react'
import { Button } from './Button'
import { Card } from './Card'
import { HeadlineBlock } from './HeadlineBlock'
import { trackEvent } from '../utils/analytics'
import { trackLead } from '../utils/metaPixel'
import { CALLBACK_FALLBACK, normaliseMobile, readReply } from '../utils/callback'

const ENDPOINT = 'https://auto.juxtarank.com/webhook/antek-callback-form'
// Set VITE_TURNSTILE_SITE_KEY for Production only; previews fall back to Cloudflare's test key.
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'
const CALLER_NUMBER = '07412 804002' // keep the same as FROM_NUMBER in the n8n callback workflows

type Turnstile = {
  render: (el: HTMLElement, opts: { sitekey: string; theme: 'dark' }) => string
  getResponse: (id: string) => string | undefined
  reset: (id: string) => void
  remove: (id: string) => void
}
const getTurnstile = () => (window as unknown as { turnstile?: Turnstile }).turnstile

const EMPTY = { name: '', business: '', phone: '', email: '', message: '', consent: false, company_url: '' }

export function CallbackForm() {
  const [data, setData] = useState(EMPTY)
  const [ready, setReady] = useState(false) // stops a native submit before hydration
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<{ sent: boolean; message: string } | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)

  useEffect(() => {
    setReady(true)
    if (!document.querySelector('script[data-turnstile]')) {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.setAttribute('data-turnstile', 'true')
      document.head.appendChild(script)
    }
    const timer = window.setInterval(() => {
      const turnstile = getTurnstile()
      if (!turnstile || !box.current) return
      window.clearInterval(timer)
      widget.current = turnstile.render(box.current, { sitekey: SITE_KEY, theme: 'dark' })
    }, 200)
    return () => {
      window.clearInterval(timer)
      if (widget.current) getTurnstile()?.remove(widget.current)
      widget.current = null
    }
  }, [])

  const set = (key: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [key]: e.target.value }))

  const fail = (message: string) => setResult({ sent: false, message })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const phone = normaliseMobile(data.phone)
    if (!phone) return fail('Please enter a UK mobile number starting 07.')
    const token = widget.current ? getTurnstile()?.getResponse(widget.current) : undefined
    if (!token) return fail('Please wait for the security check to finish, then try again.')

    setSending(true)
    setResult(null)
    const params = new URLSearchParams(window.location.search)
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          phone,
          cf_turnstile_response: token,
          page_url: window.location.href,
          utm_source: params.get('utm_source') || '',
          utm_medium: params.get('utm_medium') || '',
          utm_campaign: params.get('utm_campaign') || '',
        }),
      })
      const reply = readReply(await response.json())
      setResult(reply)
      if (reply.sent) {
        trackEvent('form_submit', { form_source: 'callback', page: window.location.pathname })
        trackLead({ content_name: 'callback' })
      } else if (widget.current) {
        getTurnstile()?.reset(widget.current)
      }
    } catch {
      fail(CALLBACK_FALLBACK)
      if (widget.current) getTurnstile()?.reset(widget.current)
    } finally {
      setSending(false)
    }
  }

  const input = 'w-full border-2 border-coral bg-ink px-4 py-3 text-cream placeholder:text-muted focus:border-cream'
  const label = 'font-sans font-bold text-cream mb-2 block uppercase text-sm'

  return (
    <div className="mt-12 max-w-3xl" data-contact-region>
      <HeadlineBlock as="h3" className="mb-4">
        Try it: we&rsquo;ll <span className="text-coral">ring you back</span> in seconds
      </HeadlineBlock>
      <p className="text-lg text-body leading-normal mb-8 max-w-[65ch]">
        Fill this in and Alex, our AI assistant, will ring your mobile. It&rsquo;s the same thing your own website leads would get.
      </p>

      <Card>
        {result?.sent ? (
          <p role="status" className="bg-sage p-6 font-display font-extrabold text-ink text-xl uppercase">
            {result.message}
          </p>
        ) : (
          <form onSubmit={handleSubmit} method="post" className="space-y-6">
            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label htmlFor="cb-company-url">Company URL</label>
              <input id="cb-company-url" name="company_url" tabIndex={-1} autoComplete="off" value={data.company_url} onChange={set('company_url')} />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="cb-name" className={label}>Name *</label>
                <input id="cb-name" name="name" required autoComplete="name" value={data.name} onChange={set('name')} className={input} />
              </div>
              <div>
                <label htmlFor="cb-business" className={label}>Business *</label>
                <input id="cb-business" name="business" required autoComplete="organization" value={data.business} onChange={set('business')} className={input} />
              </div>
              <div>
                <label htmlFor="cb-phone" className={label}>Mobile *</label>
                <input id="cb-phone" name="phone" type="tel" required autoComplete="tel" placeholder="07123 456789" value={data.phone} onChange={set('phone')} className={input} />
              </div>
              <div>
                <label htmlFor="cb-email" className={label}>Email *</label>
                <input id="cb-email" name="email" type="email" required autoComplete="email" value={data.email} onChange={set('email')} className={input} />
              </div>
            </div>

            <div>
              <label htmlFor="cb-message" className={label}>Anything you&rsquo;d like to ask?</label>
              <textarea id="cb-message" name="message" rows={3} value={data.message} onChange={set('message')} className={input} />
            </div>

            <div className="flex items-start gap-3">
              <input
                id="cb-consent" name="consent" type="checkbox" required checked={data.consent}
                onChange={(e) => setData((d) => ({ ...d, consent: e.target.checked }))}
                className="mt-1 w-5 h-5 shrink-0 accent-coral"
              />
              <div className="text-sm text-body leading-relaxed">
                <label htmlFor="cb-consent" className="cursor-pointer">
                  Antek Automation&rsquo;s AI assistant can ring me now about my website request, and text me once if I miss the call.
                </label>{' '}
                <a href="/privacy-policy" className="underline underline-offset-4 decoration-coral hover:text-coral">Privacy policy</a>
              </div>
            </div>

            <div ref={box} />

            {result && (
              <p role="alert" className="p-4 border-2 border-coral bg-ink font-bold text-cream">{result.message}</p>
            )}

            <Button type="submit" variant="primary" className="w-full text-lg" disabled={!ready || sending}>
              {sending ? 'Sending...' : 'Ring Me Back'}
            </Button>

            <p className="text-sm text-muted text-center">
              Calls go out 8am to 11pm. Ask outside those hours and we&rsquo;ll ring from 9am. The call will show as {CALLER_NUMBER}.
            </p>
          </form>
        )}
      </Card>
    </div>
  )
}
