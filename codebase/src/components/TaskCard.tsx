import type { Task } from '../types/task'
import { formatShortDate, parseISODate } from '../utils/dateUtils'
import { Button } from './Button'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export const TaskCard = ({ task, onToggle, onEdit, onDelete }: TaskCardProps) => (
  <article className={`card task-card ${task.completed ? 'task-complete' : ''}`}>
    <div className="task-card-main">
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark ${task.title} as complete`}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <p className="task-desc">{task.description}</p>
      <div className="task-meta">
        <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
        <span className="task-date">Due {formatShortDate(parseISODate(task.dueDate))}</span>
      </div>
    </div>
    <div className="task-actions">
      <Button variant="ghost" onClick={() => onEdit(task)}>
        Edit
      </Button>
      <Button variant="ghost" onClick={() => onDelete(task.id)}>
        Delete
      </Button>
    </div>
  </article>
)
