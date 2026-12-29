import { CONFIG } from '../config'
import { Reveal } from './Reveal'
import { Carousel } from './Carousel'

// Swipeable cards, one per wedding event.
export function Events() {
  return (
    <section>
      <div className="wrap">
        <Reveal tag="p" className="eyebrow">Join us to celebrate</Reveal>
        <Reveal tag="h2" className="sec-title">Wedding Events</Reveal>
      </div>
      <Carousel
        items={CONFIG.events}
        cardSelector=".ev-card"
        renderItem={(ev, i) => (
          <div className="ev-card" key={i}>
            <div className="ev-top">
              <div className="scene" style={{ background: ev.bg }} />
              <div className="ev-ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="#6e2f3a" strokeWidth="1.5"
                  dangerouslySetInnerHTML={{ __html: ev.icon }} />
              </div>
            </div>
            <div className="ev-body">
              <div className="ev-name">{ev.name}</div>
              <div className="ev-meta">{ev.date}<br />{ev.time}</div>
              <div className="ev-place">{ev.place}</div>
              <div className="dress"><span className="swatch" style={{ background: ev.swatch }} />{ev.dress}</div>
            </div>
          </div>
        )}
      />
    </section>
  )
}
