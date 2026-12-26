export const money = (n) => `$${n.toFixed(2)}`

export const emailError = (value) => {
  const v = value.trim()
  if (!v) return 'Enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That email looks incomplete. Try name@example.com.'
  return ''
}

export const nameError = (value) => (value.trim().length < 2 ? 'Enter your name.' : '')

const clock = (h) => {
  const hour = Math.floor(h)
  const min = Math.round((h - hour) * 60)
  return `${hour % 12 || 12}${min ? `:${String(min).padStart(2, '0')}` : ''}${hour < 12 ? 'am' : 'pm'}`
}

/** Current weekday (0 = Sunday) and decimal hour in Portland. */
export function portlandNow(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  )
  return {
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday),
    hour: Number(parts.hour) + Number(parts.minute) / 60,
  }
}

const hoursFor = (l, day) => (day === 0 || day === 6 ? l.weekend : l.weekday)

export function openStatus(location, now = portlandNow()) {
  const [open, close] = hoursFor(location, now.day)
  if (now.hour < open) return { open: false, text: `Opens today at ${clock(open)}` }
  if (now.hour < close) return { open: true, text: `Open until ${clock(close)}` }
  return { open: false, text: `Opens tomorrow at ${clock(hoursFor(location, (now.day + 1) % 7)[0])}` }
}

/** Quarter-hour pickup times still available today, or tomorrow's if we have closed. */
export function pickupSlots(location, now = portlandNow()) {
  const build = (day, from) => {
    const [open, close] = hoursFor(location, day)
    const out = []
    for (let t = Math.max(open + 0.25, Math.ceil(from * 4) / 4); t <= close - 0.25; t += 0.25) out.push(clock(t))
    return out
  }
  const today = build(now.day, now.hour + 0.2)
  return today.length
    ? { day: 'Today', slots: today }
    : { day: 'Tomorrow', slots: build((now.day + 1) % 7, 0) }
}

/** The next `count` Saturdays in Portland, for roastery tours. */
export function nextSaturdays(count = 4) {
  const { day, hour } = portlandNow()
  let ahead = (6 - day + 7) % 7
  if (ahead === 0 && hour >= 10) ahead = 7
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', month: 'long', day: 'numeric' })
  return Array.from({ length: count }, (_, i) => fmt.format(new Date(Date.now() + (ahead + i * 7) * 864e5)))
}
