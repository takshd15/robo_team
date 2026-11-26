import { useState } from 'react'
import HorizonMark from '../../components/HorizonMark/HorizonMark.jsx'
import { waitingList } from '../../data/waitingList.js'
import styles from './Join.module.css'

const LOOKS_LIKE_EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/*
 * One email box and an "Add me" button. There is no server behind it: it opens the
 * visitor's mail app with a message to `to`, ready to send. The note under it says
 * what happened (or what to fix).
 */
export default function WaitingListForm({ to }) {
  const [email, setEmail] = useState('')
  const [note, setNote] = useState(waitingList.note.replace('{email}', to))

  function submit(event) {
    event.preventDefault()
    const address = email.trim()
    if (!LOOKS_LIKE_EMAIL.test(address)) {
      setNote(waitingList.invalid)
      return
    }
    const subject = encodeURIComponent(waitingList.mailSubject)
    const body = encodeURIComponent(waitingList.mailBody.replace('{visitor}', address))
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setNote(waitingList.sent.replace('{email}', to))
  }

  return (
    <>
      <form className={styles.field} onSubmit={submit} noValidate>
        <label className={styles.hiddenLabel} htmlFor="waiting-list-email">
          {waitingList.fieldLabel}
        </label>
        <input
          id="waiting-list-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={waitingList.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className={styles.submit}>
          <HorizonMark />
          {waitingList.button}
        </button>
      </form>
      <p className={styles.note} aria-live="polite">
        {note}
      </p>
    </>
  )
}
