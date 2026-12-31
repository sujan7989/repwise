import { useState } from 'react'
import { GOALS, LEVELS, TIME_OPTIONS } from '../data.js'

// Three questions, then the first rep. Nothing here needs an account.
export default function Onboarding({ initial, onDone }) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState(initial?.name ?? '')
  const [goal, setGoal] = useState(initial?.goal ?? '')
  const [minutes, setMinutes] = useState(initial?.minutes ?? 0)
  const [level, setLevel] = useState(initial?.level ?? '')

  const total = 4

  function next() {
    if (step < total - 1) setStep(step + 1)
    else onDone({ name: name.trim() || 'friend', goal, minutes, level })
  }

  const canNext = [true, Boolean(goal), Boolean(minutes), Boolean(level)][step]

  return (
    <div className="onboard">
      <div className="onboard-progress">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i <= step ? 'seg is-on' : 'seg'} />
        ))}
      </div>

      <div className="onboard-body" key={step}>
        {step === 0 && (
          <>
            <h1 className="h1">
              Let's start with
              <br />
              one small step.
            </h1>
            <p className="lede">
              No plan to follow, no streak to keep. You get one rep a day, sized to the time you
              actually have.
            </p>
            <label className="field">
              <span className="eyebrow">WHAT SHOULD WE CALL YOU</span>
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your first name"
                autoComplete="off"
                maxLength={24}
              />
            </label>
            <p className="fineprint">This stays on your device. There is no sign up.</p>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="h1">What are you here for?</h1>
            <p className="lede">Pick the one that sounds like you. It only changes where we start.</p>
            <div className="choices">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`choice ${goal === g.id ? 'is-on' : ''}`}
                  onClick={() => setGoal(g.id)}
                >
                  <span className="choice-label">{g.label}</span>
                  <span className="choice-hint">{g.hint}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="h1">How long have you got, honestly?</h1>
            <p className="lede">Not your best day. A normal day.</p>
            <div className="pills">
              {TIME_OPTIONS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`pill-choice ${minutes === m ? 'is-on' : ''}`}
                  onClick={() => setMinutes(m)}
                >
                  {m} min
                </button>
              ))}
            </div>
            <p className="fineprint">
              Five minutes counts. The point is to show up, not to impress anyone.
            </p>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="h1">Where are you starting from?</h1>
            <p className="lede">So we do not hand you something that feels impossible.</p>
            <div className="choices">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`choice ${level === l.id ? 'is-on' : ''}`}
                  onClick={() => setLevel(l.id)}
                >
                  <span className="choice-label">{l.label}</span>
                  <span className="choice-hint">{l.hint}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="onboard-foot">
        {step > 0 && (
          <button type="button" className="btn secondary" onClick={() => setStep(step - 1)}>
            Back
          </button>
        )}
        <button type="button" className="btn" onClick={next} disabled={!canNext}>
          {step === 0 ? 'Start' : step === total - 1 ? 'Build my first rep' : 'Next'}
        </button>
      </div>
    </div>
  )
}
