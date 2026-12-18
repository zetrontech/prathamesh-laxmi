import { venue } from './data'

// .ics with the three celebrations (times in UTC; IST = UTC+5:30).
export function downloadWeddingIcs() {
  const loc = (l) => l.replace(/,/g, '\\,')
  const ev = (uid, start, end, summary, location, desc) => [
    'BEGIN:VEVENT',
    `UID:${uid}@prathamesh-laxmi.pages.dev`,
    'DTSTAMP:20261218T000000Z',
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${summary}`,
    `LOCATION:${loc(location)}`,
    `DESCRIPTION:${desc}`,
    'END:VEVENT',
  ]
  const hall = `${venue.name}, ${venue.address}`
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Prathamesh & Laxmi//Wedding//EN',
    'CALSCALE:GREGORIAN',
    ...ev('haldi', '20270226T133000Z', '20270226T163000Z', 'Prathamesh & Laxmi — Haldi (Prathamesh’s family)', 'H No. 1239, Ganesh Nagar 04, Kegaon Road, Uran', 'Haldi ceremony\\, dress code: pink shades.'),
    ...ev('wedding', '20270227T100000Z', '20270227T130000Z', 'Prathamesh & Laxmi — Wedding', hall, 'Wedding of Prathamesh and Laxmi\\, 3:30 PM.'),
    ...ev('reception', '20270227T133000Z', '20270227T170000Z', 'Prathamesh & Laxmi — Reception', hall, 'Reception\\, 7:00 PM. Dress code: glittery dress or party wear.'),
    'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }))
  a.download = 'prathamesh-laxmi-wedding.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
