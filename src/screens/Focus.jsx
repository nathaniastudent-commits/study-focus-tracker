// Layar "Focus Study Mode": Pomodoro Timer
// - ketuk jam untuk mulai / jeda
// - "create new timer +": atur menit sendiri
// - "Preset timers": pilihan 25/30/45/60 menit
// - "Past timers": riwayat sesi fokus yang sudah selesai
import { useState } from 'react'
import Sheet from '../components/Sheet.jsx'
import { PRESET_MINUTES } from '../store.js'

const pad = (n) => String(n).padStart(2, '0')
function formatTime(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return `${pad(h)}:${pad(m)}:${pad(s)}`
}

export default function Focus({ timer, controls, sessions }) {
  const [panel, setPanel] = useState(null) // 'create' | 'preset' | 'past' | null
  const elapsed = 1 - timer.remaining / timer.duration // 0..1
  const isFresh = timer.remaining === timer.duration

  return (
    <div className="focus">
      <header className="focus-header">
        <h1>Pomodoro Timer</h1>
      </header>

      <div className="focus-body">
        <p className="focus-time" aria-live="polite">
          {formatTime(timer.remaining)}
        </p>
        {timer.label && <p className="focus-label">{timer.label}</p>}

        <button
          className={`clock ${timer.running ? 'is-running' : ''}`}
          onClick={controls.toggle}
          aria-label={timer.running ? 'Pause timer' : 'Start timer'}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" className="clock-face" />
            {/* Jarum panjang berputar sesuai waktu yang sudah berjalan */}
            <line x1="50" y1="50" x2="50" y2="18" className="clock-hand" transform={`rotate(${elapsed * 360} 50 50)`} />
            <line x1="50" y1="50" x2="66" y2="64" className="clock-hand" />
          </svg>
        </button>

        <p className="focus-hint">
          {timer.running ? 'Tap the clock to pause' : isFresh ? 'Tap the clock to start' : 'Paused · tap the clock to resume'}
          {!timer.running && !isFresh && (
            <>
              {' · '}
              <button className="link" onClick={controls.reset}>
                Reset
              </button>
            </>
          )}
        </p>

        <button className="focus-create" onClick={() => setPanel('create')}>
          create new timer +
        </button>

        <button className="focus-link" onClick={() => setPanel('preset')}>
          Preset timers ›
        </button>
        <button className="focus-link" onClick={() => setPanel('past')}>
          Past timers ›
        </button>
      </div>

      {panel === 'create' && (
        <CreateTimer
          onClose={() => setPanel(null)}
          onCreate={(minutes, label) => {
            controls.set(minutes, label)
            setPanel(null)
          }}
        />
      )}

      {panel === 'preset' && (
        <Sheet title="Preset timers" onClose={() => setPanel(null)}>
          <div className="preset-grid">
            {PRESET_MINUTES.map((m) => (
              <button
                key={m}
                className="preset"
                onClick={() => {
                  controls.set(m, `${m} min focus`)
                  setPanel(null)
                }}
              >
                <strong>{m}</strong>
                <span>minutes</span>
              </button>
            ))}
          </div>
        </Sheet>
      )}

      {panel === 'past' && (
        <Sheet title="Past timers" onClose={() => setPanel(null)}>
          {sessions.length === 0 ? (
            <p className="empty">No finished sessions yet. Complete a timer and it will show up here.</p>
          ) : (
            <ul className="past-list">
              {sessions.map((s) => (
                <li key={s.id}>
                  <span>
                    <strong>{s.label}</strong>
                    <small>{new Date(s.finishedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</small>
                  </span>
                  <b>{s.minutes} min</b>
                </li>
              ))}
            </ul>
          )}
        </Sheet>
      )}
    </div>
  )
}

function CreateTimer({ onCreate, onClose }) {
  const [minutes, setMinutes] = useState(30)
  const [label, setLabel] = useState('')
  return (
    <Sheet title="Create new timer" onClose={onClose}>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          const m = Number(minutes)
          if (m > 0 && m <= 600) onCreate(m, label.trim() || `${m} min focus`)
        }}
      >
        <label>
          Minutes
          <input type="number" min="1" max="600" value={minutes} onChange={(e) => setMinutes(e.target.value)} required />
        </label>
        <label>
          Label (optional)
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Biology revision" />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            Set timer
          </button>
        </div>
      </form>
    </Sheet>
  )
}
