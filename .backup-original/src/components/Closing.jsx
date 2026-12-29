import { CONFIG } from '../config'
import { EMBLEM } from '../svg'
import { Reveal } from './Reveal'

// Final blessing with the couple's names and family line.
export function Closing() {
  return (
    <section id="closing">
      <div className="wrap">
        <Reveal>
          <svg className="emblem" style={{ margin: '0 auto 10px', display: 'block', width: '54px', height: '54px' }}
            viewBox="0 0 60 60" fill="none" dangerouslySetInnerHTML={{ __html: EMBLEM }} />
          <p className="verse">“{CONFIG.verses.close.text}”<span className="ref">{CONFIG.verses.close.ref}</span></p>
          <div className="divider">
            <svg className="emblem" viewBox="0 0 60 60" fill="none"><circle cx="30" cy="30" r="6" fill="#c6a662" /></svg>
          </div>
          <p className="serif" style={{ fontSize: '20px', color: 'var(--ink)' }}>We can't wait to celebrate with you</p>
          <div className="closing-names">{CONFIG.groom} &amp; {CONFIG.bride}</div>
          <p className="fam">{CONFIG.familyLine}</p>
        </Reveal>
      </div>
    </section>
  )
}
