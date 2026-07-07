import { convertValue } from '../utils/convertUnits'

function MetricsGrid({ weather, units }) {
  const { current } = weather

  const metrics = [
    { label: 'Feels Like', value: convertValue(current.apparent_temperature, 'temp', units) },
    { label: 'Humidity', value: `${current.relative_humidity_2m}%` },
    { label: 'Wind', value: convertValue(current.wind_speed_10m, 'wind', units) },
    { label: 'Precipitation', value: convertValue(current.precipitation, 'precip', units) },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="bg-slate-900 rounded-xl p-5">
          <p className="text-slate-400 text-sm">{metric.label}</p>
          <p className="text-2xl font-semibold mt-2">{metric.value}</p>
        </div>
      ))}
    </div>
  )
}

export default MetricsGrid