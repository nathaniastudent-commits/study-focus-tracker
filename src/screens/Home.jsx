// Layar "Home Dashboard": tabel tugas hari ini, deadline, dan statusnya
import { useState } from 'react'
import Sheet from '../components/Sheet.jsx'
import {
  ASSIGNMENT_SUBJECTS,
  STATUSES,
  STATUS_ORDER,
  formatDeadline,
  todayKey,
  uid,
} from '../store.js'

export default function Home({ assignments, setAssignments }) {
  // editing: null = tidak ada form, {} = tambah baru, {id,...} = ubah yang ada
  const [editing, setEditing] = useState(null)

  // Ketuk label status: NOT YET -> ON PROGRESS -> DONE -> NOT YET ...
  function cycleStatus(id) {
    setAssignments((list) =>
      list.map((a) => {
        if (a.id !== id) return a
        const next = STATUS_ORDER[(STATUS_ORDER.indexOf(a.status) + 1) % STATUS_ORDER.length]
        return { ...a, status: next, completedAt: next === 'done' ? todayKey() : null }
      }),
    )
  }

  function save(form) {
    if (form.id) {
      setAssignments((list) => list.map((a) => (a.id === form.id ? { ...a, ...form } : a)))
    } else {
      setAssignments((list) => [...list, { ...form, id: uid(), status: 'notyet', completedAt: null }])
    }
    setEditing(null)
  }

  function remove(id) {
    setAssignments((list) => list.filter((a) => a.id !== id))
    setEditing(null)
  }

  return (
    <div className="home">
      <header className="home-header">
        <h1>
          HOME
          <br />
          DASHBOARD
        </h1>
      </header>

      <div className="home-table" role="table">
        <div className="home-row home-row--head" role="row">
          <div role="columnheader">TODAY'S ASSIGNMENT</div>
          <div role="columnheader">UPCOMING DEADLINE</div>
          <div role="columnheader">TASK COMPLETED</div>
        </div>

        {assignments.map((a) => (
          <div className="home-row" role="row" key={a.id}>
            <button className="home-cell home-name" onClick={() => setEditing(a)} aria-label={`Edit ${a.name}`}>
              {a.name.toUpperCase()}
            </button>
            <div className="home-cell">{formatDeadline(a.deadline)}</div>
            <div className="home-cell">
              <button
                className="status-pill"
                style={{ background: STATUSES[a.status].color }}
                onClick={() => cycleStatus(a.id)}
                aria-label={`${a.name}: ${STATUSES[a.status].label}. Tap to change status`}
              >
                {STATUSES[a.status].label}
              </button>
            </div>
          </div>
        ))}

        {assignments.length === 0 && <p className="home-empty">No assignments yet. Add one below!</p>}

        <button className="home-add" onClick={() => setEditing({})}>
          + ADD ASSIGNMENT
        </button>
        <p className="home-hint">Tap a status to change it · tap a name to edit</p>
      </div>

      {editing && (
        <AssignmentForm
          initial={editing}
          onSave={save}
          onDelete={editing.id ? () => remove(editing.id) : null}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}

function AssignmentForm({ initial, onSave, onDelete, onClose }) {
  const [name, setName] = useState(initial.name || '')
  const [subject, setSubject] = useState(initial.subject || 'Math')
  const [deadline, setDeadline] = useState(initial.deadline || todayKey())

  function submit(e) {
    e.preventDefault()
    if (!name.trim()) return
    onSave({ ...initial, name: name.trim(), subject, deadline })
  }

  return (
    <Sheet title={initial.id ? 'Edit assignment' : 'New assignment'} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <label>
          Assignment
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Physics Homework" />
        </label>
        <label>
          Subject
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {ASSIGNMENT_SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Deadline
          <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
        </label>
        <div className="form-actions">
          {onDelete && (
            <button type="button" className="btn btn--danger" onClick={onDelete}>
              Delete
            </button>
          )}
          <button type="submit" className="btn btn--primary">
            Save
          </button>
        </div>
      </form>
    </Sheet>
  )
}
