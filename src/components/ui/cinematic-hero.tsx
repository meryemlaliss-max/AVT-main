// src/components/ui/cinematic-hero.tsx
'use client'

import * as React from 'react'
import { useEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'
import { SubtitlingLaptop } from '@/components/ui/subtitling-laptop'
import { ParallaxScrolling, type ParallaxLayerConfig } from '@/components/ui/parallax-scrolling'
import { setMotionEnabled, useMotionEnabled } from '@/lib/motion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/* ------------------------------------------------------------------ *
 * Styles. Liquid glass is the base material: a translucent pane with a
 * refracted rim, a specular top edge and a real drop shadow. Kept cheap
 * to paint, no SVG filters, no animated blur.
 * ------------------------------------------------------------------ */

const INJECTED_STYLES = `
  .bg-grid-theme {
      background-size: 60px 60px;
      background-image:
          linear-gradient(to right, rgba(238,242,250,0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(238,242,250,0.05) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  .text-3d-matte {
      color: var(--color-paper);
      text-shadow: 0 18px 44px color-mix(in srgb, var(--color-background) 70%, transparent), 0 2px 4px color-mix(in srgb, var(--color-background) 50%, transparent);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, #ffffff 0%, rgba(196,212,240,0.55) 62%, rgba(150,172,214,0.38) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      color: transparent;
      filter: drop-shadow(0 14px 30px rgba(0,0,0,0.55));
  }

  /* ---- Liquid glass -------------------------------------------------- */
  .liquid-glass {
      position: relative;
      isolation: isolate;
      background:
          linear-gradient(150deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.045) 32%, rgba(9,16,30,0.62) 100%);
      backdrop-filter: blur(26px) saturate(150%);
      -webkit-backdrop-filter: blur(26px) saturate(150%);
      border: 1px solid rgba(255,255,255,0.13);
      box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.28),
          inset 0 -1px 0 rgba(0,0,0,0.45),
          0 44px 100px -34px rgba(0,0,0,0.9),
          0 12px 30px -18px rgba(0,0,0,0.85);
  }

  /* Specular sheen + slow refraction band. */
  .liquid-glass::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background:
          radial-gradient(120% 90% at 14% -12%, rgba(255,255,255,0.26), transparent 46%),
          linear-gradient(180deg, rgba(255,255,255,0.10), transparent 22%),
          linear-gradient(105deg, transparent 42%, rgba(160,190,255,0.10) 50%, transparent 58%);
      opacity: 0.85;
  }

  /* Refracted rim: 1px gradient ring, brighter at the top-left. */
  .liquid-glass::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1px;
      pointer-events: none;
      background: linear-gradient(140deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.06) 34%, rgba(91,140,255,0.38) 100%);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      mask-composite: exclude;
      opacity: 0.75;
  }

  /* ---- Screen slab --------------------------------------------------- */
  /* --s is the screen scale. The footprint box below is sized with it, so
     the column reserves exactly the painted height at every breakpoint. */
  .hero-screen {
      --s: 0.6;
      position: relative;
      flex-shrink: 0;
      width: calc(560px * var(--s));
      height: calc(336px * var(--s));
  }
  .hero-screen-frame {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 560px;
      height: 336px;
      translate: -50% -50%;
      scale: var(--s);
      transform-origin: center;
  }
  @media (min-width: 640px) { .hero-screen { --s: 0.7; } }
  @media (min-width: 768px) { .hero-screen { --s: 0.8; } }
  @media (min-width: 1024px) { .hero-screen { --s: 0.9; } }
  @media (min-width: 1280px) { .hero-screen { --s: 1.05; } }
  @media (min-width: 1024px) and (max-height: 800px) { .hero-screen { --s: 1; } }

  .screen-shell {
      position: relative;
      padding: 6px;
      border-radius: 16px;
      visibility: hidden;
      background: linear-gradient(155deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 24%, rgba(7,12,22,0.85) 100%);
      border: 1px solid rgba(255,255,255,0.17);
      box-shadow:
          0 46px 90px -28px rgba(0,0,0,0.95),
          0 14px 30px -16px rgba(0,0,0,0.9),
          inset 0 1px 0 rgba(255,255,255,0.34),
          inset 0 -1px 0 rgba(0,0,0,0.6);
  }

  .screen-shell::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: linear-gradient(180deg, rgba(255,255,255,0.16), transparent 16%);
      opacity: 0.6;
  }

  .screen-glare {
      background: linear-gradient(112deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 42%);
  }

  /* ---- Glass chips and buttons -------------------------------------- */
  .floating-badge {
      visibility: hidden;
      background: linear-gradient(140deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.05) 40%, rgba(9,16,30,0.72) 100%);
      backdrop-filter: blur(18px) saturate(150%);
      -webkit-backdrop-filter: blur(18px) saturate(150%);
      border: 1px solid rgba(255,255,255,0.16);
      box-shadow:
          inset 0 1px 0 rgba(255,255,255,0.35),
          0 22px 46px -16px rgba(0,0,0,0.9);
  }

  .glass-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      height: 34px;
      padding: 0 0.95rem;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.14);
      background: linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.42), inset 0 -1px 0 rgba(0,0,0,0.35), 0 10px 22px -10px rgba(0,0,0,0.8);
      color: var(--color-paper);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      text-decoration: none;
      white-space: nowrap;
      transition: transform 220ms ease, background-color 220ms ease, box-shadow 220ms ease;
  }
  .glass-cta svg { transition: transform 300ms cubic-bezier(0.23, 1, 0.32, 1); }
  .glass-cta:hover { transform: translateY(-1px); box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 14px 26px -10px rgba(0,0,0,0.85); }
  .glass-cta:hover svg { transform: translateX(2px); }
  .glass-cta:active { transform: translateY(0); }

  .glass-cta--primary {
      border-color: rgba(255,255,255,0.55);
      background: linear-gradient(180deg, #e2ebff 0%, #a9c2ff 100%);
      color: #08101f;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 rgba(24,48,102,0.25), 0 14px 30px -12px rgba(91,140,255,0.85);
  }
  .glass-cta--primary:hover { box-shadow: inset 0 1px 0 rgba(255,255,255,1), 0 18px 34px -12px rgba(91,140,255,0.95); }

  /* ---- Assembly targets ---------------------------------------------- */
  .abstract-panel { visibility: hidden; }
  .abstract-line { visibility: hidden; }
  .scroll-hint { visibility: hidden; }

  /* ---- Light theme --------------------------------------------------- */
  [data-theme="light"] .bg-grid-theme {
      background-image:
          linear-gradient(to right, rgba(16,26,44,0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(16,26,44,0.06) 1px, transparent 1px);
  }

  [data-theme="light"] .text-3d-matte {
      color: #101a2c;
      text-shadow: 0 14px 34px rgba(23,42,74,0.14), 0 1px 2px rgba(23,42,74,0.08);
  }

  [data-theme="light"] .text-silver-matte {
      background-image: linear-gradient(180deg, #22314c 0%, rgba(56,78,116,0.92) 62%, rgba(88,112,152,0.88) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      color: transparent;
      filter: drop-shadow(0 12px 26px rgba(23,42,74,0.16));
  }

  [data-theme="light"] .liquid-glass {
      background:
          linear-gradient(150deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.6) 38%, rgba(228,237,249,0.86) 100%);
      border-color: rgba(255,255,255,0.95);
      box-shadow:
          inset 0 1px 0 rgba(255,255,255,1),
          0 34px 70px -34px rgba(23,42,74,0.42),
          0 10px 24px -16px rgba(23,42,74,0.3);
  }

  [data-theme="light"] .liquid-glass::before {
      background:
          radial-gradient(120% 90% at 14% -12%, rgba(255,255,255,0.9), transparent 52%),
          linear-gradient(180deg, rgba(255,255,255,0.6), transparent 24%),
          linear-gradient(105deg, transparent 42%, rgba(178,203,255,0.22) 50%, transparent 58%);
  }

  [data-theme="light"] .liquid-glass::after {
      background: linear-gradient(140deg, rgba(255,255,255,0.95) 0%, rgba(214,226,244,0.7) 40%, rgba(30,86,224,0.4) 100%);
  }

  [data-theme="light"] .floating-badge {
      background: linear-gradient(140deg, rgba(255,255,255,0.97) 0%, rgba(247,250,255,0.92) 45%, rgba(232,240,252,0.95) 100%);
      border-color: rgba(16,26,44,0.08);
      box-shadow: inset 0 1px 0 rgba(255,255,255,1), 0 20px 40px -18px rgba(23,42,74,0.35);
  }

  [data-theme="light"] .screen-shell::before {
      background: linear-gradient(180deg, rgba(255,255,255,0.7), transparent 16%);
  }

  [data-theme="light"] .glass-cta {
      border-color: rgba(16,26,44,0.12);
      background: linear-gradient(180deg, #ffffff 0%, #edf2fb 100%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,1), 0 8px 18px -10px rgba(23,42,74,0.35);
  }

  [data-theme="light"] .glass-cta--primary {
      border-color: #1e56e0;
      background: linear-gradient(180deg, #2f6bff 0%, #1c4fce 100%);
      color: #ffffff;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 14px 26px -12px rgba(30,86,224,0.7);
  }

  @media (prefers-reduced-motion: reduce) {
      .glass-cta, .glass-cta svg { transition: none; }
  }
`

export interface HeroCtaConfig {
  label: string
  sublabel: string
  href: string
  target?: string
  rel?: string
  ariaLabel?: string
  icon?: React.ReactNode
}

export interface HeroBadgeConfig {
  icon: React.ReactNode
  title: string
  subtitle: string
}

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string
  tagline1?: string
  tagline2?: string
  cardHeading?: string
  cardDescription?: React.ReactNode
  cardCoverImage?: string
  metricValue?: number
  metricLabel?: string
  metricSublabel?: string
  phoneEyebrow?: string
  phoneTitle?: string
  phoneAvatar?: string
  phonePreviewImage?: string
  phonePreviewAlt?: string
  phonePreviewTag?: string
  phoneFileName?: string
  phoneScene?: string
  phoneTimecode?: string
  phoneSubtitle?: [string, string]
  phoneCps?: number
  phoneSourceCps?: number
  phoneCueStatus?: 'PASS' | 'CHECK'
  badges?: [HeroBadgeConfig, HeroBadgeConfig]
  primaryCta?: HeroCtaConfig
  secondaryCta?: HeroCtaConfig
  scrollContainerRef?: React.RefObject<HTMLElement | null>
  scrollDistancePx?: number
}

