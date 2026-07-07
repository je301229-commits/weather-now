import { useState } from 'react'
import { getWeatherInfo } from '../utils/weatherCodes'
import { formatHour } from '../utils/formatDate'
import { convertValue } from '../utils/convertUnits'

function HourlyForecast({ hourly, daily, units }) {
  const [selectedDate, setSelectedDate] = useState(daily.time[0])

  const hoursForDay = hourly.time
    .map((time, i) => ({
      time,
      temp: hourly.temperature_2m[i],
      code: hourly.weather_code[i],
    }))
    .filter((h) => h.time.startsWith(selectedDate))

  return (
    <div className="bg-slate-900 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Hourly forecast</h3>

        <select
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="bg-slate-800 text-white text-sm px-3 py-2 rounded-lg outline-none cursor-pointer hover:bg-slate-700 focus:ring-2 focus:ring-indigo-500 transition"
        >
          {daily.time.slice(0, 7).map((date) => (
            <option key={date} value={date}>
              {new Date(date).toLocaleDateString('en-US', { weekday: 'long' })}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto">
        {hoursForDay.map((h, i) => {
          const { icon } = getWeatherInfo(h.code)
          return (
            <div
              key={i}
              tabIndex={0}
              className="flex items-center justify-between bg-slate-800 rounded-lg px-4 py-3 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{icon}</span>
                <span>{formatHour(h.time)}</span>
              </div>
              <span className="font-medium">{convertValue(h.temp, 'temp', units)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default HourlyForecast