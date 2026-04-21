import React from 'react'

function startOfWeek(d) {
  const copy = new Date(d)
  const day = copy.getDay()
  copy.setDate(copy.getDate() - day)
  copy.setHours(0, 0, 0, 0)
  return copy
}

function formatHour(h) {
  return `${String(h).padStart(2, '0')}:00`
}

export default function Calendar({ events, viewDate }) {
  const start = startOfWeek(viewDate)
  const days = [...Array(7)].map((_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })

  const hours = [...Array(14)].map((_, i) => i + 7) // 7..20

  return (
    <main className="calendar">
      <div className="cal-header">
        <div className="cal-icon-cell">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <path d="M16 3v4M8 3v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        {days.map((d) => (
          <div key={d.toDateString()} className={"cal-day-header" + (d.toDateString() === new Date().toDateString() ? ' today' : '')}>
            <div className="cal-day-name">{d.toLocaleDateString(undefined, { weekday: 'long' })}</div>
            <div className="cal-day-num">{d.getDate()}</div>
          </div>
        ))}
      </div>
      <div className="cal-body">
        <div className="time-col">
          {hours.map((h) => (
            <div key={h} className="time-slot">{formatHour(h)}</div>
          ))}
        </div>
        <div className="grid-col">
          {days.map((d) => (
            <div key={d.toDateString()} className="day-column">
              <div className="day-card">
                {hours.map((h) => (
                  <div key={h} className="slot" />
                ))}
                {events
                  .filter((ev) => ev.date === d.toISOString().slice(0, 10))
                  .map((ev) => {
                    const [sh, sm] = ev.start.split(':').map(Number)
                    const [eh, em] = ev.end.split(':').map(Number)
                    const hourHeight = 60
                    const top = ((sh - 7) + sm / 60) * hourHeight
                    const height = ((eh - sh) + (em - sm) / 60) * hourHeight
                    const isWork = (ev.category || '').toLowerCase() === 'work'
                    const style = isWork
                      ? { top: top + 'px' }
                      : { top: top + 'px', height: height + 'px' }

                    return (
                      <div
                        key={ev.id}
                        className={`event-card ${ev.category?.toLowerCase()}`}
                        style={style}
                        title={`${ev.title} • ${ev.start} - ${ev.end}`}
                      >
                        <div className="ev-content">
                          <div className="ev-title">{ev.title}</div>
                          <div className="ev-time">{ev.start} — {ev.end}</div>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
