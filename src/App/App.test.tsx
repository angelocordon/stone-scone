import { render, screen } from '@testing-library/react'
import App from './index'

describe('App Component', () => {
  it('renders level text', () => {
    render(<App />)
    const levelElement = screen.getByText(/this is a level/i)
    expect(levelElement).toBeInTheDocument()
  })
})

