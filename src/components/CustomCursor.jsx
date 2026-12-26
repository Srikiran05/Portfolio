import { useEffect, useRef } from 'react'

const BEAD_COUNT = 16

export default function CustomCursor({ isLight }) {
  const canvasRef = useRef(null)
  const lightRef = useRef(isLight)

  useEffect(() => {
    lightRef.current = isLight
  }, [isLight])

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    document.body.classList.add('has-custom-cursor')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let tx = -100
    let ty = -100
    let visible = false
    let pressed = false
    let hoverLabel = ''
    let pillWidth = 0
    let pillAlpha = 0

    const beads = Array.from({ length: BEAD_COUNT }, () => ({ x: -100, y: -100 }))

    const onMove = (e) => {
      if (!visible) {
        beads.forEach((b) => {
          b.x = e.clientX
          b.y = e.clientY
        })
      }
      tx = e.clientX
      ty = e.clientY
      visible = true
      const el = e.target?.closest?.('[data-cursor]')
      hoverLabel = el ? el.getAttribute('data-cursor') || '' : ''
    }

    const onDown = () => { pressed = true }
    const onUp = () => { pressed = false }
    const onLeave = () => { visible = false; hoverLabel = '' }
    const onEnter = () => { visible = true }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    let rafId = 0

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      if (document.hidden) return

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (!visible) return

      // Spring-follow bead chain physics
      beads[0].x += (tx - beads[0].x) * 0.52
      beads[0].y += (ty - beads[0].y) * 0.52
      for (let i = 1; i < BEAD_COUNT; i++) {
        beads[i].x += (beads[i - 1].x - beads[i].x) * 0.44
        beads[i].y += (beads[i - 1].y - beads[i].y) * 0.44
      }

      const isLightNow = lightRef.current
      const inkRgb = isLightNow ? '11,11,14' : '245,245,240'
      const pillBg = isLightNow ? '#0b0b0e' : '#f5f5f0'
      const pillFg = isLightNow ? '#f3f3ee' : '#050507'

      const scale = pressed ? 0.82 : 1
      const hasLabel = hoverLabel.length > 0

      // Smooth pill transition
      const targetPillW = hasLabel ? Math.max(58, hoverLabel.length * 8 + 26) : 0
      pillWidth += (targetPillW - pillWidth) * 0.24
      pillAlpha += ((hasLabel ? 1 : 0) - pillAlpha) * 0.22

      // Draw diminishing bead chain behind the pointer
      const beadFade = hasLabel ? 0.42 : 1
      for (let i = BEAD_COUNT - 1; i >= 0; i--) {
        const k = 1 - i / BEAD_COUNT
        const r = Math.max(0.85, k * 4.8) * scale
        ctx.fillStyle = `rgba(${inkRgb}, ${k * 0.82 * beadFade})`
        ctx.beginPath()
        ctx.arc(beads[i].x, beads[i].y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Hover label pill (theme-matched monochrome)
      if (pillAlpha > 0.04 && pillWidth > 12) {
        const h = 26 * scale
        const w = pillWidth * scale
        ctx.save()
        ctx.globalAlpha = pillAlpha
        ctx.fillStyle = pillBg
        ctx.beginPath()
        ctx.roundRect(beads[0].x - w / 2, beads[0].y - h / 2, w, h, h / 2)
        ctx.fill()
        if (hasLabel) {
          ctx.fillStyle = pillFg
          ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(hoverLabel, beads[0].x, beads[0].y + 0.5)
        }
        ctx.restore()
      }
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none"
    />
  )
}
