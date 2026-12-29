import { CONFIG } from '../config'
import { EMBLEM } from '../svg'
import { Reveal, useTypewriter } from './Reveal'

// First screen: emblem, families line, the two names typed out, and the invite line.
export function Hero({ opened }) {
  const groomTyped = useTypewriter(CONFIG.groom, opened)
  const brideTyped = useTypewriter(CONFIG.bride, opened && groomTyped === CONFIG.groom)

  return (
    <section id="hero">
      <div className="wrap">
        <Reveal className="arch">
          <div className="bg" />
          <svg className="leaf" style={{ top: '6px', left: '6px', width: '60px' }} viewBox="0 0 80 80">
            <g fill="#8a9a7f" opacity=".7">
              <ellipse cx="20" cy="22" rx="14" ry="6" transform="rotate(40 20 22)" />
              <ellipse cx="38" cy="14" rx="12" ry="5" transform="rotate(10 38 14)" />
            </g>
          </svg>
          <svg className="leaf" style={{ bottom: '4px', right: '6px', width: '60px' }} viewBox="0 0 80 80">
            <g fill="#c08a86" opacity=".7">
              <circle cx="40" cy="46" r="11" />
              <circle cx="40" cy="46" r="5" fill="#a9655f" />
              <ellipse cx="60" cy="58" rx="12" ry="5" fill="#8a9a7f" transform="rotate(-30 60 58)" />
            </g>
          </svg>
        </Reveal>

        <svg className="emblem" style={{ margin: '14px auto 0', display: 'block' }} viewBox="0 0 60 60" fill="none"
          dangerouslySetInnerHTML={{ __html: EMBLEM }} />

        <Reveal tag="p" className="together">Together with their families</Reveal>

        <h1 className="nm">
          {groomTyped}
          {opened && groomTyped !== CONFIG.groom && <span className="cursor">&nbsp;</span>}
        </h1>
        <Reveal tag="p" className="par">son of <b>{CONFIG.groomParents}</b></Reveal>

        <Reveal className="amp">&amp;</Reveal>

        <h1 className="nm">
          {brideTyped}
          {groomTyped === CONFIG.groom && brideTyped !== CONFIG.bride && <span className="cursor">&nbsp;</span>}
        </h1>
        <Reveal tag="p" className="par">daughter of <b>{CONFIG.brideParents}</b></Reveal>

        <Reveal tag="p" className="invite-line">joyfully invite you to celebrate their<br />holy matrimony</Reveal>

        <Reveal className="scrolldown">
          <span>scroll</span>
          <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 9l6 6 6-6" /></svg>
        </Reveal>
      </div>
    </section>
  )
}
