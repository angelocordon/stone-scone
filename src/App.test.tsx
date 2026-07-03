import { render, screen } from '@testing-library/react'
import App from './App'

describe('App Component', () => {
  it('renders App heading', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { name: /app/i, level: 1 })
    expect(heading).toBeInTheDocument()
  })
})

