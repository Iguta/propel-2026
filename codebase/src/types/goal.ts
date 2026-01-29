export type GoalType = 'yearly' | 'monthly' | 'daily'

export type GoalCategory =
  | 'Spiritual'
  | 'Physical Fitness'
  | 'Academics'
  | 'Career'
  | 'Personal'
  | 'Community'

export interface Goal {
  id: string
  title: string
  type: GoalType
  category: GoalCategory
  createdAt: string
}

export type GoalInput = Omit<Goal, 'id' | 'createdAt'>
