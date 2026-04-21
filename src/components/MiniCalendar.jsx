import React from 'react'

export default function MiniCalendar({ viewDate, setViewDate }) {
  const today = new Date()
  const start = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1)
  // compute grid start (previous Sunday)
  const gridStart = new Date(start)
  gridStart.setDate(start.getDate() - start.getDay())
  const days = []
  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart)
    d.setDate(gridStart.getDate() + i)
    days.push(d)
  }
  const month = viewDate.getMonth()

  const prevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))
  }
  const nextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))
  }

  return (
    <div className="mini-cal">
      <div className="mini-cal-head">
        <button className="mini-cal-arrow" onClick={prevMonth} aria-label="Previous month">◀</button>
        <div className="mini-cal-title">{viewDate.toLocaleString(undefined, { month: 'long', year: 'numeric' })}</div>
        <button className="mini-cal-arrow" onClick={nextMonth} aria-label="Next month">▶</button>
      </div>
      <div className="mini-cal-grid">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((n) => (
          <div key={n} className="mini-cal-day-name">{n}</div>
        ))}
        {days.map((d, i) => (
          <div
            key={i}
            className={
              'mini-cal-day' + (d.getMonth() !== month ? ' muted' : '') + (d.toDateString() === today.toDateString() ? ' today' : '')
            }
          >
            {d.getDate()}
          </div>
        ))}
      </div>
    </div>
  )
}
