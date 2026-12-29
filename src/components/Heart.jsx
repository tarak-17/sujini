// A small beating heart between two fine gold lines, used under headings.
export function Heart({ className = '' }) {
  return (
    <div className={'heart ' + className} aria-hidden="true">
      <svg viewBox="0 0 24 22"><path d="M12 21C5 15.4 1 11.700 1 7.200 1 3.800 3.700 1 7 1c2 0 3.900 1 5 2.700C13.100 2 15 1 17 1c3.300 0 6 2.800 6 6.200 0 4.500-4 8.200-11 13.800z" /></svg>
    </div>
  )
}
