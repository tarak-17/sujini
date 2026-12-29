import { CONFIG } from '../config'
import { pad } from '../svg'
import { Reveal } from './Reveal'

// Wax-sealed envelope that opens on tap, a live countdown, and Add-to-Calendar.
export function SaveTheDate({ cd, envOpen, setEnvOpen, burst }) {
  const d = CONFIG.dateLabel

  const gcal = () => {
    const basic = (dt) => {
      const x = new Date(dt)
      return `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`
    }
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(`${CONFIG.groom} & ${CONFIG.bride} — Wedding`) +
      '&dates=' + basic(CONFIG.weddingDate) + '/' + basic(CONFIG.endDate) +
      '&details=' + encodeURIComponent('We joyfully invite you to celebrate our wedding.') +
      '&location=' + encodeURIComponent(`${CONFIG.venueName}, ${CONFIG.venueAddr}`)
  }

  const toggle = () => setEnvOpen((o) => { if (!o) burst(10); return !o })

  return (
    <section>
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">Save the Date</Reveal>
        <Reveal tag="h2" className="sec-title">Our Wedding Day</Reveal>

        <Reveal className={'envelope' + (envOpen ? ' open' : '')}>
          <div onClick={toggle} style={{ position: 'absolute', inset: 0 }}>
            <div className="env-body" />
            <div className="letter">
              <div className="date-big">{d.dow}</div>
              <div className="date-num">{d.day}</div>
              <div className="date-big">{d.monyr}</div>
              <div className="date-sm" style={{ marginTop: '6px' }}>{d.sub}</div>
            </div>
            <div className="env-pocket" />
            <div className="flap" />
          </div>
        </Reveal>
        <p className="env-hint" style={{ opacity: envOpen ? 0 : 1 }}>tap the envelope to open</p>

        <Reveal className="count">
          <div className="cbox"><div className="cnum">{cd.d}</div><div className="clab">Days</div></div>
          <div className="cbox"><div className="cnum">{cd.h}</div><div className="clab">Hours</div></div>
          <div className="cbox"><div className="cnum">{cd.m}</div><div className="clab">Minutes</div></div>
          <div className="cbox"><div className="cnum">{cd.s}</div><div className="clab">Seconds</div></div>
        </Reveal>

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
