import { useState } from 'react'
import { Card, Eyebrow, SquadLine, Avatar, activityName, mins } from '../components/ui.jsx'
import { friendReps, longDate, myReps, squadGoal, weekTotals } from '../store.js'

export default function Today({ state, today, plan, onStart, onSkip, onUnskip, onOpenSquad }) {
  const [whyOpen, setWhyOpen] = useState(false)

  const doneToday = state.logs.filter((l) => l.date === today)
  const skippedToday = state.skips.includes(today)
  const totals = weekTotals(state, today)
  const goal = squadGoal(state)

  const movedToday =
    state.squad.filter((f) => friendReps(f.id, today) > 0).length + (doneToday.length > 0 ? 1 : 0)
  const people = state.squad.length + 1

  const myToday = myReps(state, today)
  const minutesToday = doneToday.reduce((s, l) => s + l.minutes, 0)
  const loggedActivity = doneToday.length ? activityName(doneToday[0].activity) : plan.name

  return (
    <>
      <header className="top">
        <div className="top-date">{longDate(today)}</div>
        <h1 className="top-name">Hi {state.profile?.name ?? 'friend'}</h1>
      </header>

      {doneToday.length > 0 ? (
        <Card className="hero is-done">
          <Eyebrow>Today is done</Eyebrow>
          <div className="big">
            <span className="big-num">{myToday}</span>
            <span className="big-unit">{myToday === 1 ? 'rep today' : 'reps today'}</span>
          </div>
          <p className="hero-cue">
            {mins(minutesToday)} of {loggedActivity.toLowerCase()}. That is the whole ask, and you
            did it.
          </p>
          <button type="button" className="btn secondary" onClick={onStart}>
            Log another
          </button>
        </Card>
      ) : skippedToday ? (
        <Card className="hero is-rest">
          <Eyebrow>Rest logged</Eyebrow>
          <h2 className="hero-title">Not today is allowed</h2>
          <p className="hero-cue">
            The squad line stays where it is and nobody loses a streak. Tomorrow's rep comes back
            five minutes smaller.
          </p>
          <button type="button" className="btn" onClick={onUnskip}>
            Changed my mind
          </button>
        </Card>
      ) : (
        <Card className="hero">
          <Eyebrow>One small step today</Eyebrow>
          <div className="big">
            <span className="big-num">{plan.minutes}</span>
            <span className="big-unit">minutes is enough</span>
          </div>
          <div className="hero-activity">{plan.name}</div>
          <p className="hero-cue">{plan.cue}</p>
          <button type="button" className="btn" onClick={onStart}>
            Start
          </button>
          <button type="button" className="btn secondary" onClick={onSkip}>
            Not today
          </button>
        </Card>
      )}

      {!doneToday.length && !skippedToday && (
        <div className="why">
          <button
            type="button"
            className="why-toggle"
            onClick={() => setWhyOpen((v) => !v)}
            aria-expanded={whyOpen}
          >
            Why {plan.minutes} minutes?
            <span className={`chev ${whyOpen ? 'is-open' : ''}`} aria-hidden="true">
              ⌄
            </span>
          </button>
          {whyOpen && (
            <div className="why-body">
              <p>{plan.reason}</p>
              <p className="fineprint">
                The coach is a short list of rules, one per situation, and it changes one thing at a
                time. Nothing about you leaves this phone.
              </p>
            </div>
          )}
        </div>
      )}

      <Card>
        <div className="row-between">
          <Eyebrow>Your squad today</Eyebrow>
          <button type="button" className="link" onClick={onOpenSquad}>
            Open
          </button>
        </div>
        <div className="squad-strip">
          {state.squad.map((f) => {
            const r = friendReps(f.id, today)
            return (
              <div key={f.id} className={`strip-person ${r > 0 ? 'moved' : ''}`}>
                <Avatar initial={f.initial} />
                <span className="strip-name">{f.name}</span>
                <span className="strip-meta">{r > 0 ? `${r} rep${r > 1 ? 's' : ''}` : 'not yet'}</span>
              </div>
            )
          })}
        </div>
        <p className="fineprint">
          {movedToday} of {people} moved today. Nobody is ranking anybody.
        </p>
      </Card>

      <Card>
        <Eyebrow>The line</Eyebrow>
        <div className="line-head">
          <span className="line-num">{totals.total}</span>
          <span className="line-sub">of {goal} reps this week</span>
        </div>
        <SquadLine done={totals.total} goal={goal} legendLeft={null} />
        <p className="fineprint">
          Every rep any of you logs pushes the same line forward. {totals.mine} of those{' '}
          {totals.mine === 1 ? 'is' : 'are'} yours.
        </p>
      </Card>
    </>
  )
}
