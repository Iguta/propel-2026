import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { formatLongDate } from '../utils/dateUtils'

describe('Calendar view', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('zooms into a day with scheduled tasks', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /calendar/i }))

    const todayLabel = `View tasks for ${formatLongDate(new Date())}`
    await user.click(screen.getByRole('button', { name: todayLabel }))

    expect(screen.getByText(formatLongDate(new Date()))).toBeInTheDocument()
    expect(screen.getByText(/task(s)? scheduled/i)).toBeInTheDocument()
  })
})
