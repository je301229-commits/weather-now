import { useEffect, useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CurrentWeatherCard from './components/CurrentWeatherCard'
import MetricsGrid from './components/MetricsGrid'
import DailyForecast from './components/DailyForecast'
import HourlyForecast from './components/HourlyForecast'
import useWeather from './hooks/useWeather'

function App() {
  const { weather, loading, error, fetchWeather } = useWeather()
  const [units, setUnits] = useState('metric')

  useEffect(() => {
    fetchWeather('Berlin')
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header units={units} setUnits={setUnits} />
      <SearchBar onSearch={fetchWeather} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
        {loading && (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
            <div className="w-8 h-8 border-2 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
            <p>Fetching weather data...</p>
          </div>
        )}

        {error && (
          <div className="max-w-xl mx-auto bg-red-950/40 border border-red-500/30 rounded-xl px-6 py-5 text-center">
            <p className="text-2xl mb-2">⚠️</p>
            <p className="text-red-300 font-medium">Couldn't find that location</p>
            <p className="text-red-400/70 text-sm mt-1">
              Try checking the spelling, or search for a nearby major city instead.
            </p>
          </div>
        )}

        {weather && !loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CurrentWeatherCard weather={weather} units={units} />
              <MetricsGrid weather={weather} units={units} />
              <DailyForecast daily={weather.daily} units={units} />
            </div>
            <div>
              <HourlyForecast hourly={weather.hourly} daily={weather.daily} units={units} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App