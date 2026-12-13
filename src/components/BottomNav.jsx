// Menu bawah: Home (lingkaran), To-do (segitiga), Focus (bintang), Progress (kotak)
// Bentuk ikon mengikuti desain Figma.
const ITEMS = [
  { id: 'home', label: 'Home', icon: <circle cx="12" cy="12" r="10" /> },
  { id: 'todo', label: 'To-do', icon: <polygon points="12,2.5 22,21 2,21" /> },
  {
    id: 'focus',
    label: 'Focus',
    icon: <polygon points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6" />,
  },
  { id: 'progress', label: 'Progress', icon: <rect x="2.5" y="2.5" width="19" height="19" /> },
]

export default function BottomNav({ active, onChange, timerRunning }) {
  return (
    <nav className="bottom-nav">
      {ITEMS.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${active === item.id ? 'is-active' : ''}`}
          onClick={() => onChange(item.id)}
          aria-current={active === item.id ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24" className="nav-icon" aria-hidden="true">
            {item.icon}
          </svg>
          <span>{item.label}</span>
          {item.id === 'focus' && timerRunning && <i className="nav-dot" title="Timer running" />}
        </button>
      ))}
    </nav>
  )
}
