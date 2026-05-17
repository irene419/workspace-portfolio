import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import SearchBar from '../components/SearchBar'

describe('SearchBar', () => {
  it('renders the search input', () => {
    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={vi.fn()}
        selectedCategory="All"
        setSelectedCategory={vi.fn()}
      />
    )
    expect(screen.getByPlaceholderText('Search projects...')).toBeInTheDocument()
  })

  it('calls setSearchTerm when user types', () => {
    const mockSet = vi.fn()
    render(
      <SearchBar
        searchTerm=""
        setSearchTerm={mockSet}
        selectedCategory="All"
        setSelectedCategory={vi.fn()}
      />
    )
    fireEvent.change(screen.getByPlaceholderText('Search projects...'), {
      target: { value: 'Neon' }
    })
    expect(mockSet).toHaveBeenCalledWith('Neon')
  })

  it('shows clear button when search term is not empty', () => {
    render(
      <SearchBar
        searchTerm="Neon"
        setSearchTerm={vi.fn()}
        selectedCategory="All"
        setSelectedCategory={vi.fn()}
      />
    )
    expect(screen.getByText('CLEAR')).toBeInTheDocument()
  })
})