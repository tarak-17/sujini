// =======================================================================
//  EDIT EVERYTHING ABOUT YOUR WEDDING HERE — this is the only file you
//  usually need to touch. The whole invitation reads from this object.
// =======================================================================

export const CONFIG = {
  groom: 'Daniel',
  bride: 'Grace',
  groomParents: "Mr. & Mrs. [Groom's Parents]",
  brideParents: "Mr. & Mrs. [Bride's Parents]",
  familyLine: 'With love, the [Groom] & [Bride] families',

  weddingDate: '2027-06-12T15:00:00', // ceremony start (local time) — drives the countdown
  endDate: '2027-06-12T22:00:00',

  dateLabel: { dow: 'SATURDAY', day: '12', monyr: 'JUNE 2027', sub: 'Ceremony at 3:00 in the afternoon' },

  venueName: "St. Mary's Church",
  venueAddr: '[Full venue address, City — PIN]',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=St+Marys+Church',

  // To enable background music: put a file in /public (e.g. public/song.mp3)
  // and set songSrc to 'song.mp3'. Leave '' for no music.
  songSrc: '',

  verses: {
    main: {
      text: 'Love is patient, love is kind. It always protects, always trusts, always hopes, always perseveres. Love never fails.',
      ref: '1 Corinthians 13 : 4–8',
    },
    close: {
      text: 'Therefore what God has joined together, let no one separate.',
      ref: 'Mark 10 : 9',
    },
  },

  story: [
    { when: 'The First Meeting', title: 'Where it all started', text: 'A short line about how you two first met. Replace me with your real story.' },
    { when: 'Falling in Love', title: 'Two hearts, one path', text: 'A sweet memory — your first trip, a favourite place, the moment you knew.' },
    { when: 'The Proposal', title: 'Forever starts here', text: 'How the question was asked, and the happy “yes”. Make it yours.' },
  ],

  events: [
    {
      name: 'Holy Ceremony', date: 'Saturday, 12 June 2027', time: '3:00 PM',
      place: "St. Mary's Church, [City]", dress: 'Formal · Soft pastels', swatch: '#eadfce',
      bg: 'radial-gradient(circle at 40% 30%,#f3e1dc,#e4c9c3)',
      icon: '<path d="M12 3l7 6v12H5V9l7-6z"/><path d="M12 3v6M9 9h6M10 21v-5h4v5"/>',
    },
    {
      name: 'Cocktail Hour', date: 'Saturday, 12 June 2027', time: '5:30 PM',
      place: 'Garden Terrace, [Venue]', dress: 'Cocktail · Champagne', swatch: '#c6a662',
      bg: 'radial-gradient(circle at 60% 40%,#efe7d6,#dcc9a8)',
      icon: '<path d="M7 3h10l-1 6a4 4 0 01-8 0L7 3zM12 15v5M8 21h8"/>',
    },
    {
      name: 'Reception & Dinner', date: 'Saturday, 12 June 2027', time: '7:00 PM onwards',
      place: 'Grand Ballroom, [Venue]', dress: 'Black tie · Jewel tones', swatch: '#6e2f3a',
      bg: 'radial-gradient(circle at 40% 60%,#e6dbe8,#cbb0c9)',
      icon: '<path d="M9 18V5l12-2v13M9 13l12-2M9 18a2 2 0 11-4 0 2 2 0 014 0zM21 16a2 2 0 11-4 0 2 2 0 014 0z"/>',
    },
  ],

  // To use real photos: drop them in /public and set bg to e.g.
  //   "center/cover no-repeat url('photo1.jpg')"
  photos: [
    { bg: 'linear-gradient(160deg,#f3e1dc,#c08a86)', cap: 'Replace with your photo · 1' },
    { bg: 'linear-gradient(160deg,#e9e0cf,#8a9a7f)', cap: 'Replace with your photo · 2' },
    { bg: 'linear-gradient(160deg,#efe7d6,#c6a662)', cap: 'Replace with your photo · 3' },
    { bg: 'linear-gradient(160deg,#e6dbe8,#a9655f)', cap: 'Replace with your photo · 4' },
  ],
}
