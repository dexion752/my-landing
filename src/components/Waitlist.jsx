import { useState } from 'react'
import { content } from '../content'

const STORAGE_KEY = 'hankkiban-chan-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

function Waitlist() {
  const [emails, setEmails] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      setIsError(true)
      return
    }

    if (emails.includes(normalizedEmail)) {
      setMessage(content.waitlist.done)
      setIsError(false)
      return
    }

    const nextEmails = [...emails, normalizedEmail]
    setEmails(nextEmails)
    setEmail('')
    setMessage(content.waitlist.done)
    setIsError(false)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
    } catch {
      // Registration remains usable in memory if browser storage is unavailable.
    }
  }

  const countMessage = content.waitlist.countLabel.replace('{count}', emails.length)

  return (
    <div className="waitlist-inner">
      <p className="eyebrow">{content.waitlist.eyebrow}</p>
      <h2>{content.waitlist.title}</h2>
      <p>{content.waitlist.description}</p>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
        <div className="waitlist-form-row">
          <input
            id="waitlist-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={content.waitlist.placeholder}
            autoComplete="email"
          />
          <button className="primary-button primary-button-light" type="submit">
            {content.waitlist.submitLabel}
          </button>
        </div>
        {message && (
          <p className={isError ? 'waitlist-message waitlist-error' : 'waitlist-message'}>
            {message}
          </p>
        )}
      </form>
      <p className="waitlist-count">{countMessage}</p>
      <p className="waitlist-note">{content.waitlist.note}</p>
    </div>
  )
}

export default Waitlist
