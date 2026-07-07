import { useState } from 'react'

function Header({ units, setUnits }) {
  const [open, setOpen] = useState(false)

  return (
   <header className="flex items-center justify-between px-4 sm:px-6 py-6 max-w-6xl mx-auto relative">
      <div className="flex items-center gap-2">
        <span className="text-2xl">☀️</span>
        <span className="text-white font-semibold text-lg">Weather Now</span>
      </div>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        >
          ⚙️ Units
          <span className="text-xs">▾</span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-slate-800 rounded-lg shadow-lg overflow-hidden z-20">
            <button
              onClick={() => { setUnits('metric'); setOpen(false) }}
              className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-700 transition ${units === 'metric' ? 'text-indigo-400' : 'text-white'}`}
            >
              Metric (°C, km/h)
            </button>
            <button
              onClick={() => { setUnits('imperial'); setOpen(false) }}
              className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-700 transition ${units === 'imperial' ? 'text-indigo-400' : 'text-white'}`}
            >
              Imperial (°F, mph)
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header