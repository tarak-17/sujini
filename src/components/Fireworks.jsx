import { useRef, useEffect } from 'react'

const COLOURS = ['255,214,130', '255,240,214', '255,170,150', '255,196,90']

// Gold fireworks for the night sky of the evening photo. Runs only while on screen.
export function Fireworks({ delay = 2600 }) {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current, ctx = cv.getContext('2d')
    const rnd = (a, b) => a + Math.random() * (b - a)
    let W, H, raf = 0, last = 0, next = 0, rockets = [], sparks = []

    const start = () => {
      const r = Math.min(devicePixelRatio || 1, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * r; cv.height = H * r
      ctx.setTransform(r, 0, 0, r, 0, 0)
      ctx.lineCap = 'round'
      last = performance.now()
      next = Math.max(next, last + delay)
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(frame)
    }
    const explode = (x, y, c) => {
      const n = 54, v = rnd(105, 150) * (W / 360)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + rnd(-0.05, 0.05), k = i % 3 ? rnd(0.86, 1) : rnd(0.4, 0.62)
        sparks.push({ x, y, vx: Math.cos(a) * v * k, vy: Math.sin(a) * v * k, life: 0, max: rnd(1.3, 2.1), c })
      }
      sparks.push({ x, y, vx: 0, vy: 0, life: 0, max: 0.35, c, flash: true })
    }
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (now > next) {
        rockets.push({ x: rnd(0.36, 0.64) * W, y: H * 0.95, to: rnd(0.26, 0.42) * H, c: COLOURS[(Math.random() * 4) | 0] })
        next = now + rnd(1300, 2600)
      }
      ctx.clearRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'lighter'
      rockets = rockets.filter((r) => {
        r.y -= (r.y - r.to + 30) * 2.4 * dt
        ctx.strokeStyle = `rgba(${r.c},.8)`; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y + 14); ctx.stroke()
        if (r.y > r.to) return true
        explode(r.x, r.y, r.c)
        return false
      })
      const drag = Math.exp(-1.25 * dt)
      sparks = sparks.filter((s) => {
        s.life += dt
        const k = 1 - s.life / s.max
        if (k <= 0) return false
        if (s.flash) {
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 90)
          g.addColorStop(0, `rgba(${s.c},${0.55 * k})`); g.addColorStop(1, `rgba(${s.c},0)`)
          ctx.fillStyle = g; ctx.fillRect(s.x - 90, s.y - 90, 180, 180)
          return true
        }
        s.vx *= drag; s.vy = s.vy * drag + 22 * dt
        s.x += s.vx * dt; s.y += s.vy * dt
        const twinkle = k < 0.45 ? rnd(0.3, 1) : 1
        ctx.strokeStyle = `rgba(${s.c},${Math.min(1, k * 1.5) * twinkle})`; ctx.lineWidth = 0.7 + 1.4 * k
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 0.13, s.y - s.vy * 0.13); ctx.stroke()
        return true
      })
      ctx.globalCompositeOperation = 'source-over'
      raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); else cancelAnimationFrame(raf) }, { threshold: 0.3 })
    io.observe(cv)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [delay])
  return <canvas className="fireworks" ref={ref} aria-hidden="true" />
}
