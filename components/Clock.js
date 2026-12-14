import { useEffect, useState } from 'react'

const formatClock = (date) =>
  new Intl.DateTimeFormat(undefined, {
    weekday: 'long', hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).format(date)

export default function Clock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(formatClock(new Date()))
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])
  return <strong id="clock" className="clockStyle">{time || '\u00a0'}</strong>
}
