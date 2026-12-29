import { useState } from 'react'
import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import { Heart } from './Heart'
import { Countdown } from './Countdown'
import seal from '../assets/seal.webp'

// Wax-sealed envelope that opens on tap, a live countdown, and Add-to-Calendar.
export function SaveTheDate({ envOpen, setEnvOpen, burst }) {
  const d = CONFIG.dateLabel

  const gcal = () => {
    const utc = (dt) => new Date(dt).toISOString().replace(/[-:]|\.\d+/g, '')
    const [wedding, reception] = CONFIG.events
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(`${CONFIG.names.join(' & ')} Wedding`) +
      '&dates=' + utc(CONFIG.weddingDate) + '/' + utc(CONFIG.endDate) +
      '&details=' + encodeURIComponent(`Reception: ${reception.time}, ${reception.place}`) +
      '&location=' + encodeURIComponent(wedding.address)
  }

  // the envelope invites a tap until it has been opened once
  const [found, setFound] = useState(false)
  const toggle = (e) => {
    if (!envOpen) {
      const r = e.currentTarget.getBoundingClientRect()
      navigator.vibrate?.(15)
      setTimeout(() => burst(12, { x: r.left + r.width / 2, y: r.top + r.height * 0.45 }), 600)
    }
    setFound(true)
    setEnvOpen(!envOpen)
  }

  return (
    <section>
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">Save the Date</Reveal>
        <Reveal tag="h2" className="sec-title">Our Wedding Day</Reveal>
        <Heart />

        <Reveal className={'env-stage' + (found ? '' : ' calling')} visible={0.6}>
          <div className="env-nudge">
          <span className="env-glow" />
          <button type="button" className={'envelope' + (envOpen ? ' open' : '')} onClick={toggle}
            aria-expanded={envOpen} aria-label={envOpen ? 'Close the envelope' : 'Open the envelope to see the date'}>
            <span className="env-back" />
            <span className="letter">
              <span className="date-big">{d.dow}</span>
              <span className="date-num">{d.day}</span>
              <span className="date-big">{d.monyr}</span>
              <span className="date-sm">{d.sub}</span>
            </span>
            <span className="env-pocket"><i /></span>
            <span className="flap">
              <span className="flap-in" />
              <span className="flap-out"><i /></span>
              <span className="flap-seal"><i /><i /><img src={seal} alt="" /></span>
            </span>
          </button>
          </div>
          <p className={'env-hint' + (envOpen ? ' off' : '')}>
            <span>A little something is sealed inside for you</span>
            <b>Tap to break the seal</b>
          </p>
        </Reveal>

        <Reveal className="count"><Countdown /></Reveal>

        <Reveal className="center mt">
          <a className="btn sage" href={gcal()} target="_blank" rel="noopener">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M3 10h18M8 2v4M16 2v4" />
            </svg>
            Add to Calendar
          </a>
        </Reveal>
      </div>
    </section>
  )
}
