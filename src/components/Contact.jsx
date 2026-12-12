import { useState } from 'react'
import { site } from '../data/site.js'
import './Contact.css'

export default function Contact() {
  const [label, setLabel] = useState(site.email)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setLabel('Copied ✓')
    } catch {
      location.href = `mailto:${site.email}`
    }
    setTimeout(() => setLabel(site.email), 1800)
  }

  function sendMail(e) {
    e.preventDefault()
    const { name, message } = e.currentTarget.elements
    let ok = true
    ;[name, message].forEach((field) => {
      const bad = !field.value.trim()
      field.classList.toggle('bad', bad)
      if (bad) ok = false
    })
    if (!ok) return
    const subject = encodeURIComponent(`Portfolio message from ${name.value.trim()}`)
    const body = encodeURIComponent(`${message.value.trim()}\n\n— ${name.value.trim()}`)
    location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="c-contact" style={{ display: 'contents' }}>
      <section id="contact">
        <div className="wrap">
          <div className="panel card reveal">
            <div className="left">
              <p className="eyebrow">Contact</p>
              <h2 className="h2">Let's build something <span className="grad">together</span></h2>
              <p className="sub">
                Got a project, an opportunity or just want to say hi? My inbox is open.
              </p>
              <button type="button" className="mail glass liquid" onClick={copyEmail} aria-label="Copy email address">
                <span>{label}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>
              </button>
              <p className="loc">📍 {site.location}</p>
            </div>

            <form noValidate onSubmit={sendMail}>
              <label>
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" required autoComplete="name" />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows="5" placeholder="What's on your mind?" required></textarea>
              </label>
              <button type="submit" className="btn primary liquid">
                Send message
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
              </button>
              <small>Opens your email app with the message ready to send.</small>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
