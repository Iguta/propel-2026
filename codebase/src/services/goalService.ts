import type { Goal } from '../types/goal'

const GOALS_KEY = 'propel_goals'

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `goal_${Date.now()}_${Math.random().toString(16).slice(2)}`

const buildSeedGoals = (): Goal[] => [
  {
    id: createId(),
    title: 'Run a half marathon by fall',
    type: 'yearly',
    category: 'Physical Fitness',
    createdAt: new Date().toISOString(),
  },
  {
    id: createId(),
    title: 'Finish the Q1 data analytics course',
    type: 'monthly',
    category: 'Career',
    createdAt: new Date().toISOString(),
  },
  {
    id: createId(),
    title: '10-minute gratitude reflection',
    type: 'daily',
    category: 'Spiritual',
    createdAt: new Date().toISOString(),
  },
]

export const getGoals = (): Goal[] => {
  if (typeof window === 'undefined') {
    return []
  }
  const stored = localStorage.getItem(GOALS_KEY)
  if (!stored) {
    const seed = buildSeedGoals()
    localStorage.setItem(GOALS_KEY, JSON.stringify(seed))
    return seed
  }
  try {
    return JSON.parse(stored) as Goal[]
  } catch {
    const seed = buildSeedGoals()
    localStorage.setItem(GOALS_KEY, JSON.stringify(seed))
    return seed
  }
}

export const saveGoals = (goals: Goal[]) => {
  if (typeof window === 'undefined') {
    return
  }
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals))
}
