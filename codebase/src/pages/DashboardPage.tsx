import { PageHeader } from '../components/PageHeader'
import { ProgressCard } from '../components/ProgressCard'
import { useTasks } from '../hooks/useTasks'
import {
  endOfMonth,
  endOfWeek,
  endOfYear,
  parseISODate,
  startOfMonth,
  startOfWeek,
  startOfYear,
  toISODate,
} from '../utils/dateUtils'

const isWithinRange = (date: Date, start: Date, end: Date) =>
  date >= start && date <= end

export const DashboardPage = () => {
  const { tasks } = useTasks()
  const today = new Date()
  const todayKey = toISODate(today)

  const dailyTasks = tasks.filter((task) => task.dueDate === todayKey)
  const weeklyTasks = tasks.filter((task) =>
    isWithinRange(parseISODate(task.dueDate), startOfWeek(today), endOfWeek(today)),
  )
  const monthlyTasks = tasks.filter((task) =>
    isWithinRange(parseISODate(task.dueDate), startOfMonth(today), endOfMonth(today)),
  )
  const yearlyTasks = tasks.filter((task) =>
    isWithinRange(parseISODate(task.dueDate), startOfYear(today), endOfYear(today)),
  )

  const completedCount = (collection: typeof tasks) =>
    collection.filter((task) => task.completed).length

  return (
    <section className="page">
      <PageHeader
        title="Progress Dashboards"
        subtitle="Track momentum across daily, weekly, monthly, and annual horizons."
      />

      <div className="dashboard-grid">
        <ProgressCard
          label="Today"
          completed={completedCount(dailyTasks)}
          total={dailyTasks.length}
        />
        <ProgressCard
          label="This Week"
          completed={completedCount(weeklyTasks)}
          total={weeklyTasks.length}
        />
        <ProgressCard
          label="This Month"
          completed={completedCount(monthlyTasks)}
          total={monthlyTasks.length}
        />
        <ProgressCard
          label="This Year"
          completed={completedCount(yearlyTasks)}
          total={yearlyTasks.length}
        />
      </div>

      <section className="card dashboard-highlight">
        <h3>Momentum Summary</h3>
        <p>
          Keep the streak going. Toggle tasks complete in the Task Management view to
          watch these charts rise.
        </p>
      </section>
    </section>
  )
}
