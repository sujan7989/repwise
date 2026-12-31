// Small shared pieces of UI. Kept in one file so the screen files stay short
// and readable when they are explained out loud.

import { ACTIVITIES } from '../data.js'

export function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>
}

export function Card({ children, className = '' }) {
  return <section className={`card ${className}`}>{children}</section>
}

export function Avatar({ initial, size = 36 }) {
  return (
    <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {initial}
    </span>
  )
}

/** "1 minute" / "12 minutes" */
export function mins(n) {
  return `${n} minute${n === 1 ? '' : 's'}`
}

/** "1 rep" / "3 reps" */
export function reps(n) {
  return `${n} rep${n === 1 ? '' : 's'}`
}

export function activityName(id) {
  return ACTIVITIES[id]?.name ?? 'Movement'
}

/** The squad line: one shared bar that every rep moves forward. */
export function SquadLine({ done, goal, legendLeft }) {
  const pct = goal > 0 ? Math.min(100, Math.round((done / goal) * 100)) : 0
  return (
    <div className="line">
      <div className="line-track">
        <div className="line-fill" style={{ width: `${Math.max(pct, 2)}%` }}>
          <span className="line-dot" />
        </div>
      </div>
      <div className="line-legend">
        <span>{legendLeft === null ? 'week goal ' + goal : `${done} of ${goal} reps this week`}</span>
        <span>{pct}%</span>
      </div>
    </div>
  )
}

export function Stat({ value, label }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
