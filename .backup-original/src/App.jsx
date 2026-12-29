import { useState, useEffect, useRef, useCallback } from 'react'
import { CONFIG } from './config'
import { CORNER_SVG, pad } from './svg'
import { usePetals } from './usePetals'

import { Gate } from './components/Gate'
import { Hero } from './components/Hero'
import { Verse } from './components/Verse'
import { SaveTheDate } from './components/SaveTheDate'
import { Story } from './components/Story'
import { Events } from './components/Events'
import { Gallery } from './components/Gallery'
import { Reception } from './components/Reception'
import { Location } from './components/Location'
import { Rsvp } from './components/Rsvp'
import { Closing } from './components/Closing'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [gone, setGone] = useState(false)
  const [envOpen, setEnvOpen] = useState(false)
  const [cd, setCd] = useState({ d: '00', h: '00', m: '00', s: '00' })
  const [rsvp, setRsvp] = useState({ name: '', attend: 'Joyfully accepts', guests: '1', note: '' })
  const [rsvpSent, setRsvpSent] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [toast, setToast] = useState('')

  const { ref: petalsRef, burst } = usePetals()
  const audioRef = useRef(null)
  const toastTimer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2000)
  }, [])

  // lock page scroll until the invitation is opened
  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
  }, [opened])

  // live countdown to the wedding
  useEffect(() => {
    const target = new Date(CONFIG.weddingDate).getTime()
    const tick = () => {
      let d = target - Date.now()
      if (d < 0) d = 0
      setCd({
        d: pad(Math.floor(d / 864e5)),
        h: pad(Math.floor((d % 864e5) / 36e5)),
        m: pad(Math.floor((d % 36e5) / 6e4)),
        s: pad(Math.floor((d % 6e4) / 1e3)),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  // left/right arrow keys scroll whichever carousel is nearest the viewport centre
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const rails = document.querySelectorAll('.rail')
      const vpc = window.innerHeight / 2
      let best = null, bd = Infinity
      rails.forEach((r) => {
        const rc = r.getBoundingClientRect()
        const c = rc.top + rc.height / 2
        const d = Math.abs(c - vpc)
        if (d < bd && rc.top < window.innerHeight && rc.bottom > 0) { bd = d; best = r }
      })
      if (best) best.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * best.clientWidth * 0.8, behavior: 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openGate = () => {
    if (opened) return
    setOpened(true)
    burst(26)
    setTimeout(() => setGone(true), 1700)
    if (CONFIG.songSrc && audioRef.current) {
      const a = audioRef.current
      a.volume = 0
      const pr = a.play()
      if (pr && pr.then) {
        pr.then(() => {
          setPlaying(true)
          let v = 0
          const iv = setInterval(() => { v += 0.05; a.volume = Math.min(1, v); if (v >= 1) clearInterval(iv) }, 70)
        }).catch(() => {})
      }
    }
  }

  const toggleMusic = () => {
    if (!CONFIG.songSrc) { showToast('Add a song file in /public to enable music'); return }
    const a = audioRef.current
    if (!a) return
    if (a.paused) { a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) }
  }

  return (
    <>
      <svg className="corner tl" viewBox="0 0 200 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CORNER_SVG }} />
      <svg className="corner tr" viewBox="0 0 200 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CORNER_SVG }} />
      <svg className="corner bl" viewBox="0 0 200 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CORNER_SVG }} />
      <svg className="corner br" viewBox="0 0 200 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CORNER_SVG }} />

      <div id="petals" ref={petalsRef} />

      {!gone && <Gate opened={opened} onOpen={openGate} />}

      <main className={opened ? 'show' : ''}>
        <Hero opened={opened} />
        <Verse text={CONFIG.verses.main.text} reference={CONFIG.verses.main.ref} />
        <SaveTheDate cd={cd} envOpen={envOpen} setEnvOpen={setEnvOpen} burst={burst} />
        <Story />
        <Events />
        <Gallery />
        <Reception />
        <Location showToast={showToast} />
        <Rsvp rsvp={rsvp} setRsvp={setRsvp} sent={rsvpSent} setSent={setRsvpSent} burst={burst} />
        <Closing />
      </main>

      {opened && (
        <div id="music" className={playing ? 'playing' : ''} role="button" aria-label="Toggle music" onClick={toggleMusic}>
          <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
          </svg>
          <div className="bars"><i /><i /><i /><i /></div>
        </div>
      )}
      <audio ref={audioRef} loop preload="none">
        {CONFIG.songSrc ? <source src={CONFIG.songSrc} type="audio/mpeg" /> : null}
      </audio>

      <div className={'toast' + (toast ? ' show' : '')}>{toast}</div>
    </>
  )
}
