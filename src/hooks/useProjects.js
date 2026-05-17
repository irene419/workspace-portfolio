import { useState } from 'react'

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Neon Dreams',
    description: 'An experimental electronic music album blending synthwave and jazz.',
    category: 'Music',
    year: '2024',
    status: 'Completed'
  },
  {
    id: 2,
    title: 'Urban Canvas',
    description: 'A street art photography series documenting murals across Nairobi.',
    category: 'Photography',
    year: '2024',
    status: 'In Progress'
  },
  {
    id: 3,
    title: 'Echoes',
    description: 'A short film exploring the relationship between sound and memory.',
    category: 'Film',
    year: '2023',
    status: 'Completed'
  },
  {
    id: 4,
    title: 'Chromatic',
    description: 'A digital art collection inspired by African textile patterns.',
    category: 'Digital Art',
    year: '2024',
    status: 'In Progress'
  },
  {
    id: 5,
    title: 'Rhythm & Soul',
    description: 'A live performance project combining spoken word and live instrumentation.',
    category: 'Music',
    year: '2023',
    status: 'Completed'
  },
  {
    id: 6,
    title: 'Infinite Loop',
    description: 'An interactive art installation that responds to sound and movement.',
    category: 'Installation',
    year: '2024',
    status: 'In Progress'
  }
]

function useProjects() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS)

  // Add a new project to the list
  const addProject = (newProject) => {
    setProjects(prev => [
      ...prev,
      { ...newProject, id: Date.now() }
    ])
  }

  // Delete a project by its id
  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  return { projects, addProject, deleteProject }
}

export default useProjects