// Demo slug → Retell agent. Server-side only (the underscore keeps Vercel from
// exposing this file as an endpoint). Calls always run `latest_published`, so
// publishing a new agent version in Retell updates every demo straight away.
export const DEMO_AGENTS: Record<string, string> = {
  plumbing: 'agent_e4686e0176e2bdd1eec7c542e6',
  hvac: 'agent_80138964a5f2ad2ab8ef39ae32',
  electrical: 'agent_d09b5b92385dd243758ac4ffe1',
  injury: 'agent_bfd31fb0d2e28f7cb1d66c2edb',
  restaurant: 'agent_818f1d6b2b50a40d422f6a9484',
  solicitors: 'agent_dccd0f35065650365bc6892527',
  locksmith: 'agent_6870500a38d31a3c9fece26d00',
}

export function demoAgent(slug: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(DEMO_AGENTS, slug) ? DEMO_AGENTS[slug] : undefined
}

// Browsers send Origin on POST. Only our own pages may use these endpoints.
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
    return new URL(origin).host === host
  } catch {
    return false
  }
}
