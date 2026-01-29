import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

const fillTaskForm = async () => {
  const user = userEvent.setup()
  await user.clear(screen.getByLabelText(/task title/i))
  await user.type(screen.getByLabelText(/task title/i), 'Plan quarterly review')
  await user.clear(screen.getByLabelText(/description/i))
  await user.type(screen.getByLabelText(/description/i), 'Prepare agenda and metrics.')
  await user.clear(screen.getByLabelText(/due date/i))
  await user.type(screen.getByLabelText(/due date/i), '2026-02-10')
  await user.selectOptions(screen.getByLabelText(/priority/i), 'high')
  await user.click(screen.getByRole('button', { name: /add task/i }))
  return user
}

describe('Task management', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds, edits, searches, toggles, and deletes tasks', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText(/task management/i)).toBeInTheDocument()

    await fillTaskForm()

    const taskCard = screen.getByText(/plan quarterly review/i).closest('article')
    expect(taskCard).toBeInTheDocument()

    if (taskCard) {
      await user.click(within(taskCard).getByRole('button', { name: /edit/i }))
    }

    await user.clear(screen.getByLabelText(/task title/i))
    await user.type(screen.getByLabelText(/task title/i), 'Plan annual review')
    await user.click(screen.getByRole('button', { name: /save changes/i }))

    expect(screen.getByText(/plan annual review/i)).toBeInTheDocument()

    await user.type(screen.getByPlaceholderText(/search tasks/i), 'annual')
    expect(screen.getByText(/plan annual review/i)).toBeInTheDocument()

    const updatedCard = screen.getByText(/plan annual review/i).closest('article')
    if (updatedCard) {
      await user.click(within(updatedCard).getByRole('checkbox'))
      await user.click(within(updatedCard).getByRole('button', { name: /delete/i }))
    }

    expect(screen.queryByText(/plan annual review/i)).not.toBeInTheDocument()
  })
})
