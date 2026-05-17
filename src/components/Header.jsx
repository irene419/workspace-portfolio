function Header() {
  return (
    <header
      className="w-full px-4 py-10 border-b"
      style={{ backgroundColor: '#0a0a0a', borderColor: '#222' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Top row */}
        <div className="flex items-center justify-between mb-6">
          <h1
            className="text-3xl font-black tracking-tighter"
            style={{ color: '#f5f5f5' }}
          >
            WORK<span style={{ color: '#f59e0b' }}>SPACE</span>
          </h1>

        </div>

        {/* Divider line */}
        <div className="w-12 h-0.5 mb-6" style={{ backgroundColor: '#f59e0b' }}></div>

        {/* Description */}
        <div className="max-w-2xl">
          <p className="text-2xl font-bold mb-3" style={{ color: '#f5f5f5' }}>
            A creative space for music & art projects.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: '#666' }}>
            Welcome to WorkSpace — a personal portfolio platform where you can 
            document, organize, and showcase your creative work. Add your projects, 
            search through them, and keep track of what's completed and what's 
            still in progress.
          </p>
        </div>

      </div>
    </header>
  )
}

export default Header