import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle: string
  actions?: ReactNode
}

export const PageHeader = ({ title, subtitle, actions }: PageHeaderProps) => (
  <header className="page-header">
    <div>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
    {actions && <div className="page-actions">{actions}</div>}
  </header>
)
