import { render, screen } from '@testing-library/react'
import Header from './Header'

jest.mock('next/link', () => {
  return function MockLink({ href, children, ...props }: { href: string; children: React.ReactNode }) {
    return <a href={href} {...props}>{children}</a>
  }
})

jest.mock('next-themes', () => ({
  useTheme: () => ({ theme: 'light', setTheme: jest.fn(), resolvedTheme: 'light' }),
}))

describe('Header', () => {
  it('renders the four sections of the site', () => {
    render(<Header />)
    expect(screen.getByText('Work')).toHaveAttribute('href', '/work')
    expect(screen.getByText('Writing')).toHaveAttribute('href', '/blogs')
    expect(screen.getByText('Life')).toHaveAttribute('href', '/life')
    expect(screen.getByText('About')).toHaveAttribute('href', '/about')
  })

  it('renders the site name as a link to home', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/')
  })
})
