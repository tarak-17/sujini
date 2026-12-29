import { CONFIG } from '../config'
import { Reveal } from './Reveal'

// Deep-wine feature card for the reception, with sparkles and corner blooms.
export function Reception() {
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <div className="recept">
            <div className="bloom" style={{ top: '-40px', left: '-40px', background: 'radial-gradient(circle,#c08a86,transparent 60%)' }} />
            <div className="bloom" style={{ bottom: '-40px', right: '-40px', background: 'radial-gradient(circle,#c6a662,transparent 60%)' }} />
            {[...Array(8)].map((_, i) => (
              <div key={i} className="spark" style={{
                width: (3 + (i % 4)) + 'px', height: (3 + (i % 4)) + 'px',
                left: (10 + i * 11) + '%', top: ((i * 37) % 90) + '%',
                animation: 'sealPulse ' + (2 + (i % 3)) + 's ease-in-out infinite',
              }} />
            ))}
            <svg className="glass" viewBox="0 0 24 24" fill="none" stroke="#f3d9a7" strokeWidth="1.4">
              <path d="M8 3h8l-1 7a3 3 0 01-6 0L8 3zM12 17v4M8 21h8" />
            </svg>
            <div className="r-sub">you are invited to the</div>
            <h2>Grand Reception</h2>
            <div className="r-line">{CONFIG.events[2].date}</div>
            <div className="r-line">7:00 PM · Dinner &amp; Dancing</div>
            <div className="r-line" style={{ opacity: 0.85 }}>Grand Ballroom, [Venue Name]</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
