export default async function getWeather(location: string) {
  const apiKey = 'c9a8b2e578ff4ee0a9a235956251409'
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&lang=pt`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  const data = await response.json()
  return data as WeatherResponse
}

import type { WeatherResponse } from '~/types/WeatherAPI'
