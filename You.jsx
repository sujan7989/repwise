import { useState } from 'react'
import { Card, Eyebrow, Stat } from '../components/ui.jsx'
import { GOALS, LEVELS } from '../data.js'
import { stats } from '../store.js'

export default function You({ state, onEditAnswers, onStartOver }) {
  const [confirming, setConfirming] = useState(false)
  const s = stats(state)
  const goal = GOALS.find((g) => g.id === state.profile?.goal)
  const level = LEVELS.find((l) => l.id === state.profile?.level)

  return (
    <>
      <header className="top">
        <div className="top-date">You</div>
        <h1 className="top-name">{state.profile?.name ?? 'friend'}</h1>
      </header>

      <Card>
        <Eyebrow>Since you started</Eyebrow>
        <div className="stat-grid">
          <Stat value={s.daysShown} label={s.daysShown === 1 ? 'day you showed up' : 'days you showed up'} />
          <Stat value={s.reps} label={s.reps === 1 ? 'rep logged' : 'reps logged'} />
          <Stat value={s.minutes} label={s.minutes === 1 ? 'minute moved' : 'minutes moved'} />
          <Stat value={s.comebacks} label={s.comebacks === 1 ? 'comeback after a gap' : 'comebacks after a gap'} />
        </div>
        <p className="fineprint">
          Days shown up, not a streak. A streak punishes you for resting, and resting is part of this.
        </p>
      </Card>

      <Card>
        <Eyebrow>What the coach knows</Eyebrow>
        <div className="kv">
          <span>Goal</span>
          <span>{goal?.label ?? 'Not set'}</span>
        </div>
        <div className="kv">
          <span>Time on a normal day</span>
          <span>{state.profile?.minutes ?? 10} minutes</span>
        </div>
        <div className="kv">
          <span>Starting point</span>
          <span>{level?.label ?? 'Not set'}</span>
        </div>
        <button type="button" className="btn secondary" onClick={onEditAnswers}>
          Change my answers
        </button>
      </Card>

      <Card>
        <Eyebrow>Privacy</Eyebrow>
        <p className="body-text">
          Everything lives in this browser on this device. No account, no sign in, no analytics, and
          nothing sent anywhere.
        </p>
        {!confirming ? (
          <button type="button" className="link danger" onClick={() => setConfirming(true)}>
            Start over and erase this device's data
          </button>
        ) : (
          <div className="confirm">
            <p className="body-text">This erases your logs on this device. It cannot be undone.</p>
            <div className="confirm-actions">
              <button type="button" className="btn secondary" onClick={() => setConfirming(false)}>
                Keep my data
              </button>
              <button type="button" className="btn danger" onClick={onStartOver}>
                Erase
              </button>
            </div>
          </div>
        )}
      </Card>

      <p className="footer-note">Repwise · prototype build · every rep moves you forward</p>
    </>
  )
}
