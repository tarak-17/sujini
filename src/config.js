// =======================================================================
//  EDIT EVERYTHING ABOUT YOUR WEDDING HERE — this is the only file you
//  usually need to touch. The whole invitation reads from this object.
// =======================================================================

export const CONFIG = {
  names: ['Sujani', 'Suresh'], // in the order shown on the invitation
  inviteLine: 'With hearts full of love, we invite you to bless us as we begin our forever',
  heroDate: ['Monday', '11', 'January 2027'],
  familyLine: 'With love, our families',

  // +05:30 is Indian time, so the countdown is right for guests abroad too
  weddingDate: '2027-01-11T11:00:00+05:30',
  endDate: '2027-01-11T13:00:00+05:30',

  dateLabel: { dow: 'MONDAY', day: '11', monyr: 'JANUARY 2027', sub: 'Wedding at 11:00 in the morning' },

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

  // "Our Story" appears once you add entries, for example:
  //   { when: 'The First Meeting', title: 'Where it all started', text: 'Your story…' },
  story: [],

  // mapTo is where the Directions button goes: "latitude,longitude" (most exact) or an address
  events: [
    {
      name: 'Wedding', date: 'Monday, 11 January 2027', time: '11:00 AM',
      place: 'Groom Residence',
      address: '2-67, Geddam Vari Group, AB Nagar, Kesavadasupalem, Sakhinetipalli Mandal, Ambedkar Konaseema District, Andhra Pradesh 533252',
      mapTo: '2-67, Geddam Vari Group, AB Nagar, Kesavadasupalem, Sakhinetipalli Mandal, Andhra Pradesh 533252',
      lead: 'As the morning begins',
      photo: 'photos/morning.webp',
    },
    {
      name: 'Reception', date: 'Monday, 11 January 2027', time: '6:00 PM',
      place: 'Our Residence, Mori', note: 'Dinner follows',
      address: '',
      mapTo: '16.3915593,81.8011907',
      lead: 'As the lights come on',
      photo: 'photos/evening.webp',
    },
  ],

  // Gallery. To add more: put the picture in /public/photos and add a line. cap is optional.
  photos: [
    { src: 'photos/photo-2.webp', cap: 'Sujani' },
    { src: 'photos/photo-3.webp', cap: 'Suresh' },
    { src: 'photos/couple.webp', cap: 'Sujani & Suresh' },
  ],
}
