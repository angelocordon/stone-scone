import { render, screen } from '@testing-library/react'
import App from './index'

describe('App Component', () => {
  it('renders resource counters', () => {
		render(<App />);
		expect(screen.getByText(/stone/i)).toBeInTheDocument();
		expect(screen.getByText(/wood/i)).toBeInTheDocument();
	});
})
