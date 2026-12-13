// =============================================================
// App.jsx — "otak" aplikasi
// - menyimpan semua data (tugas, to-do, sesi fokus, nama)
// - mengatur pindah layar lewat menu bawah
// - menjalankan timer Pomodoro (tetap jalan walau pindah layar)
// =============================================================
import { useEffect, useRef, useState } from 'react'
import Splash from './screens/Splash.jsx'
import Home from './screens/Home.jsx'
import Todo from './screens/Todo.jsx'
import Focus from './screens/Focus.jsx'
import Progress from './screens/Progress.jsx'
import BottomNav from './components/BottomNav.jsx'
import { useStoredState, seedAssignments, seedTodos, todayKey, uid } from './store.js'

const DEFAULT_TIMER = { duration: 30 * 60, remaining: 30 * 60, running: false, endAt: null, label: 'Focus session' }

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [tab, setTab] = useState('home')

  // ---- Data yang tersimpan di browser ----
  const [assignments, setAssignments] = useStoredState('sft.assignments', seedAssignments)
  const [todos, setTodos] = useStoredState('sft.todos', seedTodos)
  const [sessions, setSessions] = useStoredState('sft.sessions', [])
  const [name, setName] = useStoredState('sft.name', 'Andrew')
  const [timer, setTimer] = useStoredState('sft.timer', DEFAULT_TIMER)
  const [toast, setToast] = useState(null)

  // ---- Timer: hitung sisa waktu dari jam selesai (endAt) ----
  // Pakai endAt (bukan mengurangi 1 tiap detik) supaya tetap akurat
  // walaupun tab browser sempat tidak aktif.
  const timerRef = useRef(timer)
  timerRef.current = timer

  useEffect(() => {
    if (!timer.running) return
    const tick = () => {
      const t = timerRef.current
      const remaining = Math.max(0, Math.round((t.endAt - Date.now()) / 1000))
      if (remaining === 0) {
        finishSession(t)
      } else if (remaining !== t.remaining) {
        setTimer({ ...t, remaining })
      }
    }
    tick()
    const id = setInterval(tick, 250)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timer.running])

  function finishSession(t) {
    setTimer({ ...t, remaining: t.duration, running: false, endAt: null })
    setSessions((list) => [
      { id: uid(), minutes: Math.round(t.duration / 60), label: t.label, finishedAt: new Date().toISOString(), day: todayKey() },
      ...list,
    ])
    playBeep()
    showToast(`Great job! ${Math.round(t.duration / 60)} min focus session done 🎉`)
  }

  const timerControls = {
    toggle() {
      setTimer((t) =>
        t.running
          ? { ...t, running: false, endAt: null }
          : { ...t, running: true, endAt: Date.now() + t.remaining * 1000 },
      )
    },
    reset() {
      setTimer((t) => ({ ...t, running: false, endAt: null, remaining: t.duration }))
    },
    set(minutes, label = 'Focus session') {
      const duration = Math.round(minutes * 60)
      setTimer({ duration, remaining: duration, running: false, endAt: null, label })
    },
  }

  function showToast(text) {
    setToast(text)
    setTimeout(() => setToast(null), 3500)
  }

  if (showSplash) {
    return (
      <div className="stage">
        <div className="phone">
          <Splash onStart={() => setShowSplash(false)} />
        </div>
      </div>
    )
  }

  return (
    <div className="stage">
      <div className="phone">
        <main className="screen">
          {tab === 'home' && <Home assignments={assignments} setAssignments={setAssignments} />}
          {tab === 'todo' && <Todo todos={todos} setTodos={setTodos} />}
          {tab === 'focus' && <Focus timer={timer} controls={timerControls} sessions={sessions} />}
          {tab === 'progress' && (
            <Progress assignments={assignments} todos={todos} sessions={sessions} name={name} setName={setName} />
          )}
        </main>
        {toast && <div className="toast">{toast}</div>}
        <BottomNav active={tab} onChange={setTab} timerRunning={timer.running} />
      </div>
    </div>
  )
}

// Bunyi "ting" sederhana saat timer selesai (tanpa file audio)
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ;[0, 0.25, 0.5].forEach((start) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0.2, ctx.currentTime + start)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + 0.2)
      osc.connect(gain).connect(ctx.destination)
      osc.start(ctx.currentTime + start)
      osc.stop(ctx.currentTime + start + 0.2)
    })
  } catch {
    /* browser tidak mendukung audio: abaikan */
  }
}
