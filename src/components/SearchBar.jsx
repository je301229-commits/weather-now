import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [showHint, setShowHint] = useState(false)

  function handleSearch() {
    if (query.trim() === '') {
      setShowHint(true)
      setTimeout(() => setShowHint(false), 2000)
      return
    }
    setShowHint(false)
    onSearch(query)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mt-16">
      <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 px-2 leading-tight">
        How's the sky looking today?
      </h1>

      <div className="flex items-center gap-3 max-w-xl mx-auto">
        <div
          className={`flex items-center flex-1 bg-slate-800 rounded-lg px-4 py-3 gap-3 ring-1 transition ${
            showHint ? 'ring-red-500' : 'ring-transparent focus-within:ring-2 focus-within:ring-indigo-500'
          }`}
        >
          <span className="text-slate-400">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              if (showHint) setShowHint(false)
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search for a place..."
            className="bg-transparent outline-none flex-1 text-white placeholder-slate-400 min-w-0"
          />
        </div>
        <button
          onClick={handleSearch}
          className="bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition px-4 sm:px-6 py-3 rounded-lg font-medium whitespace-nowrap"
        >
          Search
        </button>
      </div>

      <p
        className={`text-sm text-red-400 mt-3 transition-opacity duration-200 ${
          showHint ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Please enter a location to search.
      </p>
    </div>
  )
}

export default SearchBar