import { allDemos } from '../../../src/data/retellDemos'

export function onBeforePrerenderStart() {
  return allDemos.map((d) => `/demo/${d.slug}`)
}
