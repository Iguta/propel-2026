export type PageKey = 'tasks' | 'goals' | 'calendar' | 'dashboard'

export interface NavItem {
  key: PageKey
  label: string
  description: string
}
