import type { Task, TaskPriority } from '../types/task'
import { toISODate } from '../utils/dateUtils'

const TASKS_KEY = 'propel_tasks'

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `task_${Date.now()}_${Math.random().toString(16).slice(2)}`

const buildSeedTasks = (): Task[] => {
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  const nextWeek = new Date(today)
  nextWeek.setDate(today.getDate() + 5)

  return [
    {
      id: createId(),
      title: 'Draft monthly goals for February',
      description: 'Outline top 3 focus areas and break into weekly steps.',
      dueDate: toISODate(today),
      priority: 'high' as TaskPriority,
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: createId(),
      title: 'Schedule workout sessions',
      description: 'Plan three strength sessions and two mobility sessions.',
      dueDate: toISODate(tomorrow),
      priority: 'medium' as TaskPriority,
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: createId(),
      title: 'Review career learning plan',
      description: 'Audit progress on the 2026 upskilling roadmap.',
      dueDate: toISODate(nextWeek),
      priority: 'low' as TaskPriority,
      completed: false,
      createdAt: new Date().toISOString(),
    },
  ]
}

export const getTasks = (): Task[] => {
  if (typeof window === 'undefined') {
    return []
  }
  const stored = localStorage.getItem(TASKS_KEY)
  if (!stored) {
    const seed = buildSeedTasks()
    localStorage.setItem(TASKS_KEY, JSON.stringify(seed))
    return seed
  }
  try {
    return JSON.parse(stored) as Task[]
  } catch {
    const seed = buildSeedTasks()
    localStorage.setItem(TASKS_KEY, JSON.stringify(seed))
    return seed
  }
}

export const saveTasks = (tasks: Task[]) => {
  if (typeof window === 'undefined') {
    return
  }
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}
