import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('Progress dashboards', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows progress cards for multiple timeframes', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /dashboard/i }))

    expect(screen.getByText(/progress dashboards/i)).toBeInTheDocument()
    expect(screen.getByText(/today/i)).toBeInTheDocument()
    expect(screen.getByText(/this week/i)).toBeInTheDocument()
    expect(screen.getByText(/this month/i)).toBeInTheDocument()
    expect(screen.getByText(/this year/i)).toBeInTheDocument()
  })
})
