import { useState } from 'react'

// This component receives onAddProject as a prop from App
// When the form is submitted, it calls onAddProject with the new project data
// App then updates the projects list through the custom hook

const CATEGORIES = ['Music', 'Photography', 'Film', 'Digital Art', 'Installation', 'Other']

function AddProjectForm({ onAddProject }) {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Music',
    year: new Date().getFullYear().toString(),
    status: 'In Progress'
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    // Call the function passed down from App as a prop
    onAddProject(formData)

    // Reset the form
    setFormData({
      title: '',
      description: '',
      category: 'Music',
      year: new Date().getFullYear().toString(),
      status: 'In Progress'
    })
    setIsOpen(false)
  }

  return (
    <div className="mb-8">
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-6 py-3 font-bold text-sm tracking-widest transition-all"
        style={{
          backgroundColor: isOpen ? '#222' : '#f59e0b',
          color: isOpen ? '#f59e0b' : '#0a0a0a',
          border: '2px solid #f59e0b'
        }}
      >
        {isOpen ? '✕ CANCEL' : '+ ADD PROJECT'}
      </button>

      {/* Form — only shows when isOpen is true */}
      {isOpen && (
        <div
          className="mt-4 p-6 border"
          style={{ backgroundColor: '#111', borderColor: '#222' }}
        >
          <h2
            className="text-lg font-bold tracking-widest mb-6"
            style={{ color: '#f5f5f5' }}
          >
            NEW PROJECT
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Title */}
            <div>
              <label
                className="block text-xs tracking-widest mb-1"
                style={{ color: '#f59e0b' }}
              >
                PROJECT TITLE
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Neon Dreams"
                className="w-full px-4 py-2 text-sm focus:outline-none"
                style={{
                  backgroundColor: '#1a1a1a',
                  color: '#f5f5f5',
                  border: errors.title ? '1px solid #ef4444' : '1px solid #333'
                }}
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">{errors.title}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label
                className="block text-xs tracking-widest mb-1"
                style={{ color: '#f59e0b' }}
              >
                DESCRIPTION
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your project..."
                rows={3}
                className="w-full px-4 py-2 text-sm focus:outline-none resize-none"
                style={{
                  backgroundColor: '#1a1a1a',
                  color: '#f5f5f5',
                  border: errors.description ? '1px solid #ef4444' : '1px solid #333'
                }}
              />
              {errors.description && (
                <p className="text-red-500 text-xs mt-1">{errors.description}</p>
              )}
            </div>

            {/* Category, Year, Status */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label
                  className="block text-xs tracking-widest mb-1"
                  style={{ color: '#f59e0b' }}
                >
                  CATEGORY
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 text-sm focus:outline-none"
                  style={{
                    backgroundColor: '#1a1a1a',
                    color: '#f5f5f5',
                    border: '1px solid #333'
                  }}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  className="block text-xs tracking-widest mb-1"
                  style={{ color: '#f59e0b' }}
                >
                  YEAR
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  min="2000"
                  max="2030"
                  className="w-full px-4 py-2 text-sm focus:outline-none"
                  style={{
                    backgroundColor: '#1a1a1a',
                    color: '#f5f5f5',
                    border: '1px solid #333'
                  }}
                />
              </div>

              <div>
                <label
                  className="block text-xs tracking-widest mb-1"
                  style={{ color: '#f59e0b' }}
                >
                  STATUS
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 text-sm focus:outline-none"
                  style={{
                    backgroundColor: '#1a1a1a',
                    color: '#f5f5f5',
                    border: '1px solid #333'
                  }}
                >
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="px-8 py-3 font-bold text-sm tracking-widest transition-colors"
              style={{ backgroundColor: '#f59e0b', color: '#0a0a0a' }}
            >
              ADD PROJECT
            </button>

          </form>
        </div>
      )}
    </div>
  )
}

export default AddProjectForm