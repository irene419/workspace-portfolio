const CATEGORIES = ['All', 'Music', 'Photography', 'Film', 'Digital Art', 'Installation', 'Other']

function SearchBar({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) {
  return (
    <div className="mb-8">

      {/* Search input */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-3 text-sm focus:outline-none"
          style={{
            backgroundColor: '#111',
            color: '#f5f5f5',
            border: '1px solid #333'
          }}
        />
        {/* Clear button — only shows when there's a search term */}
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="px-4 py-3 text-sm"
            style={{ backgroundColor: '#222', color: '#f59e0b', border: '1px solid #333' }}
          >
            CLEAR
          </button>
        )}
      </div>

      {/* Category filter buttons */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className="px-4 py-2 text-xs font-bold tracking-widest transition-all"
            style={{
              backgroundColor: selectedCategory === category ? '#f59e0b' : '#111',
              color: selectedCategory === category ? '#0a0a0a' : '#666',
              border: selectedCategory === category ? '1px solid #f59e0b' : '1px solid #333'
            }}
          >
            {category.toUpperCase()}
          </button>
        ))}
      </div>

    </div>
  )
}

export default SearchBar