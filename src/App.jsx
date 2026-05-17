import { useState } from 'react'
import Header from './components/Header'
import AddProjectForm from './components/AddProjectForm'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import useProjects from './hooks/useProjects'


function App() {
  const { projects, addProject, deleteProject } = useProjects()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // Filter projects based on search term and selected category
  const filteredProjects = projects.filter(project => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a0a0a' }}>
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Add Project Form */}
        <AddProjectForm onAddProject={addProject} />

        {/* Search and Filter */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Project count */}
        <p className="text-sm mb-6" style={{ color: '#666' }}>
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        {/* Project Grid */}
        <ProjectList
          projects={filteredProjects}
          onDelete={deleteProject}
        />
      </main>
    </div>
  )
}

export default App