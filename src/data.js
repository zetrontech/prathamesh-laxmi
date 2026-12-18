// All invitation copy and media paths live here.
export const WEDDING_DATE = new Date('2027-02-27T15:30:00+05:30')

export const couple = {
  groom: 'Prathamesh',
  bride: 'Laxmi',
  groomFull: 'Prathamesh Parate',
  brideFull: 'Laxmi Chandekar',
}

export const families = [
  { role: 'Son of', person: 'Prathamesh Parate', parents: 'Raju & Kesari Parate' },
  { role: 'Daughter of', person: 'Laxmi Chandekar', parents: 'Prakash & Sangeeta Chandekar' },
]

// RSVPs open WhatsApp to this number (country code + number, digits only).
export const rsvpWhatsApp = '919619860304'

export const contacts = [
  { family: 'Prathamesh’s family', numbers: [['Prathamesh', '9619860304'], ['Prathamesh', '8692885644']] },
  { family: 'Laxmi’s family', numbers: [['Laxmi', '8104603641'], ['Laxmi', '8850568482']] },
]

export const venue = {
  name: 'Silver Oak Tropical Resort',
  city: 'Uran',
  address: 'Silver Oak Tropical Resort, Warikh Aali, Nagaon, Uran, Nagaon, Maharashtra 400702',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Silver+Oak+Tropical+Resort+Warikh+Aali+Nagaon+Uran+Maharashtra+400702',
  embedQuery: 'Silver Oak Tropical Resort, Warikh Aali, Nagaon, Uran, Maharashtra 400702',
}

export const media = {
  openingVideo: '/media/prathamesh-laxmi-opening.mp4',
  openingPoster: '/images/entrance-first-frame.jpg',
  song: '/media/prathamesh-laxmi-music.mp3',
  hero: '/images/hero-temple.jpg',
  ceremony: '/images/painting-1.jpg',
  footer: '/images/footer-art.jpg',
}

export const gallery = [
  { src: '/images/painting-1.jpg', alt: 'Watercolor of Prathamesh and Laxmi standing back to back before a carved temple door', caption: 'Side by side' },
  { src: '/images/painting-7.jpg', alt: 'Watercolor of Prathamesh and Laxmi holding hands, foreheads together, among green trees', caption: 'Hand in hand' },
  { src: '/images/painting-3.jpg', alt: 'Watercolor of Prathamesh and Laxmi laughing together among carved temple pillars', caption: 'Laughing together' },
  { src: '/images/painting-2.jpg', alt: 'Watercolor of Prathamesh holding Laxmi close under a tree', caption: 'Under the old tree' },
  { src: '/images/painting-6.jpg', alt: 'Watercolor of Prathamesh kissing Laxmi’s forehead as she holds pink roses', caption: 'A rose for Laxmi' },
  { src: '/images/painting-4.jpg', alt: 'Watercolor of Prathamesh and Laxmi embracing against a stone wall in lantern light', caption: 'Lantern-lit evenings' },
  { src: '/images/painting-5.jpg', alt: 'Watercolor of Prathamesh and Laxmi sitting together on a rock by a stream', caption: 'By the river' },
]

export const events = [
  {
    name: 'Haldi',
    day: 'Friday',
    date: '26 February 2027',
    time: '7:00 PM',
    venue: 'H No. 1239, Ganesh Nagar 04, Kegaon Road, Uran',
    dress: 'Pink shades',
    tag: 'Prathamesh’s family',
    note: 'Turmeric, laughter and the people closest to us.',
    icon: '✦',
    mapsLink: 'https://www.google.com/maps/search/?api=1&query=Ganesh+Nagar+Kegaon+Road+Uran+Maharashtra',
  },
  {
    name: 'Wedding',
    day: 'Saturday',
    date: '27 February 2027',
    time: '3:30 PM',
    venue: 'Silver Oak Tropical Resort, Nagaon, Uran',
    note: 'The moment two families become one.',
    icon: '❧',
  },
  {
    name: 'Reception',
    day: 'Saturday',
    date: '27 February 2027',
    time: '7:00 PM',
    venue: 'Silver Oak Tropical Resort, Nagaon, Uran',
    dress: 'Glittery dress or party wear',
    note: 'Dinner, music and the first evening of our new life together.',
    icon: '✧',
  },
]

// Floating lantern atmosphere: position (%), parallax depth, scale, blur (px).
export const atmosphereLanterns = [
  { x: 6, y: 12, d: 0.22, s: 0.62, b: 2.2 },
  { x: 89, y: 20, d: 0.35, s: 0.78, b: 1.4 },
  { x: 12, y: 42, d: 0.7, s: 1.05, b: 0.4 },
  { x: 93, y: 55, d: 0.28, s: 0.58, b: 2.6 },
  { x: 4, y: 72, d: 1, s: 1.35, b: 0.2 },
  { x: 87, y: 84, d: 0.62, s: 0.92, b: 0.8 },
  { x: 48, y: 64, d: 0.18, s: 0.42, b: 3.2 },
]
