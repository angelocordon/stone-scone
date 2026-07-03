import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App Component', () => {
  it('renders get started heading', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { name: /get started/i, level: 1 })
    expect(heading).toBeInTheDocument()
  })

  it('renders counter button and increments on click', async () => {
    render(<App />)
    const button = screen.getByRole('button', { name: /count is 0/i })
    expect(button).toBeInTheDocument()

    await userEvent.click(button)
    expect(button).toHaveTextContent('Count is 1')
  })
})
