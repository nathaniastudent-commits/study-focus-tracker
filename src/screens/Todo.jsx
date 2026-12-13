// Layar "Assignment Tracker" (menu To-do):
// kalender minggu ini + daftar tugas per pelajaran untuk hari yang dipilih
import { useState } from 'react'
import Sheet from '../components/Sheet.jsx'
import { DAY_SHORT, TODO_SUBJECTS, formatTodoHeader, fromKey, todayKey, uid, weekOf } from '../store.js'

export default function Todo({ todos, setTodos }) {
  const [selected, setSelected] = useState(todayKey())
  const [addingTo, setAddingTo] = useState(null) // nama pelajaran yang sedang ditambah tugasnya
  const today = todayKey()

  const tasksOn = (day) => todos.filter((t) => t.date === day)

  function toggle(id) {
    setTodos((list) =>
      list.map((t) => (t.id === id ? { ...t, done: !t.done, completedAt: !t.done ? todayKey() : null } : t)),
    )
  }

  function add(title) {
    setTodos((list) => [
      ...list,
      { id: uid(), subject: addingTo, title, date: selected, done: false, completedAt: null },
    ])
    setAddingTo(null)
  }

  function remove(id) {
    setTodos((list) => list.filter((t) => t.id !== id))
  }

  return (
    <div className="todo">
      <header className="todo-header">
        <h1>{formatTodoHeader(selected)}</h1>

        {/* Kalender minggu ini. Angka = jumlah tugas belum selesai, ✓ = semua selesai */}
        <div className="week">
          {weekOf(selected).map((day) => {
            const list = tasksOn(day)
            const open = list.filter((t) => !t.done).length
            const date = fromKey(day)
            return (
              <button
                key={day}
                className={`week-day ${day === selected ? 'is-selected' : ''} ${day === today ? 'is-today' : ''}`}
                onClick={() => setSelected(day)}
              >
                <span className="week-label">
                  {date.getDate()}.{DAY_SHORT[date.getDay()]}
                </span>
                <span className="week-count">{list.length === 0 ? '' : open === 0 ? '✓' : open}</span>
              </button>
            )
          })}
        </div>
      </header>

      <section className="subjects">
        {TODO_SUBJECTS.map((subject) => {
          const tasks = tasksOn(selected).filter((t) => t.subject === subject.name)
          return (
            <div className="subject" key={subject.name}>
              <div className="subject-head">
                <span className="subject-bar" style={{ background: subject.color }} />
                <h2>{subject.name}</h2>
                <button
                  className="subject-add"
                  onClick={() => setAddingTo(subject.name)}
                  aria-label={`Add ${subject.name} task`}
                >
                  +
                </button>
              </div>
              {tasks.map((task) => (
                <div className={`task ${task.done ? 'is-done' : ''}`} key={task.id}>
                  <label>
                    <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
                    <span>{task.title}</span>
                  </label>
                  <button className="task-delete" onClick={() => remove(task.id)} aria-label="Delete task">
                    ×
                  </button>
                </div>
              ))}
            </div>
          )
        })}
      </section>

      {addingTo && <AddTask subject={addingTo} day={selected} onAdd={add} onClose={() => setAddingTo(null)} />}
    </div>
  )
}

function AddTask({ subject, day, onAdd, onClose }) {
  const [title, setTitle] = useState('')
  return (
    <Sheet title={`New ${subject} task`} onClose={onClose}>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          if (title.trim()) onAdd(title.trim())
        }}
      >
        <label>
          Task for {formatTodoHeader(day)}
          <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Read chapter 3" />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            Add task
          </button>
        </div>
      </form>
    </Sheet>
  )
}
