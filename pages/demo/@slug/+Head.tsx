import { usePageContext } from 'vike-react/usePageContext'
import { allDemos } from '../../../src/data/retellDemos'

// Kept out of search by the X-Robots-Tag header on /demo/* in vercel.json.
export function Head() {
  const { routeParams } = usePageContext()
  const demo = allDemos.find((d) => d.slug === routeParams?.slug)
  return (
    <>
      <title>{`${demo?.label ?? 'AI'} voice demo | Antek Automation`}</title>
      <meta name="robots" content="noindex" />
    </>
  )
}
