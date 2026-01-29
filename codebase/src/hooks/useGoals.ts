import { useEffect, useState } from 'react'
import type { Goal, GoalInput } from '../types/goal'
import { getGoals, saveGoals } from '../services/goalService'

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `goal_${Date.now()}_${Math.random().toString(16).slice(2)}`

export const useGoals = () => {
  const [goals, setGoals] = useState<Goal[]>(() => getGoals())

  useEffect(() => {
    saveGoals(goals)
  }, [goals])

  const addGoal = (input: GoalInput) => {
    const newGoal: Goal = {
      ...input,
      id: createId(),
      createdAt: new Date().toISOString(),
    }
    setGoals((prev) => [newGoal, ...prev])
  }

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id))
  }

  return { goals, addGoal, deleteGoal }
}
