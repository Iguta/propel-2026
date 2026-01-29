import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { useTasks } from '../hooks/useTasks'
import { getMonthMatrix, formatLongDate, formatShortDate, toISODate } from '../utils/dateUtils'

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const CalendarPage = () => {
  const { tasks } = useTasks()
  const [activeMonth, setActiveMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const monthMatrix = useMemo(
    () => getMonthMatrix(activeMonth.getFullYear(), activeMonth.getMonth()),
    [activeMonth],
  )

  const tasksByDate = useMemo(() => {
    return tasks.reduce<Record<string, typeof tasks>>((acc, task) => {
      acc[task.dueDate] = acc[task.dueDate] ? [...acc[task.dueDate], task] : [task]
      return acc
    }, {})
  }, [tasks])

  const handleMonthChange = (direction: number) => {
    const updated = new Date(activeMonth)
    updated.setMonth(activeMonth.getMonth() + direction)
    setActiveMonth(updated)
  }

  const selectedKey = selectedDate ? toISODate(selectedDate) : null
  const selectedTasks = selectedKey ? tasksByDate[selectedKey] ?? [] : []

  return (
    <section className="page">
      <PageHeader
        title="Calendar View"
        subtitle="See your workload at a glance and zoom into any day."
        actions={
          <div className="calendar-actions">
            <Button variant="ghost" type="button" onClick={() => handleMonthChange(-1)}>
              Previous
            </Button>
            <Button variant="ghost" type="button" onClick={() => handleMonthChange(1)}>
              Next
            </Button>
          </div>
        }
      />

      <div className="calendar-layout">
        <div className="card calendar-card">
          <div className="calendar-header">
            <h3>
              {activeMonth.toLocaleDateString(undefined, {
                month: 'long',
                year: 'numeric',
              })}
            </h3>
            <p>Tap a day to zoom in.</p>
          </div>
          <div className="calendar-grid">
            {weekDays.map((day) => (
              <span key={day} className="calendar-weekday">
                {day}
              </span>
            ))}
            {monthMatrix.map((week, weekIndex) =>
              week.map((date, dayIndex) => {
                if (!date) {
                  return <span key={`empty-${weekIndex}-${dayIndex}`} className="calendar-cell empty" />
                }
                const dateKey = toISODate(date)
                const dayTasks = tasksByDate[dateKey] ?? []
                return (
                  <button
                    key={dateKey}
                    className={`calendar-cell ${
                      selectedKey === dateKey ? 'active' : ''
                    }`}
                    onClick={() => setSelectedDate(date)}
                    type="button"
                    aria-label={`View tasks for ${formatLongDate(date)}`}
                  >
                    <span className="calendar-date">{date.getDate()}</span>
                    {dayTasks.length > 0 && (
                      <span className="calendar-badge">{dayTasks.length}</span>
                    )}
                  </button>
                )
              }),
            )}
          </div>
        </div>

        <div className="card calendar-detail">
          {selectedDate ? (
            <>
              <h3>{formatLongDate(selectedDate)}</h3>
              <p className="calendar-subtitle">
                {selectedTasks.length} task{selectedTasks.length === 1 ? '' : 's'} scheduled
              </p>
              <div className="calendar-task-list">
                {selectedTasks.length === 0 ? (
                  <div className="empty-state">
                    <p>No tasks assigned to this day yet.</p>
                  </div>
                ) : (
                  selectedTasks.map((task) => (
                    <div key={task.id} className="calendar-task-item">
                      <div>
                        <p>{task.title}</p>
                        <span>{formatShortDate(new Date(task.dueDate))}</span>
                      </div>
                      <span className={`priority-badge priority-${task.priority}`}>
                        {task.priority}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h4>Select a date</h4>
              <p>Choose a day to see its tasks and focus points.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
