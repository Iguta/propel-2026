import { useMemo, useState } from 'react'
import './App.css'
import { AppLayout } from './components/AppLayout'
import { CalendarPage } from './pages/CalendarPage'
import { DashboardPage } from './pages/DashboardPage'
import { GoalsPage } from './pages/GoalsPage'
import { TasksPage } from './pages/TasksPage'
import type { NavItem, PageKey } from './types/navigation'

const navItems: NavItem[] = [
  {
    key: 'tasks',
    label: 'Tasks',
    description: 'Capture and prioritize work.',
  },
  {
    key: 'goals',
    label: 'Goals',
    description: 'Shape yearly, monthly, daily targets.',
  },
  {
    key: 'calendar',
    label: 'Calendar',
    description: 'Visualize tasks by date.',
  },
  {
    key: 'dashboard',
    label: 'Dashboard',
    description: 'Track progress at every scale.',
  },
]

function App() {
  const [activePage, setActivePage] = useState<PageKey>('tasks')

  const content = useMemo(() => {
    switch (activePage) {
      case 'goals':
        return <GoalsPage />
      case 'calendar':
        return <CalendarPage />
      case 'dashboard':
        return <DashboardPage />
      case 'tasks':
      default:
        return <TasksPage />
    }
  }, [activePage])

  return (
    <AppLayout activePage={activePage} navItems={navItems} onNavigate={setActivePage}>
      {content}
    </AppLayout>
  )
}

export default App
