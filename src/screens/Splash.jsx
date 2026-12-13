// Layar pembuka ("App opening" di Figma): judul + tombol play biru muda
export default function Splash({ onStart }) {
  return (
    <div className="splash">
      <h1 className="splash-title">
        Study Focus and
        <br />
        Assignment Tracker
      </h1>
      <button className="splash-play" onClick={onStart} aria-label="Start app">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <polygon points="10,5 36,20 10,35" />
        </svg>
      </button>
    </div>
  )
}
