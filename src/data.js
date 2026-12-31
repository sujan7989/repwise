// Static content for the app. No network calls: everything here ships with
// the bundle, so the app works offline once loaded.

export const GOALS = [
  { id: 'habit', label: 'Build the habit', hint: 'I just want to start showing up' },
  { id: 'energy', label: 'Feel better', hint: 'More energy, less stiffness' },
  { id: 'weight', label: 'Move more, weigh less', hint: 'I want to be more active' },
  { id: 'strong', label: 'Get stronger', hint: 'I want to feel capable' },
]

export const TIME_OPTIONS = [5, 10, 20, 30]

export const LEVELS = [
  { id: 'new', label: 'Never really', hint: 'Starting from zero' },
  { id: 'some', label: 'A little', hint: 'I have tried before' },
  { id: 'off', label: 'On and off', hint: 'I start and stop' },
]

// Three movements, all doable with no equipment and no gym.
export const ACTIVITIES = {
  walk: {
    id: 'walk',
    name: 'Brisk walk',
    cue: 'Out the door. No pace goal, no distance goal.',
  },
  bodyweight: {
    id: 'bodyweight',
    name: 'Bodyweight set',
    cue: 'Squats, push-ups, a chair to sit on. Rest whenever.',
  },
  mobility: {
    id: 'mobility',
    name: 'Stretch and mobility',
    cue: 'Slow and easy. Nothing to prove today.',
  },
}

export const ACTIVITY_ROTATION = ['walk', 'bodyweight', 'mobility']

// A demo squad. In this prototype the friends are local sample data:
// the sync layer (Node + Express + MongoDB) is the next build.
export const DEMO_SQUAD = [
  { id: 'f1', name: 'Meghana', initial: 'M' },
  { id: 'f2', name: 'Arjun', initial: 'A' },
  { id: 'f3', name: 'Divya', initial: 'D' },
]

export const REPS_PER_PERSON_PER_WEEK = 4

export const CHEERS = ['Cheered', 'Sent a spark', 'Nudged']
