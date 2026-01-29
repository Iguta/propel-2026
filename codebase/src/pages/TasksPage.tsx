import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { SelectInput } from '../components/SelectInput'
import { TaskCard } from '../components/TaskCard'
import { TextInput } from '../components/TextInput'
import { useTasks } from '../hooks/useTasks'
import type { TaskInput, TaskPriority } from '../types/task'
import { toISODate } from '../utils/dateUtils'

const defaultTask: TaskInput = {
  title: '',
  description: '',
  dueDate: toISODate(new Date()),
  priority: 'medium',
  completed: false,
}

export const TasksPage = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskComplete } = useTasks()
  const [searchTerm, setSearchTerm] = useState('')
  const [formState, setFormState] = useState<TaskInput>(defaultTask)
  const [editingId, setEditingId] = useState<string | null>(null)

  const filteredTasks = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) {
      return tasks
    }
    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term),
    )
  }, [searchTerm, tasks])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formState.title.trim()) {
      return
    }
    if (editingId) {
      updateTask(editingId, formState)
      setEditingId(null)
    } else {
      addTask(formState)
    }
    setFormState(defaultTask)
  }

  const handleEdit = (task: { id: string } & TaskInput) => {
    setEditingId(task.id)
    setFormState({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority,
      completed: task.completed,
    })
  }

  const handleCancel = () => {
    setEditingId(null)
    setFormState(defaultTask)
  }

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length

  return (
    <section className="page">
      <PageHeader
        title="Task Management"
        subtitle="Capture priorities, set due dates, and stay focused each day."
        actions={
          <div className="summary-card">
            <div>
              <p className="summary-label">Completed</p>
              <p className="summary-value">
                {completedTasks} / {totalTasks}
              </p>
            </div>
          </div>
        }
      />

      <div className="task-layout">
        <form className="card form-card" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Edit task' : 'Add new task'}</h3>
          <TextInput
            label="Task title"
            placeholder="e.g. Plan weekly sprint"
            value={formState.title}
            onChange={(event) => setFormState({ ...formState, title: event.target.value })}
          />
          <TextInput
            label="Description"
            placeholder="What needs to happen?"
            value={formState.description}
            onChange={(event) => setFormState({ ...formState, description: event.target.value })}
          />
          <div className="form-row">
            <TextInput
              label="Due date"
              type="date"
              value={formState.dueDate}
              onChange={(event) => setFormState({ ...formState, dueDate: event.target.value })}
            />
            <SelectInput
              label="Priority"
              value={formState.priority}
              onChange={(event) =>
                setFormState({
                  ...formState,
                  priority: event.target.value as TaskPriority,
                })
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </SelectInput>
          </div>
          <div className="form-actions">
            <Button type="submit">{editingId ? 'Save changes' : 'Add task'}</Button>
            {editingId && (
              <Button type="button" variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>

        <div className="task-list">
          <div className="task-list-header">
            <h3>All tasks</h3>
            <TextInput
              placeholder="Search tasks"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
          <div className="task-list-grid">
            {filteredTasks.length === 0 ? (
              <div className="empty-state">
                <h4>No tasks found</h4>
                <p>Try adjusting your search or add a new task.</p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleTaskComplete}
                  onEdit={handleEdit}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
