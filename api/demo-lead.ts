// Vercel Serverless Function — "leave your details" after a voice demo.
//
// No CAPTCHA: the submission must carry the id of a real demo call that Retell
// confirms was made to one of our demo agents in the last two hours.
//
// Required env:
//   RETELL_API_KEY          — used to check the call
//   DEMO_LEADS_WEBHOOK_URL  — n8n "Demo Leads" webhook. Gets the same shape Retell
//                             posts, so alerts, HubSpot and the opt-in texts all work.
//   CONTACT_WEBHOOK_URL     — used if DEMO_LEADS_WEBHOOK_URL is not set, so a lead
//                             is never dropped (no follow-up texts on this route).

import { DEMO_AGENTS, isSameOrigin } from './_demoAgents.js'

const MAX_AGE_MS = 2 * 60 * 60 * 1000

interface RetellCall {
  call_id: string
  agent_id: string
  start_timestamp?: number
  duration_ms?: number
  transcript?: string
  public_log_url?: string
  metadata?: Record<string, unknown>
}

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function ukMobile(raw: string): string {
  let p = raw.replace(/[^\d+]/g, '')
  if (p.startsWith('00')) p = `+${p.slice(2)}`
  if (p.startsWith('0')) p = `+44${p.slice(1)}`
  if (p.startsWith('44')) p = `+${p}`
  return /^\+447\d{9}$/.test(p) ? p : ''
}

export async function POST(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) return json({ error: 'Forbidden' }, 403)

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return json({ error: 'Invalid JSON body' }, 400)
  }

  // Honeypot: people never see this field.
  if (text(body.website, 200)) return json({ ok: true }, 200)

  const callId = text(body.callId, 80)
  const name = text(body.name, 100)
  const business = text(body.business, 150)
  const email = text(body.email, 200)
  const mobile = ukMobile(text(body.mobile, 30))
  if (!/^call_[a-z0-9]+$/i.test(callId)) return json({ error: 'Missing demo call' }, 400)
  if (!name) return json({ error: 'Please add your name.' }, 400)
  if (text(body.mobile, 30) && !mobile) return json({ error: 'Please check the mobile number.' }, 400)
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Please check the email address.' }, 400)
  if (!mobile && !email) return json({ error: 'Please add a mobile number or an email address.' }, 400)
  const smsConsent = body.smsConsent === true && !!mobile

  const apiKey = process.env.RETELL_API_KEY
  const demoWebhook = process.env.DEMO_LEADS_WEBHOOK_URL
  const contactWebhook = process.env.CONTACT_WEBHOOK_URL || process.env.VITE_CONTACT_WEBHOOK_URL
  if (!apiKey || !(demoWebhook || contactWebhook)) {
    console.error('demo-lead: RETELL_API_KEY or webhook URL is not set')
    return json({ error: 'Server misconfigured' }, 500)
  }

  let call: RetellCall
  try {
    const res = await fetch(`https://api.retellai.com/v2/get-call/${encodeURIComponent(callId)}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
    if (!res.ok) return json({ error: 'Demo call not found' }, 400)
    call = (await res.json()) as RetellCall
  } catch {
    return json({ error: 'Could not check the demo call' }, 502)
  }
  const known = Object.values(DEMO_AGENTS).includes(call.agent_id)
  if (!known || !call.start_timestamp || Date.now() - call.start_timestamp > MAX_AGE_MS) {
    return json({ error: 'Demo call not found' }, 400)
  }

  const page = text(call.metadata?.page, 200)
  const payload = demoWebhook
    ? {
        event: 'call_analyzed',
        call: {
          call_id: `form_${call.call_id}`,
          agent_id: call.agent_id,
          call_type: 'web_call',
          start_timestamp: call.start_timestamp,
          // The workflow ignores calls under 10 seconds; someone who fills this in is a lead.
          duration_ms: Math.max(call.duration_ms ?? 0, 10_000),
          transcript: call.transcript ?? '',
          public_log_url: call.public_log_url ?? '',
          // /demo/<slug>?from=smoke-test: logged by the workflow as a test, no alerts.
          metadata: { source: page === 'smoke-test' ? 'demo page form smoke-test' : 'demo page form', page },
          call_analysis: {
            call_summary: 'Left their details on the demo page after trying the demo.',
            custom_analysis_data: {
              is_demo_prospect: true,
              caller_name: name,
              business_name: business,
              mobile_number: mobile,
              sms_consent: smsConsent,
              caller_email: email,
              interest: 'Asked to be contacted after the demo',
            },
          },
        },
      }
    : {
        source: 'demo-page',
        page,
        name,
        email,
        phone: mobile,
        company: business,
        message: `Left their details after a voice demo (${call.agent_id}, ${call.call_id}). OK to text: ${smsConsent ? 'yes' : 'no'}.`,
      }

  try {
    const res = await fetch((demoWebhook || contactWebhook) as string, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      console.error('demo-lead: webhook returned', res.status)
      return json({ error: 'Could not send your details' }, 502)
    }
  } catch {
    return json({ error: 'Could not send your details' }, 502)
  }
  return json({ ok: true }, 200)
}
