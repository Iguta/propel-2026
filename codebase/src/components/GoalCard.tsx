import type { Goal } from '../types/goal'
import { Button } from './Button'

interface GoalCardProps {
  goal: Goal
  onDelete: (id: string) => void
}

export const GoalCard = ({ goal, onDelete }: GoalCardProps) => (
  <article className="card goal-card">
    <div>
      <p className="goal-title">{goal.title}</p>
      <div className="goal-meta">
        <span className="goal-chip">{goal.type}</span>
        <span className="goal-chip">{goal.category}</span>
      </div>
    </div>
    <Button variant="ghost" onClick={() => onDelete(goal.id)}>
      Remove
    </Button>
  </article>
)
