import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ProjectCard from '../components/ProjectCard'

const mockProject = {
  id: 1,
  title: 'Neon Dreams',
  description: 'An experimental electronic music album.',
  category: 'Music',
  year: '2024',
  status: 'Completed'
}

describe('ProjectCard', () => {
  it('renders the project title', () => {
    render(<ProjectCard project={mockProject} onDelete={vi.fn()} />)
    expect(screen.getByText('Neon Dreams')).toBeInTheDocument()
  })

  it('renders the project category', () => {
    render(<ProjectCard project={mockProject} onDelete={vi.fn()} />)
    expect(screen.getByText('MUSIC')).toBeInTheDocument()
  })

  it('renders the project year', () => {
    render(<ProjectCard project={mockProject} onDelete={vi.fn()} />)
    expect(screen.getByText('2024')).toBeInTheDocument()
  })

  it('calls onDelete when remove button is clicked', () => {
    const mockDelete = vi.fn()
    render(<ProjectCard project={mockProject} onDelete={mockDelete} />)
    fireEvent.click(screen.getByText('REMOVE'))
    expect(mockDelete).toHaveBeenCalledWith(1)
  })
})