const DEFAULTS = {
  tagline1: 'Audiovisual translation,',
  tagline2: 'technology, framed.',
  cardHeading: 'The studio is a frame, not a prompt.',
  metricLabel: 'Characters in the final cue',
  metricSublabel: 'Same event, four drafts',
}

export function CinematicHero({
  brandName = 'AVT',
  tagline1 = DEFAULTS.tagline1,
  tagline2 = DEFAULTS.tagline2,
  cardHeading = DEFAULTS.cardHeading,
  cardDescription,
  cardCoverImage,
  metricValue = 38,
  metricLabel = DEFAULTS.metricLabel,
  metricSublabel = DEFAULTS.metricSublabel,
  phoneEyebrow = 'Chapter 4 · §4.3',
  phoneTitle = 'Subtitling',
  phoneAvatar = 'QC',
  phonePreviewImage,
  phonePreviewAlt = 'Video frame',
  phonePreviewTag = '13.5 CPS',
  phoneFileName = 'scene04_es.srt',
  phoneScene = 'SC 04 · TAKE 02',
  phoneTimecode = '00:01:12,400',
  phoneSubtitle = ['Presiento que se aproxima', 'algo terrible.'],
  phoneCps = 13.5,
  phoneSourceCps = 22.5,
  phoneCueStatus = 'PASS',
  badges,
  primaryCta,
  secondaryCta,
  scrollContainerRef,
  scrollDistancePx = 1600,
  className,
  ...props
}: CinematicHeroProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const fitRef = useRef<HTMLDivElement>(null)
  const motion = useMotionEnabled()

  // The assembled hero is taller than a short window (laptop with 125%
  // display scaling), so scale the composition down to whatever height is
  // available instead of letting it overflow under the HUD.
  useEffect(() => {
    const stage = stageRef.current
    const fit = fitRef.current
    if (!stage || !fit) return

    const apply = () => {
      fit.style.scale = '1'
      const content = fit.offsetHeight
      if (!content) return
      const factor = Math.min(1, stage.clientHeight / content)
      fit.style.scale = String(Math.max(0.6, Math.round(factor * 1000) / 1000))
    }

    apply()
    // Watch both the viewport box and the composition itself: the static state
    // adds a motion hint row, which changes the content height without a resize.
    const observer = new ResizeObserver(apply)
    observer.observe(stage)
    observer.observe(fit)
    window.addEventListener('resize', apply)
    document.fonts?.ready.then(apply).catch(() => {})

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', apply)
    }
    // The static fallback adds the motion-hint row, so the composition grows
    // when animations are switched off; re-fit on that change as well.
  }, [motion])

  // Depth layers behind the glass. Each drifts a different distance over the
  // hero's scroll range, so the backdrop separates as the screen assembles.
  const layers = useMemo<ParallaxLayerConfig[]>(
    () => [
      {
        src: cardCoverImage,
        depth: 14,
        className: 'opacity-25',
        style: {
          maskImage: 'radial-gradient(ellipse at 50% 42%, black, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 42%, black, transparent 76%)',
        },
      },
      { depth: 26, style: { background: 'radial-gradient(closest-side, rgba(29,69,184,0.34), transparent 74%)' } },
      { depth: 34, style: { background: 'radial-gradient(closest-side, rgba(124,92,255,0.18), transparent 72%)' } },
      { depth: 46, className: 'bg-grid-theme opacity-60' },
    ],
    [cardCoverImage],
  )

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const title = titleRef.current
    if (!track || !stage || !title) return

    const detectedScroller = scrollContainerRef?.current ?? findScrollContainer(track)
    const scroller = detectedScroller instanceof Window ? undefined : detectedScroller
    const reduced = !motion

    // Scroll distance that puts the title block's centre on the stage's centre.
    // Read from layout offsets, so transforms on the title never feed back in.
    const titleCenterOffset = () =>
      Math.round(stage.clientHeight / 2 - (title.offsetTop + title.offsetHeight / 2))

    let detachTilt: (() => void) | null = null

    const ctx = gsap.context(() => {
      if (reduced) {
        track.style.setProperty('--hero-scroll', '0px')
        gsap.set('.hero-title', { y: 0, autoAlpha: 1 })
        gsap.set(['.screen-shell', '.floating-badge', '.abstract-panel', '.abstract-line'], { autoAlpha: 1, scale: 1, y: 0, x: 0 })
        gsap.set('.device-widget', { autoAlpha: 1, y: 0 })
        gsap.set('.scroll-hint', { autoAlpha: 0 })
        return
      }

      // Frame zero: only the chapter title is on screen.
      track.style.removeProperty('--hero-scroll')
      gsap.set('.hero-title', { y: titleCenterOffset() })
      gsap.set(['.screen-shell', '.floating-badge', '.abstract-panel', '.abstract-line'], { autoAlpha: 0, y: 0, scale: 1 })
      gsap.set('.device-widget', { autoAlpha: 0, y: 12 })
      gsap.set('.scroll-hint', { autoAlpha: 1 })

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: track,
          ...(scroller ? { scroller } : {}),
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          // No invalidateOnRefresh: it re-records the fromTo start values from
          // the live (mid-animation) DOM on every refresh, which collapses the
          // whole sequence to its end state.
        },
      })

      // 1. The title settles from the centre into the header position.
      tl.to('.scroll-hint', { autoAlpha: 0, duration: 0.3 }, 0)
        .fromTo('.hero-title', { y: titleCenterOffset }, { y: 0, duration: 1.1, ease: 'power2.inOut' }, 0)

      // 2. A glass sliver morphs open into the screen, then the panels land.
      .fromTo('.screen-shell', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none' }, 0.12)
        .fromTo(
          '.screen-shell',
          { scaleX: 0.68, scaleY: 0.045, y: 70, borderRadius: 170, transformOrigin: '50% 50%' },
          { scaleX: 1, scaleY: 1, y: 0, borderRadius: 16, duration: 1.25, ease: 'power3.out' },
          0.12,
        )
        .fromTo(
          '.device-widget',
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.09, ease: 'power2.out' },
          0.55,
        )
        .to('.timeline-playhead', { left: '72%', duration: 1.1, ease: 'none' }, 0.9)
        .fromTo(
          '.floating-badge',
          { autoAlpha: 0, y: 20, scale: 0.9 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out' },
          1.0,
        )

      // 3. The abstract lands last.
      .fromTo(
        '.abstract-panel',
        { autoAlpha: 0, y: 56 },
        { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power3.out' },
        1.2,
      )
        .fromTo(
          '.abstract-line',
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
          1.4,
        )
        .to({}, { duration: 0.5 })

      // Depth: the screen drifts against the backdrop for the whole run.
      tl.to('.hero-screen-frame', { yPercent: -4, ease: 'none', duration: 2.6 }, 0)

      // Pointer tilt, so the glass reads as a physical pane.
      const frame = stage.querySelector<HTMLElement>('.hero-screen-frame')
      if (frame) {
        const rotateX = gsap.quickTo(frame, 'rotationX', { duration: 0.7, ease: 'power3.out' })
        const rotateY = gsap.quickTo(frame, 'rotationY', { duration: 0.7, ease: 'power3.out' })
        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return
          const rect = stage.getBoundingClientRect()
          rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 9)
          rotateX(-((event.clientY - rect.top) / rect.height - 0.5) * 7)
        }
        const onLeave = () => {
          rotateX(0)
          rotateY(0)
        }
        stage.addEventListener('pointermove', onMove)
        stage.addEventListener('pointerleave', onLeave)
        detachTilt = () => {
          stage.removeEventListener('pointermove', onMove)
          stage.removeEventListener('pointerleave', onLeave)
        }
      }
    }, trackRef)

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(rafId)
      detachTilt?.()
      ctx.revert()
    }
  }, [scrollContainerRef, scrollDistancePx, motion])

  return (
    <div
      ref={trackRef}
      className={cn('relative w-full', className)}
      style={{ height: `calc(100vh + var(--hero-scroll, ${scrollDistancePx}px))` }}
      {...props}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-background pb-4 pt-20 font-sans text-foreground antialiased">
        <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />

        {/* Everything the glass has to refract, split into drifting layers. */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <ParallaxScrolling scrollTriggerRef={trackRef} layers={layers} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/45 via-background/70 to-background" />
        </div>

        <div ref={stageRef} className="relative z-10 flex h-full w-full items-center justify-center px-4 sm:px-6">
          <div ref={fitRef} className="hero-fit flex w-full flex-col items-center gap-3 sm:gap-4 xl:gap-5">
          {/* Chapter title, the only thing on screen at load. */}
          <div ref={titleRef} className="hero-title relative z-30 flex w-full flex-col items-center text-center">
            <div className="liquid-glass flex items-center gap-2 rounded-full px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(91,140,255,0.9)]" aria-hidden />
              <span className="font-mono text-[14px] tracking-[0.18em] text-paper/80">{brandName}</span>
              <span aria-hidden className="h-2.5 w-px bg-line" />
              <span className="font-mono text-[14px] tracking-[0.16em] text-muted">{phoneEyebrow}</span>
            </div>
            <h1 className="mt-3.5 flex flex-col text-[clamp(2.1rem,5.6vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.035em] sm:mt-4">
              <span className="text-3d-matte">{tagline1}</span>
              <span className="text-silver-matte pb-1">{tagline2}</span>
            </h1>
          </div>

          {/* The screen assembles here. */}
          <div className="relative z-20 flex w-full shrink-0 items-center justify-center">
            <div className="hero-screen [perspective:900px]">
              <div className="hero-screen-frame">
                <div className="screen-shell h-[336px] w-[560px]">
                  <div className="relative h-full w-full overflow-hidden rounded-[10px] bg-[#060a12] ring-1 ring-white/10">
                    <div className="screen-glare pointer-events-none absolute inset-0 z-40" aria-hidden="true" />
                    <SubtitlingLaptop
                      appName={phoneTitle}
                      fileName={phoneFileName}
                      scene={phoneScene || phoneEyebrow}
                      timecode={phoneTimecode}
                      subtitle={phoneSubtitle}
                      image={phonePreviewImage}
                      imageAlt={phonePreviewAlt}
                      cps={phoneCps}
                      sourceCps={phoneSourceCps}
                      status={phoneCueStatus}
                      avatar={phoneAvatar}
                    />
                  </div>
                </div>
              </div>

              {badges && (
                <>
                  <div className="floating-badge absolute right-full top-6 z-30 mr-3 hidden items-center gap-3 rounded-2xl p-3 lg:flex">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-blue-400/35 bg-blue-500/15">
                      {badges[0].icon}
                    </div>
                    <div>
                      <p className="whitespace-nowrap text-[15px] font-bold tracking-tight text-paper">{badges[0].title}</p>
                      <p className="whitespace-nowrap text-[14px] font-medium text-muted">{badges[0].subtitle}</p>
                    </div>
                  </div>

                  <div className="floating-badge absolute bottom-6 left-full z-30 ml-3 hidden items-center gap-3 rounded-2xl p-3 lg:flex">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-indigo-400/35 bg-indigo-500/15">
                      {badges[1].icon}
                    </div>
                    <div>
                      <p className="whitespace-nowrap text-[15px] font-bold tracking-tight text-paper">{badges[1].title}</p>
                      <p className="whitespace-nowrap text-[14px] font-medium text-muted">{badges[1].subtitle}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* The page's abstract, revealed last. */}
          <div className="abstract-panel liquid-glass relative z-30 w-full max-w-[960px] rounded-[22px] px-4 py-4 sm:rounded-[26px] sm:px-6 sm:py-5">
            <div className="grid gap-4 md:grid-cols-[1.55fr_0.95fr] md:gap-7">
              <div className="abstract-line">
                <p className="flex items-center gap-2 font-mono text-[13px] tracking-[0.22em] text-accent">
                  <span className="h-px w-4 bg-accent/60" aria-hidden />
                  ABSTRACT
                </p>
                <h2 className="mt-2 text-[21px] font-bold leading-snug tracking-tight text-paper sm:text-[23px] lg:-e">
                  {cardHeading}
                </h2>
                <p className="mt-1.5 text-[16px] leading-relaxed text-paper/70 sm:text-[17.5px]">
                  {cardDescription}
                </p>
                <p className="mt-2.5 border-t border-line/60 pt-2 font-mono text-[13px] leading-relaxed tracking-[0.08em] text-muted">
                  Mohammed Amine Morhli - Bouada Meryem - Ounaha Nour El Houda
                </p>
              </div>

              <div className="abstract-line flex flex-col justify-between gap-3 md:border-l md:border-line/60 md:pl-6">
                <div>
                  <dl className="grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-2">
                    {[
                      { value: String(metricValue), label: metricLabel },
                      { value: phonePreviewTag, label: 'Reading speed after QC' },
                      { value: '2.8 s', label: 'Cue duration' },
                    ].map((stat) => (
                      <div key={stat.label} className="min-w-0">
                        <dt className="sr-only">{stat.label}</dt>
                        <dd>
                          <p className="font-mono text-[21px] leading-none tabular-nums text-paper sm:-e">{stat.value}</p>
                          <p className="mt-1 text-[13.5px] leading-snug text-muted">{stat.label}</p>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 font-mono text-[13px] leading-relaxed text-muted/80">{metricSublabel}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={primaryCta?.href ?? '#top'}
                    aria-label={primaryCta?.ariaLabel ?? primaryCta?.label ?? 'Start reading'}
                    className="glass-cta glass-cta--primary"
                  >
                    {primaryCta?.label ?? 'Start reading'}
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 8h9.5M8.5 4l4 4-4 4" />
                    </svg>
                  </a>
                  <a
                    href={secondaryCta?.href ?? '#glossary'}
                    aria-label={secondaryCta?.ariaLabel ?? secondaryCta?.label ?? 'Glossary'}
                    className="glass-cta"
                  >
                    {secondaryCta?.label ?? 'Glossary'}
                  </a>
                </div>
              </div>
            </div>

            {!motion && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/60 pt-3">
                <p className="font-mono text-[13px] leading-relaxed tracking-[0.1em] text-muted">
                  Scroll animations are off: your system asks for reduced motion.
                </p>
                <button
                  type="button"
                  onClick={() => setMotionEnabled(true)}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-line/70 bg-paper/5 px-3 py-1 font-mono text-[13px] tracking-[0.16em] text-paper/80 transition-colors hover:text-paper"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(242,180,85,0.8)]" aria-hidden />
                  ENABLE ANIMATIONS
                </button>
              </div>
            )}
          </div>
          </div>
        </div>

        <div className="scroll-hint pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-2">
          <span className="font-mono text-[13px] tracking-[0.26em] text-muted/80">SCROLL TO ASSEMBLE</span>
          <span className="h-6 w-px bg-gradient-to-b from-line to-transparent" aria-hidden />
        </div>

      </div>
    </div>
  )
}

function findScrollContainer(el: HTMLElement | null): HTMLElement | Window {
  let node = el?.parentElement ?? null
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = window.getComputedStyle(node)
    if (/(auto|scroll|overlay)/.test(overflowY) && node.scrollHeight > node.clientHeight) {
      return node
    }
    node = node.parentElement
  }
  return window
}
