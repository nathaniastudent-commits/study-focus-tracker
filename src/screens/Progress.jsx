// Layar "Progress Tracker": semua angka dihitung otomatis dari data
// tugas Home + tugas To-do + sesi fokus.
import { useState } from 'react'
import { PROGRESS_SUBJECTS, schoolDaysThisWeek, todayKey, weekOf } from '../store.js'

const WEEKLY_GOAL = 5 // "Complete 5 assignments"

export default function Progress({ assignments, todos, sessions, name, setName }) {
  const [editingName, setEditingName] = useState(false)

  // Gabungkan tugas Home dan To-do jadi satu daftar "item"
  const items = [
    ...assignments.map((a) => ({ subject: a.subject, state: a.status, completedAt: a.completedAt })),
    ...todos.map((t) => ({ subject: t.subject, state: t.done ? 'done' : 'notyet', completedAt: t.completedAt })),
  ]
  const doneCount = items.filter((i) => i.state === 'done').length
  const inProgress = items.filter((i) => i.state === 'progress').length
  const notStarted = items.filter((i) => i.state === 'notyet').length
  const overall = items.length ? Math.round((doneCount / items.length) * 100) : 0

  const subjectPercent = (subject) => {
    const list = items.filter((i) => i.subject === subject)
    return list.length ? Math.round((list.filter((i) => i.state === 'done').length / list.length) * 100) : 0
  }

  // Hari dicentang kalau ada tugas selesai atau sesi fokus selesai di hari itu
  const activeDays = new Set([...items.map((i) => i.completedAt).filter(Boolean), ...sessions.map((s) => s.day)])
  const today = todayKey()

  // Target minggu ini: tugas yang selesai minggu ini (Minggu–Sabtu)
  const thisWeek = new Set(weekOf(today))
  const doneThisWeek = items.filter((i) => i.state === 'done' && thisWeek.has(i.completedAt)).length

  return (
    <div className="progress">
      <header className="progress-header">
        <h1>PROGRESS TRACKER</h1>
        {editingName ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setEditingName(false)
            }}
          >
            <input
              className="name-input"
              autoFocus
              value={name}
              maxLength={24}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setEditingName(false)}
            />
          </form>
        ) : (
          <button className="progress-name" onClick={() => setEditingName(true)} title="Tap to change your name">
            – {(name || 'Your name').toUpperCase()} <span aria-hidden="true">✎</span>
          </button>
        )}
      </header>

      <div className="progress-body">
        <section className="card overall">
          <div>
            <p className="card-label">OVERALL PROGRESS</p>
            <p className="overall-number">
              {overall}
              <small>%</small>
            </p>
          </div>
          <Ring percent={overall} />
        </section>

        <Tag>SUBJECT PROGRESS</Tag>
        <section className="subject-progress">
          {PROGRESS_SUBJECTS.map((s) => {
            const p = subjectPercent(s.name)
            return (
              <div className="sp-row" key={s.name}>
                <span className="sp-dot" style={{ background: s.dot }} />
                <span className="sp-name">{s.name}</span>
                <span className="sp-track">
                  <span className="sp-fill" style={{ width: `${p}%`, background: s.bar }} />
                </span>
                <span className="sp-pct">{p}%</span>
              </div>
            )
          })}
        </section>

        <Tag>TASK SUMMARY</Tag>
        <section className="summary">
          <SummaryCard color="#DFF4CD" icon="check" value={doneCount} label={'TASKS\nCOMPLETED'} />
          <SummaryCard color="#FFF0B3" icon="hourglass" value={inProgress} label={'IN\nPROGRESS'} />
          <SummaryCard color="#F4CDCE" icon="cross" value={notStarted} label={'NOT\nSTARTED'} />
        </section>

        <Tag>WEEKLY PROGRESS</Tag>
        <section className="weekly">
          {schoolDaysThisWeek().map((day, i) => {
            const done = activeDays.has(day)
            const isToday = day === today
            return (
              <div className="weekly-col" key={day}>
                <span className="weekly-head">{['MON', 'TUE', 'WED', 'THU', 'FRI'][i]}</span>
                <span className="weekly-cell">
                  <span className={`weekly-mark ${done ? 'is-done' : isToday ? 'is-today' : ''}`}>{done ? '✓' : ''}</span>
                </span>
              </div>
            )
          })}
        </section>

        <section className="card goal">
          <span className="goal-icon" aria-hidden="true">
            🎯
          </span>
          <div className="goal-text">
            <p className="card-label">THIS WEEK'S GOAL</p>
            <p>Complete {WEEKLY_GOAL} assignments</p>
          </div>
          <div className="goal-count">
            <strong>
              {Math.min(doneThisWeek, WEEKLY_GOAL)} / {WEEKLY_GOAL}
            </strong>
            <small>COMPLETED</small>
          </div>
        </section>
      </div>
    </div>
  )
}

function Tag({ children }) {
  return <h2 className="tag">{children}</h2>
}

// Grafik lingkaran untuk "Overall Progress"
function Ring({ percent }) {
  const r = 36
  const c = 2 * Math.PI * r
  return (
    <svg className="ring" viewBox="0 0 90 90" aria-hidden="true">
      <circle cx="45" cy="45" r={r} className="ring-track" />
      <circle
        cx="45"
        cy="45"
        r={r}
        className="ring-fill"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - percent / 100)}
        transform="rotate(-90 45 45)"
      />
    </svg>
  )
}

function SummaryCard({ color, icon, value, label }) {
  const icons = {
    check: <path d="M8 12.5l3 3 5.5-6" />,
    hourglass: <path d="M8.5 6.5h7M8.5 17.5h7M9.5 6.5c0 3 5 3.5 5 5.5s-5 2.5-5 5.5M14.5 6.5c0 3-5 3.5-5 5.5s5 2.5 5 5.5" />,
    cross: <path d="M9 9l6 6M15 9l-6 6" />,
  }
  return (
    <div className="summary-card" style={{ background: color }}>
      <svg viewBox="0 0 24 24" className="summary-icon" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        {icons[icon]}
      </svg>
      <strong>{value}</strong>
      <small>{label}</small>
    </div>
  )
}
