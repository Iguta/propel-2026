import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

describe('Goal setting', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('creates and removes goals', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /goals/i }))

    await user.clear(screen.getByLabelText(/goal/i))
    await user.type(screen.getByLabelText(/goal/i), 'Read 12 books')
    await user.selectOptions(screen.getByLabelText(/type/i), 'monthly')
    await user.selectOptions(screen.getByLabelText(/category/i), 'Personal')
    await user.click(screen.getByRole('button', { name: /add goal/i }))

    expect(screen.getByText(/read 12 books/i)).toBeInTheDocument()

    const goalCard = screen.getByText(/read 12 books/i).closest('article')
    if (goalCard) {
      await user.click(within(goalCard).getByRole('button', { name: /remove/i }))
    }

    expect(screen.queryByText(/read 12 books/i)).not.toBeInTheDocument()
  })
})
