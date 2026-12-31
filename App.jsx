import { useEffect, useMemo, useState } from 'react'
import { blankState, clearSaved, dayKey, load, save } from './store.js'
import { planFor } from './coach.js'
import Onboarding from './screens/Onboarding.jsx'
import Today from './screens/Today.jsx'
import Session from './screens/Session.jsx'
import Squad from './screens/Squad.jsx'
import Plan from './screens/Plan.jsx'
import You from './screens/You.jsx'
import TabBar from './components/TabBar.jsx'

export default function App() {
  const [state, setState] = useState(() => load() ?? blankState())
  const [tab, setTab] = useState('today')
  const [session, setSession] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    save(state)
  }, [state])

  const today = dayKey()
  const plan = useMemo(() => planFor(state, today), [state, today])

  function notify(message) {
    setToast(message)
    window.clearTimeout(notify.timer)
    notify.timer = window.setTimeout(() => setToast(null), 2600)
  }

  function logRep(minutes) {
    setState((s) => ({
      ...s,
      logs: [...s.logs, { date: today, activity: plan.id, minutes, at: Date.now() }],
    }))
    setSession(null)
    setTab('today')
    notify('Rep logged. The squad line moved.')
  }

  function skipToday() {
    if (state.skips.includes(today)) return
    setState((s) => ({ ...s, skips: [...s.skips, today] }))
    notify('Logged. Your squad kept your spot.')
  }

  function unskipToday() {
    setState((s) => ({ ...s, skips: s.skips.filter((d) => d !== today) }))
    notify('Back on. One small step, whenever you are ready.')
  }

  function cheer(friendId, name) {
    const already = state.cheers.some((c) => c.date === today && c.friendId === friendId)
    if (already) return
    setState((s) => ({ ...s, cheers: [...s.cheers, { date: today, friendId }] }))
    notify(`Cheer sent to ${name}.`)
  }

  function finishOnboarding(profile) {
    setState((s) => ({ ...s, profile, onboarded: true }))
    setTab('today')
  }

  function startOver() {
    clearSaved()
    setState(blankState())
    setTab('today')
  }

  const shared = {
    state,
    today,
    plan,
    notify,
    cheer,
  }

  return (
    <div className="phone">
      {!state.onboarded ? (
        <Onboarding initial={state.profile} onDone={finishOnboarding} />
      ) : (
        <>
          <main className="screen" key={tab}>
            {tab === 'today' && (
              <Today
                {...shared}
                onStart={() => setSession(plan)}
                onSkip={skipToday}
                onUnskip={unskipToday}
                onOpenSquad={() => setTab('squad')}
              />
            )}
            {tab === 'squad' && <Squad {...shared} />}
            {tab === 'plan' && <Plan {...shared} />}
            {tab === 'you' && (
              <You {...shared} onEditAnswers={() => setState((s) => ({ ...s, onboarded: false }))} onStartOver={startOver} />
            )}
          </main>
          <div className="screen-fade" aria-hidden="true" />
          <TabBar tab={tab} onChange={setTab} />
        </>
      )}

      {session && <Session plan={session} onDone={logRep} onCancel={() => setSession(null)} />}

      <div className={`toast ${toast ? 'is-on' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  )
}
