import { MONOGRAM } from '../svg'

// The opening chapel doors with the wax-seal monogram.
export function Gate({ opened, onOpen }) {
  return (
    <div id="gate" className={opened ? 'open' : ''}>
      <div className="doors">
        <div className="door left"><div className="door-glass" /></div>
        <div className="door right"><div className="door-glass" /></div>
        <div className="seal" role="button" aria-label="Open invitation" onClick={onOpen}>
          <svg viewBox="0 0 100 100" fill="none" dangerouslySetInnerHTML={{ __html: MONOGRAM }} />
        </div>
        <div className="gate-cta">
          <div className="sub">together with joy</div>
          <div className="tap">tap the seal to open</div>
        </div>
      </div>
    </div>
  )
}
