import { useEffect, useRef } from 'react'
import anime from 'animejs'
import { PROFILE } from '../data/portfolio'

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null)
  const counterRef = useRef(null)
  const barRef = useRef(null)
  const topCurtainRef = useRef(null)
  const bottomCurtainRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onComplete()
      return
    }

    const progress = { value: 0 }
    let finished = false
    const finishOnce = () => {
      if (finished) return
      finished = true
      onComplete()
    }

    const tl = anime.timeline({
      complete: finishOnce,
    })

    tl.add({
      targets: progress,
      value: 100,
      duration: 1100,
      easing: 'easeInOutExpo',
      update: () => {
        const n = Math.round(progress.value)
        if (counterRef.current) {
          counterRef.current.textContent = String(n).padStart(3, '0')
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${n / 100})`
        }
      },
    })
      .add({
        targets: contentRef.current,
        opacity: [1, 0],
        translateY: [0, -20],
        duration: 320,
        easing: 'easeInCubic',
      })
      .add(
        {
          targets: topCurtainRef.current,
          translateY: ['0%', '-100%'],
          duration: 650,
          easing: 'easeInOutQuart',
        },
        '-=120',
      )
      .add(
        {
          targets: bottomCurtainRef.current,
          translateY: ['0%', '100%'],
          duration: 650,
          easing: 'easeInOutQuart',
        },
        '-=650',
      )

    // Safety fallback so curtains never stall if a tab is backgrounded
    const safety = setTimeout(finishOnce, 2600)

    return () => {
      clearTimeout(safety)
      tl.pause()
    }
  }, [onComplete])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] pointer-events-none select-none"
      aria-hidden="true"
    >
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#050507] border-b border-white/10 will-change-transform"
      />
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#050507] will-change-transform"
      />
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 text-[#F5F5F0]"
      >
        <div className="flex items-center justify-between font-mono-tech text-xs tracking-[0.2em] uppercase text-white/60">
          <span>{PROFILE.brand}® PORTFOLIO</span>
          <span>2026 EDITION</span>
        </div>

        <div className="flex flex-col items-start gap-4">
          <div className="flex items-baseline gap-2">
            <span
              ref={counterRef}
              className="font-display text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tight tabular-nums leading-none"
            >
              000
            </span>
            <span className="font-mono-tech text-sm sm:text-base text-[#CCFF00]">%</span>
          </div>
          <div className="w-full max-w-md h-[2px] bg-white/10 overflow-hidden">
            <div
              ref={barRef}
              className="h-full w-full bg-[#CCFF00] origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.18em] text-white/45">
          <span>Initializing WebGL &amp; Motion</span>
          <span className="text-[#CCFF00]">Guntur, IN</span>
        </div>
      </div>
    </div>
  )
}
