const CATEGORY_COLORS = {
  'Music': '#8b5cf6',
  'Photography': '#06b6d4',
  'Film': '#ef4444',
  'Digital Art': '#f59e0b',
  'Installation': '#10b981',
  'Other': '#6b7280'
}

function ProjectCard({ project, onDelete }) {
  const categoryColor = CATEGORY_COLORS[project.category] || '#6b7280'

  return (
    <div
      className="p-5 border transition-all hover:border-yellow-500 group"
      style={{ backgroundColor: '#111', borderColor: '#222' }}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-xs font-bold tracking-widest px-2 py-1"
          style={{ backgroundColor: `${categoryColor}22`, color: categoryColor }}
        >
          {project.category.toUpperCase()}
        </span>
        <span className="text-xs" style={{ color: '#444' }}>
          {project.year}
        </span>
      </div>

      <h3
        className="text-lg font-black tracking-tight mb-2"
        style={{ color: '#f5f5f5' }}
      >
        {project.title}
      </h3>

      <p
        className="text-sm leading-relaxed mb-4 line-clamp-3"
        style={{ color: '#666' }}
      >
        {project.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: project.status === 'Completed' ? '#10b981' : '#f59e0b'
            }}
          ></div>
          <span className="text-xs tracking-widest" style={{ color: '#555' }}>
            {project.status.toUpperCase()}
          </span>
        </div>

        <button
          onClick={() => onDelete(project.id)}
          className="text-xs tracking-widest px-3 py-1 transition-all opacity-0 group-hover:opacity-100"
          style={{
            color: '#ef4444',
            border: '1px solid #ef4444'
          }}
        >
          REMOVE
        </button>
      </div>
    </div>
  )
}

export default ProjectCard