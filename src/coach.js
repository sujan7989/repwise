// The coach.
//
// This is a small, ordered set of rules, not a black box and not a model
// call. Each rule answers one situation and the app shows the user which
// rule fired and why. That is deliberate: a beginner should be able to see
// why today is 10 minutes and not 30, and the person presenting this should
// be able to explain every line of it.
//
// Order matters. The first rule that matches wins.

import { ACTIVITIES, ACTIVITY_ROTATION } from './data.js'
import { addDays, dayKey, daysBetween } from './store.js'

function gentlestFor(goal) {
  if (goal === 'energy') return 'mobility'
  if (goal === 'strong') return 'bodyweight'
  return 'walk'
}

function rotatedActivity(todayKey, offset = 0) {
  const d = Number(todayKey.slice(-2))
  return ACTIVITY_ROTATION[(d + offset) % ACTIVITY_ROTATION.length]
}

/**
 * The rep the coach suggests for a given day.
 * @param {object} state  app state (uses profile, logs, skips)
 * @param {string} today  'YYYY-MM-DD'
 */
export function planFor(state, today = dayKey()) {
  const base = state.profile?.minutes ?? 10
  const goal = state.profile?.goal ?? 'habit'

  // Only days before today count as history.
  const past = state.logs
    .filter((l) => l.date < today)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
  const lastLog = past[past.length - 1]
  const skippedYesterday = state.skips.includes(addDays(today, -1))

  // 1. First rep ever: exactly the time they said they have.
  if (!lastLog && !skippedYesterday) {
    const act = ACTIVITIES[gentlestFor(goal)]
    return {
      ...act,
      minutes: base,
      rule: 'first',
      reason: `Your first rep, sized to the ${base} minutes you said you have.`,
    }
  }

  // 2. Back after a real gap: smaller on purpose, no catch-up.
  if (lastLog && daysBetween(lastLog.date, today) >= 3) {
    const gap = daysBetween(lastLog.date, today)
    const minutes = Math.max(5, Math.round((base * 0.6) / 5) * 5)
    return {
      ...ACTIVITIES.mobility,
      minutes,
      rule: 'reentry',
      reason: `It has been ${gap} days. Today is smaller on purpose, because coming back is the win.`,
    }
  }

  // 3. Said "not today" yesterday: drop one step, do not restart.
  if (skippedYesterday) {
    const minutes = Math.max(5, base - 5)
    return {
      ...ACTIVITIES[gentlestFor(goal)],
      minutes,
      rule: 'smaller',
      reason: `You said not today yesterday, so today is ${base - minutes} minutes smaller.`,
    }
  }

  // 4. Two days in a row: nudge it up by five minutes.
  const yesterday = addDays(today, -1)
  const dayBefore = addDays(today, -2)
  const didYesterday = state.logs.some((l) => l.date === yesterday)
  const didDayBefore = state.logs.some((l) => l.date === dayBefore)
  if (didYesterday && didDayBefore) {
    const minutes = Math.min(30, base + 5)
    return {
      ...ACTIVITIES[rotatedActivity(today)],
      minutes,
      rule: 'stepup',
      reason: `Two days in a row. A small step up to ${minutes} minutes, still one rep.`,
    }
  }

  // 5. Ordinary day: same time, different movement so it does not go stale.
  return {
    ...ACTIVITIES[rotatedActivity(today)],
    minutes: base,
    rule: 'rotate',
    reason: `Same ${base} minutes as usual, a different movement so it does not get boring.`,
  }
}

/**
 * A projected week for the Plan screen: today plus the days after it,
 * assuming the user completes each one. Used only for display.
 */
export function projectWeek(state, today, days) {
  const out = []
  let simulated = { ...state, logs: [...state.logs], skips: [...state.skips] }
  for (const day of days) {
    const plan = planFor(simulated, day)
    out.push({ date: day, plan })
    simulated = {
      ...simulated,
      logs: [...simulated.logs, { date: day, activity: plan.id, minutes: plan.minutes }],
    }
  }
  return out
}
