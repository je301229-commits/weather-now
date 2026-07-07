export function celsiusToFahrenheit(c) {
  return c * 9 / 5 + 32
}

export function kmhToMph(kmh) {
  return kmh * 0.621371
}

export function mmToInches(mm) {
  return mm * 0.0393701
}

// Central helper: given a raw metric value and a "type", 
// converts it if units === 'imperial', and returns both the number and the correct unit label.
export function convertValue(value, type, units) {
  if (units === 'metric') {
    const suffix = { temp: '°', wind: ' km/h', precip: ' mm' }[type]
    return `${Math.round(value)}${suffix}`
  }

  // imperial
  if (type === 'temp') return `${Math.round(celsiusToFahrenheit(value))}°`
  if (type === 'wind') return `${Math.round(kmhToMph(value))} mph`
  if (type === 'precip') return `${mmToInches(value).toFixed(2)} in`
}