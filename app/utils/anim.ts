import { createScope } from 'animejs'

/** Deterministic PRNG so server and client render identical SVG. */
export function seeded(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Runs `build` inside an anime.js scope once the element scrolls into view.
 * Skips animation for users who prefer reduced motion (the SVG stays in its static state).
 */
export function useAnimeScene(root: Ref<Element | null>, build: () => void) {
  let scope: ReturnType<typeof createScope> | undefined
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const el = root.value
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting) && !scope) {
        scope = createScope({ root: el }).add(build)
        observer?.disconnect()
      }
    }, { threshold: 0.3 })
    observer.observe(el)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    scope?.revert()
  })
}
