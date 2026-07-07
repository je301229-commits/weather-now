import { getWeatherInfo } from '../utils/weatherCodes'
import { formatWeekday } from '../utils/formatDate'
import { convertValue } from '../utils/convertUnits'

function DailyForecast({ daily, units }) {
  const days = daily.time.slice(0, 7).map((date, i) => ({
    day: formatWeekday(date),
    icon: getWeatherInfo(daily.weather_code[i]).icon,
    high: convertValue(daily.temperature_2m_max[i], 'temp', units),
    low: convertValue(daily.temperature_2m_min[i], 'temp', units),
  }))

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">Daily forecast</h3>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
        {days.map((d, i) => (
          <div
            key={i}
            tabIndex={0}
            className="bg-slate-900 rounded-xl p-4 text-center flex flex-col items-center gap-2 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer"
          >
            <p className="text-slate-300 text-sm">{d.day}</p>
            <span className="text-2xl">{d.icon}</span>
            <p className="text-sm">
              <span className="font-semibold">{d.high}</span>{' '}
              <span className="text-slate-400">{d.low}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DailyForecast