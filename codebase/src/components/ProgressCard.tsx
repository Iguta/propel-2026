interface ProgressCardProps {
  label: string
  completed: number
  total: number
}

export const ProgressCard = ({ label, completed, total }: ProgressCardProps) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)
  return (
    <article className="card progress-card">
      <div className="progress-header">
        <div>
          <p className="progress-label">{label}</p>
          <p className="progress-count">
            {completed} / {total} completed
          </p>
        </div>
        <span className="progress-percent">{percentage}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${percentage}%` }} />
      </div>
      {total === 0 && <p className="progress-empty">No tasks scheduled.</p>}
    </article>
  )
}
