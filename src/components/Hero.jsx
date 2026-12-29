import { CONFIG } from '../config'
import { Heart } from './Heart'
import aisle from '../assets/aisle.webp'

// First screen: the church aisle the doors open onto, then the invitation text.
export function Hero({ opened }) {
  return (
    <section id="hero" className={opened ? 'show' : ''}>
      <div className="hero-photo"><img src={aisle} alt="Church aisle dressed for a wedding" /></div>
      <div className="wrap">
        <p className="together">Together with their families</p>
        <h1 className="nm"><span className="ink">{CONFIG.names[0]}</span></h1>
        <p className="amp">&amp;</p>
        <h1 className="nm"><span className="ink">{CONFIG.names[1]}</span></h1>
        <Heart />
        <p className="invite-line">{CONFIG.inviteLine}</p>
        <p className="hero-date">{CONFIG.heroDate.map((t) => <span key={t}>{t}</span>)}</p>
        <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </div>
    </section>
  )
}
