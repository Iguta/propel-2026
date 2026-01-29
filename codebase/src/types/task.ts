export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  priority: TaskPriority
  completed: boolean
  createdAt: string
}

export type TaskInput = Omit<Task, 'id' | 'createdAt'>
export type TaskUpdate = Partial<Omit<Task, 'id' | 'createdAt'>>
