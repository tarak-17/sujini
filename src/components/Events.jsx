import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import { Heart } from './Heart'
import { Fireworks } from './Fireworks'
import curtain from '../assets/curtain.webp'
import eucalyptus from '../assets/eucalyptus.webp'
import sprig from '../assets/sprig.webp'

const directions = (to) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(to)

// Where the light bulbs are in the evening photo (% across, % down), so they can twinkle.
const BULBS = [[75,21.3],[12.8,20.8],[22.8,33.8],[67.8,34.7],[63.3,41.7],[29.4,40.3],[41.1,49.5],[53.9,49.5],[83.3,25],[34.4,55.1],[61.1,54.6],[86.1,17.6],[75.6,29.2],[72.8,44.4]]

// The day as a journey: curtains part on a bright morning arch, the sun crosses the sky,
// then the evening lights switch on one by one under fireworks.
export function Events({ showToast }) {
  const [wedding, reception] = CONFIG.events
  const copy = (ev) => {
    const done = () => showToast('Address copied ✓'), fail = () => showToast('Could not copy the address')
    if (navigator.clipboard) navigator.clipboard.writeText(ev.address).then(done, fail)
    else fail()
  }

  const arch = (ev, mood) => (
    <Reveal tag="article" className={'arch-card ' + mood}>
      <div className="arch-shape">
        <Reveal className="arch-photo" visible={0.5}>
          <img className="scene" src={ev.photo} alt="" loading="lazy" decoding="async" />
          {mood === 'morning' ? (
            <>
              <i className="rays" />
              <img className="curtain l" src={curtain} alt="" />
              <img className="curtain r" src={curtain} alt="" />
            </>
          ) : (
            <>
              <i className="night" />
              {BULBS.map(([x, y], i) => (
                <i className="bulb" key={i} style={{ left: x + '%', top: y + '%', animationDelay: `${0.5 + i * 0.13}s, ${1.4 + ((i * 1.7) % 4)}s` }} />
              ))}
              <Fireworks />
            </>
          )}
        </Reveal>
        <div className="arch-body">
          <p className="arch-lead">{ev.lead}</p>
          <h3>{ev.name}</h3>
          <p className="arch-time">{ev.time}</p>
          <p className="arch-date">{ev.date}</p>
          <p className="arch-venue">{ev.place}</p>
          {ev.address && <p className="arch-addr">{ev.address}</p>}
          {ev.note && <p className="arch-date"><i>{ev.note}</i></p>}
          <div className="map-btns">
            <a className="btn solid" href={directions(ev.mapTo)} target="_blank" rel="noopener" aria-label={`Directions to the ${ev.name}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" />
              </svg>
              Get Directions
            </a>
            {ev.address && <button type="button" className="btn" onClick={() => copy(ev)}>Copy Address</button>}
          </div>
        </div>
      </div>
      {mood === 'morning'
        ? <><img className="spray a" src={eucalyptus} alt="" loading="lazy" /><img className="spray b" src={sprig} alt="" loading="lazy" /></>
        : <img className="spray c" src={eucalyptus} alt="" loading="lazy" />}
    </Reveal>
  )

  return (
    <section className="day">
      <Reveal className="wrap">
        <p className="eyebrow">Join us to celebrate</p>
        <h2 className="sec-title">From Morning Vows<br />to Evening Lights</h2>
        <Heart />
      </Reveal>
      <div className="day-grid">
        {arch(wedding, 'morning')}
        <Reveal className="sky" visible={0.8}>
          <div className="sky-path" aria-hidden="true">
            <svg viewBox="0 0 300 120" fill="none"><path d="M20 108A130 96 0 0 1 280 108" stroke="#c6a662" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" /></svg>
            <div className="orbit"><span className="sun" /><span className="moon" /></div>
          </div>
          <p><span>{wedding.time}</span><span>{reception.time}</span></p>
        </Reveal>
        {arch(reception, 'evening')}
      </div>
    </section>
  )
}
