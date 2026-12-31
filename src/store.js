// State, persistence and small date helpers.
//
// Everything is stored in one object in localStorage under a single key.
// No accounts, no server, no personal data leaves the device.

import { DEMO_SQUAD, REPS_PER_PERSON_PER_WEEK } from './data.js'

const KEY = 'repwise.v1'

export function blankState() {
  return {
    onboarded: false,
    profile: null, // { name, goal, minutes, level }
    logs: [], // [{ date: 'YYYY-MM-DD', activity, minutes, at }]
    skips: [], // ['YYYY-MM-DD']
    cheers: [], // [{ date, friendId }]
    squad: DEMO_SQUAD,
  }
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return { ...blankState(), ...parsed }
  } catch {
    return null
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Private mode or a full disk: the app still runs for this session.
  }
}

export function clearSaved() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
}

// Local calendar date, not UTC: a rep logged at 1am belongs to that day.
export function dayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseDay(key) {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(key, n) {
  const d = parseDay(key)
  d.setDate(d.getDate() + n)
  return dayKey(d)
}

export function daysBetween(fromKey, toKey) {
  const ms = parseDay(toKey) - parseDay(fromKey)
  return Math.round(ms / 86400000)
}

// Monday-based week start for the week that contains `key`.
export function weekStart(key) {
  const d = parseDay(key)
  const offset = (d.getDay() + 6) % 7 // Monday = 0
  d.setDate(d.getDate() - offset)
  return dayKey(d)
}

export function weekDays(startKey) {
  return Array.from({ length: 7 }, (_, i) => addDays(startKey, i))
}

export function weekdayLabel(key) {
  return parseDay(key).toLocaleDateString('en-GB', { weekday: 'short' })
}

export function shortDate(key) {
  return parseDay(key).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export function longDate(key) {
  const d = parseDay(key)
  const weekday = d.toLocaleDateString('en-GB', { weekday: 'long' })
  const rest = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return `${weekday}, ${rest}`
}

// Deterministic sample activity for a demo friend: same friend, same day,
// always the same number, so the squad never flickers between renders.
export function friendReps(friendId, key) {
  const seed = `${friendId}:${key}`
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 100003
  const bucket = h % 10
  if (bucket < 5) return 0
  if (bucket < 9) return 1
  return 2
}

export function myReps(state, key) {
  return state.logs.filter((l) => l.date === key).length
}

export function weekTotals(state, todayKey) {
  const start = weekStart(todayKey)
  const days = weekDays(start)
  const mine = days.reduce((sum, d) => sum + myReps(state, d), 0)
  const friends = days.reduce(
    (sum, d) => sum + state.squad.reduce((s, f) => s + friendReps(f.id, d), 0),
    0
  )
  return { start, days, mine, friends, total: mine + friends }
}

export function squadGoal(state) {
  return REPS_PER_PERSON_PER_WEEK * (state.squad.length + 1)
}

// A short, stable squad code from the name. Only used to show the idea of
// an invite; there is no server to join yet.
export function inviteCode(name = 'squad') {
  const letters = (name || 'squad').replace(/[^a-z]/gi, '').toUpperCase().slice(0, 3) || 'REP'
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 17 + name.charCodeAt(i)) % 1296
  const tail = h.toString(36).toUpperCase().padStart(2, '0').slice(-2)
  return `REP-${letters}-${tail}`
}

export function stats(state) {
  const days = [...new Set(state.logs.map((l) => l.date))].sort()
  const totalMinutes = state.logs.reduce((sum, l) => sum + l.minutes, 0)
  let comebacks = 0
  for (let i = 1; i < days.length; i++) {
    if (daysBetween(days[i - 1], days[i]) >= 3) comebacks++
  }
  return {
    daysShown: days.length,
    reps: state.logs.length,
    minutes: totalMinutes,
    comebacks,
    days,
  }
}
