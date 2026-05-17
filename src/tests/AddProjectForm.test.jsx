import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import AddProjectForm from '../components/AddProjectForm'

describe('AddProjectForm', () => {
  it('renders the add project button', () => {
    render(<AddProjectForm onAddProject={vi.fn()} />)
    expect(screen.getByText('+ ADD PROJECT')).toBeInTheDocument()
  })

  it('shows the form when button is clicked', () => {
    render(<AddProjectForm onAddProject={vi.fn()} />)
    fireEvent.click(screen.getByText('+ ADD PROJECT'))
    expect(screen.getByText('NEW PROJECT')).toBeInTheDocument()
  })

  it('shows validation error when title is empty', () => {
    render(<AddProjectForm onAddProject={vi.fn()} />)
    fireEvent.click(screen.getByText('+ ADD PROJECT'))
    fireEvent.click(screen.getByText('ADD PROJECT'))
    expect(screen.getByText('Title is required')).toBeInTheDocument()
  })

  it('calls onAddProject when form is filled and submitted', () => {
    const mockAdd = vi.fn()
    render(<AddProjectForm onAddProject={mockAdd} />)
    fireEvent.click(screen.getByText('+ ADD PROJECT'))
    fireEvent.change(screen.getByPlaceholderText('e.g. Neon Dreams'), {
      target: { value: 'Test Project' }
    })
    fireEvent.change(screen.getByPlaceholderText('Describe your project...'), {
      target: { value: 'Test description' }
    })
    fireEvent.click(screen.getByText('ADD PROJECT'))
    expect(mockAdd).toHaveBeenCalledTimes(1)
  })
})