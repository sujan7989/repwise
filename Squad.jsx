import { Avatar, Card, Eyebrow, SquadLine, reps } from '../components/ui.jsx'
import { friendReps, inviteCode, squadGoal, weekTotals } from '../store.js'

export default function Squad({ state, today, cheer }) {
  const totals = weekTotals(state, today)
  const goal = squadGoal(state)

  return (
    <>
      <header className="top">
        <div className="top-date">Your squad</div>
        <h1 className="top-name">Nobody does this alone</h1>
      </header>

      <Card>
        <Eyebrow>The line</Eyebrow>
        <div className="line-head">
          <span className="line-num">{totals.total}</span>
          <span className="line-sub">of {goal} reps this week</span>
        </div>
        <SquadLine done={totals.total} goal={goal} />
        <p className="fineprint">
          One shared line, not four private streaks. Your {reps(totals.mine)} and their{' '}
          {totals.friends} add up together.
        </p>
      </Card>

      <Card>
        <Eyebrow>Today</Eyebrow>
        <div className="friends">
          {state.squad.map((f) => {
            const r = friendReps(f.id, today)
            const cheered = state.cheers.some((c) => c.date === today && c.friendId === f.id)
            return (
              <div key={f.id} className="friend">
                <Avatar initial={f.initial} size={42} />
                <div className="friend-main">
                  <div className="friend-name">{f.name}</div>
                  <div className="friend-meta">
                    {r > 0 ? `${reps(r)} today` : 'has not moved yet today'}
                  </div>
                </div>
                <button
                  type="button"
                  className={`pill ${cheered ? 'is-sent' : ''}`}
                  onClick={() => cheer(f.id, f.name)}
                  disabled={cheered}
                >
                  {cheered ? 'Cheered' : 'Cheer'}
                </button>
              </div>
            )
          })}
        </div>
        <p className="fineprint">
          A cheer is one tap and no message to write. That is the whole social bit: someone notices.
        </p>
      </Card>

      <Card>
        <Eyebrow>Invite</Eyebrow>
        <p className="body-text">
          Friends join with this code. When they do, their reps move the same line as yours.
        </p>
        <div className="invite-code">{inviteCode(state.profile?.name)}</div>
        <p className="fineprint">
          Prototype note: this squad is sample data stored on this device. The shared code and the
          sync between phones is the next build.
        </p>
      </Card>
    </>
  )
}
