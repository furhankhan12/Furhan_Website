// Keep the provider credential on the server. Return only fields the demo uses.
export default async function weather(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const value = req.query.city
  const city = typeof value === 'string' ? value.trim() : ''
  if (!city || city.length > 100) {
    return res.status(400).json({ error: 'Enter a city name of up to 100 characters' })
  }

  const apiKey = process.env.OPENWEATHER_API_KEY
  if (!apiKey) {
    return res.status(503).json({ error: 'Weather is not configured' })
  }

  const url = new URL('https://api.openweathermap.org/data/2.5/weather')
  url.search = new URLSearchParams({ q: city, units: 'imperial', appid: apiKey }).toString()

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(6500),
      redirect: 'error',
    })
    if (response.status === 404) {
      return res.status(404).json({ error: 'City not found' })
    }
    if (!response.ok) {
      return res.status(502).json({ error: 'Weather provider unavailable' })
    }

    const data = await response.json()
    const conditions = data.weather?.[0]
    if (!conditions || !data.main || !data.wind) {
      return res.status(502).json({ error: 'Weather provider unavailable' })
    }

    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=60')
    return res.status(200).json({
      name: data.name, temp: data.main.temp, humidity: data.main.humidity,
      icon: conditions.icon, condition: conditions.main, wind: data.wind.speed,
    })
  } catch {
    // Do not log or forward the provider URL or its response body.
    return res.status(502).json({ error: 'Weather provider unavailable' })
  }
}
