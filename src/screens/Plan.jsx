import { Card, Eyebrow } from '../components/ui.jsx'
import { projectWeek } from '../coach.js'
import { activityName } from '../components/ui.jsx'
import { shortDate, weekdayLabel, weekDays, weekStart } from '../store.js'

export default function Plan({ state, today, plan }) {
  const start = weekStart(today)
  const days = weekDays(start)
  const future = days.filter((d) => d > today)
  const projected = Object.fromEntries(projectWeek(state, today, future).map((p) => [p.date, p.plan]))

  return (
    <>
      <header className="top">
        <div className="top-date">This week</div>
        <h1 className="top-name">One rep a day, and it adapts</h1>
      </header>

      <Card>
        <Eyebrow>Your week</Eyebrow>
        <div className="week">
          {days.map((d) => {
            const logged = state.logs.filter((l) => l.date === d)
            const skipped = state.skips.includes(d)
            const isToday = d === today
            const shown = isToday ? plan : projected[d]

            let label = '—'
            let detail = 'nothing logged'
            let chip = ''

            if (logged.length > 0) {
              label = logged.map((l) => `${l.minutes} min`).join(' + ')
              detail = activityName(logged[0].activity)
              chip = 'Done'
            } else if (skipped) {
              label = 'Rest'
              detail = 'not today, logged'
              chip = 'Rest'
            } else if (shown) {
              label = `${shown.minutes} min`
              detail = shown.name
              chip = isToday ? 'Today' : 'Planned'
            }

            return (
              <div
                key={d}
                className={`week-row ${isToday ? 'is-today' : ''} ${chip === 'Done' ? 'is-done' : ''}`}
              >
                <div className="week-day">
                  <span className="week-dow">{weekdayLabel(d)}</span>
                  <span className="week-date">{shortDate(d)}</span>
                </div>
                <div className="week-main">
                  <span className="week-label">{label}</span>
                  <span className="week-detail">{detail}</span>
                </div>
                {chip && <span className={`chip ${chip === 'Today' ? 'is-accent' : ''}`}>{chip}</span>}
              </div>
            )
          })}
        </div>
      </Card>

      <Card>
        <Eyebrow>How it adapts</Eyebrow>
        <ul className="rules">
          <li>
            <strong>Two days in a row</strong> and tomorrow goes up five minutes, capped at thirty.
          </li>
          <li>
            <strong>You say not today</strong> and tomorrow comes back five minutes smaller. The plan
            bends, it does not reset.
          </li>
          <li>
            <strong>Three days away</strong> and you get a short re-entry rep, because coming back is
            the hard part, not the workout.
          </li>
        </ul>
        <p className="fineprint">
          That is the whole coach: three movements, five rules, and a reason shown for each day.
        </p>
      </Card>
    </>
  )
}
