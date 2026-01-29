import { useEffect, useState } from 'react'
import type { Task, TaskInput, TaskUpdate } from '../types/task'
import { getTasks, saveTasks } from '../services/taskService'

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `task_${Date.now()}_${Math.random().toString(16).slice(2)}`

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(() => getTasks())

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (input: TaskInput) => {
    const newTask: Task = {
      ...input,
      id: createId(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const updateTask = (id: string, updates: TaskUpdate) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updates } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const toggleTaskComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  return { tasks, addTask, updateTask, deleteTask, toggleTaskComplete }
}
