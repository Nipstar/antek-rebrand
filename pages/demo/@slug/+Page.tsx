import { useEffect, useState } from 'react'
import { usePageContext } from 'vike-react/usePageContext'
import { DemoCall } from '../../../src/components/DemoCall'
import { allDemos } from '../../../src/data/retellDemos'

// Standalone demo, embedded by the trade sites as
// https://www.antekautomation.com/demo/<slug>?from=<their domain>
export function Page() {
  const { routeParams } = usePageContext()
  const demo = allDemos.find((d) => d.slug === routeParams?.slug)
  const [from, setFrom] = useState('')

  useEffect(() => {
    setFrom(new URLSearchParams(window.location.search).get('from')?.slice(0, 100) ?? '')
  }, [])

  if (!demo) return null
  return (
    <div className="h-screen max-w-md mx-auto flex flex-col">
      <header className="border-b-2 border-coral bg-charcoal p-4">
        <h1 className="font-display font-extrabold text-lg uppercase text-cream">{demo.label} demo</h1>
        <p className="text-xs text-muted">Live AI receptionist by Antek Automation</p>
      </header>
      <DemoCall demo={demo} page={from || undefined} />
    </div>
  )
}
