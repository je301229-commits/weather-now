import { getWeatherInfo } from '../utils/weatherCodes'
import { formatFullDate } from '../utils/formatDate'
import { convertValue } from '../utils/convertUnits'

function CurrentWeatherCard({ weather, units }) {
  const { location, current, daily } = weather
  const { icon } = getWeatherInfo(current.weather_code)

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-blue-800 rounded-2xl p-8 flex items-center justify-between">
      <div className="relative z-10">
        <h2 className="text-2xl font-semibold">
          {location.name}, {location.country}
        </h2>
        <p className="text-white/70 mt-1">{formatFullDate(daily.time[0])}</p>
      </div>

      <div className="relative z-10 flex items-center gap-4">
        <span className="text-6xl">{icon}</span>
        <span className="text-7xl font-bold">
          {convertValue(current.temperature_2m, 'temp', units)}
        </span>
      </div>
    </div>
  )
}

export default CurrentWeatherCard