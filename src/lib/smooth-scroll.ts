import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'
import { useMotionEnabled } from '@/lib/motion'

let lenis: Lenis | null = null

/**
 * One Lenis instance for the whole page. The reference component created a
 * Lenis per mount, which fights itself as soon as more than one section uses it.
 */
export function useSmoothScroll() {
  const motion = useMotionEnabled()

  useEffect(() => {
    if (!motion) return

    gsap.registerPlugin(ScrollTrigger)
    lenis = new Lenis({ duration: 0.9, smoothWheel: true, syncTouch: false })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const raf = (time: number) => {
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      // Only tear down what this hook owns. Each component owns and cleans up
      // its own ScrollTriggers; killing them all here broke the hero timeline
      // on every StrictMode remount and Fast Refresh.
      gsap.ticker.remove(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [motion])
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset: -56, duration: 1.1 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
