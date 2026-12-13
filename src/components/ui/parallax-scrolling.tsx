// src/components/ui/parallax-scrolling.tsx
'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export interface ParallaxLayerConfig {
  /** Optional photograph for the layer. Layers without one paint their own className. */
  src?: string
  alt?: string
  /** Travel across the scroll range, in percent of the layer's own height. */
  depth: number
  /** Classes for the layer box: background, gradient or mask. */
  className?: string
  /** Inline styles for gradients and masks that are easier to express in CSS than in Tailwind. */
  style?: React.CSSProperties
  imageClassName?: string
}

export interface ParallaxScrollingProps {
  layers: ParallaxLayerConfig[]
  /**
   * The element whose scroll range drives the layers (normally the tall track
   * of a sticky hero). Defaults to the component's parent.
   */
  scrollTriggerRef?: React.RefObject<HTMLElement | null>
  className?: string
  children?: React.ReactNode
}

/**
 * Stacked parallax layers. Adapted from the reference component: same idea,
 * every layer travels a different distance over one scrub timeline, but it
 * rides the page's single Lenis instance instead of creating its own, and it
 * never kills ScrollTriggers it does not own.
 */
export function ParallaxScrolling({ layers, scrollTriggerRef, className, children }: ParallaxScrollingProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const trigger = scrollTriggerRef?.current ?? root.parentElement ?? root

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
      })

      layers.forEach((layer, index) => {
        const el = root.querySelector<HTMLElement>(`[data-parallax-layer="${index}"]`)
        if (!el) return
        tl.fromTo(
          el,
          { yPercent: -layer.depth / 2, scale: 1.08 },
          { yPercent: layer.depth / 2, scale: 1, ease: 'none' },
          0,
        )
      })
    }, root)

    return () => ctx.revert()
  }, [layers, scrollTriggerRef])

  return (
    <div
      ref={rootRef}
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      aria-hidden="true"
    >
      {layers.map((layer, index) => (
        <div key={index} data-parallax-layer={index} className={cn('absolute inset-0', layer.className)} style={layer.style}>
          {layer.src && (
            <img
              src={layer.src}
              alt={layer.alt ?? ''}
              width={1600}
              height={900}
              loading="eager"
              decoding="async"
              className={cn('h-full w-full object-cover', layer.imageClassName)}
            />
          )}
        </div>
      ))}
      {children}
    </div>
  )
}
