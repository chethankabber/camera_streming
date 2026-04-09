import { useState, useEffect } from 'react'
import { formatDate, formatTime } from '../utils'

export function useClock() {
  const [time, setTime] = useState(formatTime())
  const [date, setDate] = useState(formatDate())

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      setTime(formatTime(now))
      setDate(formatDate(now))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return { time, date }
}
