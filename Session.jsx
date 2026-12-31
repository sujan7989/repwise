import { useEffect, useState } from 'react'

function clock(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

// A plain count-up timer. The rep counts when they stop, not when the
// clock runs out, so stopping early is never a failure.
export default function Session({ plan, onDone, onCancel }) {
  const [elapsed, setElapsed] = useState(0)
  const target = plan.minutes * 60

  useEffect(() => {
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  const pct = Math.min(100, Math.round((elapsed / target) * 100))
  const minutes = Math.max(1, Math.round(elapsed / 60))

  return (
    <div className="session">
      <div className="session-inner">
        <div className="eyebrow">In progress</div>
        <h1 className="session-title">{plan.name}</h1>
        <div className="timer">{clock(elapsed)}</div>
        <div className="session-track">
          <div className="session-fill" style={{ width: `${Math.max(pct, 1)}%` }} />
        </div>
        <p className="session-cue">{plan.cue}</p>
        <p className="session-note">
          Target {plan.minutes} minutes. Stop whenever you like: the rep counts either way.
        </p>

        <div className="session-actions">
          <button type="button" className="btn" onClick={() => onDone(minutes)}>
            I'm done
          </button>
          <button type="button" className="btn secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
