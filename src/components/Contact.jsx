import { Phone } from '@phosphor-icons/react'
import Reveal from './Reveal'
import { contacts } from '../data'

// Tap-to-call numbers for each family.
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal>
        <p className="script">We are happy to help</p>
        <h2>Contact the families</h2>
        <div className="contact-grid">
          {contacts.map((c) => (
            <div className="contact-card" key={c.family}>
              <b>{c.family}</b>
              {c.numbers.map(([who, n]) => (
                <a key={n} href={`tel:+91${n}`} aria-label={`Call ${who} on ${n}`}>
                  <Phone size={16} weight="fill" />
                  {n.slice(0, 5)} {n.slice(5)}
                </a>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
