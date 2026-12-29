import { useState, useEffect, useRef, useCallback } from 'react'
import { CONFIG } from './config'
import { usePetals } from './usePetals'

import { Gate } from './components/Gate'
import { Hero } from './components/Hero'
import { Verse } from './components/Verse'
import { SaveTheDate } from './components/SaveTheDate'
import { Story } from './components/Story'
import { Events } from './components/Events'
import { Gallery } from './components/Gallery'
import { Closing } from './components/Closing'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [gone, setGone] = useState(false)
  const [envOpen, setEnvOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [toast, setToast] = useState('')

  const { ref: petalsRef, burst } = usePetals(gone)
  const audioRef = useRef(null)
  const toastTimer = useRef(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2000)
  }, [])

  // lock page scroll until the invitation is opened
  useEffect(() => {
    history.scrollRestoration = 'manual'
    document.body.classList.toggle('locked', !opened)
  }, [opened])

  const openGate = () => {
    if (opened) return
    setOpened(true)
    setTimeout(() => setGone(true), 3400)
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
    const a = audioRef.current
    if (!a) return
    if (a.paused) { a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) }
  }

  return (
    <>
      <canvas id="petals" ref={petalsRef} aria-hidden="true" />

      {!gone && <Gate opened={opened} onOpen={openGate} />}

      <main className={opened ? 'show' : ''}>
        <Hero opened={opened} />
        <Verse text={CONFIG.verses.main.text} reference={CONFIG.verses.main.ref} />
        <SaveTheDate envOpen={envOpen} setEnvOpen={setEnvOpen} burst={burst} />
        {CONFIG.story.length > 0 && <Story />}
        <Events showToast={showToast} />
        <Gallery />
        <Closing />
      </main>

      {opened && CONFIG.songSrc && (
        <button type="button" id="music" className={playing ? 'playing' : ''} aria-label="Toggle music" onClick={toggleMusic}>
          <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
          </svg>
          <div className="bars"><i /><i /><i /><i /></div>
        </button>
      )}
      <audio ref={audioRef} loop preload="none">
        {CONFIG.songSrc ? <source src={CONFIG.songSrc} type="audio/mpeg" /> : null}
      </audio>

      <div className={'toast' + (toast ? ' show' : '')}>{toast}</div>
    </>
  )
}
