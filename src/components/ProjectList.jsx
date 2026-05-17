import ProjectCard from './ProjectCard'

function ProjectList({ projects, onDelete }) {
  if (projects.length === 0) {
    return (
      <div
        className="text-center py-20 border"
        style={{ borderColor: '#222', color: '#444' }}
      >
        
        <p className="text-sm tracking-widest">NO PROJECTS FOUND</p>
        <p className="text-xs mt-2" style={{ color: '#333' }}>
          Try a different search or add a new project
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default ProjectList