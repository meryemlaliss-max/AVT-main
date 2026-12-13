import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMotionEnabled } from '@/lib/motion'

/**
 * Page-wide morph: every section card arrives as a small, heavily rounded
 * slab and resolves into its resting geometry as it enters the viewport.
 * Border-radius and scale are scrub-linked, so scrolling back reverses it.
 */
export function useSectionMorphs() {
  const motion = useMotionEnabled()

  useEffect(() => {
    if (!motion) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-card').forEach((card) => {
        const rest = card.classList.contains('section-card--lift') ? 32 : 32
        gsap.fromTo(
          card,
          { borderRadius: 72, scale: 0.955, y: 38 },
          {
            borderRadius: rest,
            scale: 1,
            y: 0,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'top 52%',
              scrub: 0.6,
            },
          },
        )
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [motion])
}
