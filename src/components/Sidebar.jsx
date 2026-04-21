import React from 'react'
import MiniCalendar from './MiniCalendar'

export default function Sidebar({ events, viewDate, filters, setFilters }) {
  const upcoming = events
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .filter((e) => new Date(e.date) >= new Date())
    .slice(0, 2)

  return (
    <aside className="sidebar">

      <div className="section">
        <MiniCalendar viewDate={viewDate} setViewDate={(d) => {
          // Sidebar controls change month but keep the same day where possible
          // `d` is already the first of the month from MiniCalendar
          const nd = new Date(d)
          setTimeout(() => {
            // bubble up via dispatching a custom event for now
            const ev = new CustomEvent('miniCalendarSet', { detail: { date: nd } })
            window.dispatchEvent(ev)
          }, 0)
        }} />
      </div>

      <div className="section">
        <div className="section-title">Later</div>
        {upcoming.length ? (
          upcoming.map((ev) => (
            <div key={ev.id} className="up-card">
              <div className="up-title">{ev.title}</div>
              <div className="up-meta">{ev.date} • {ev.start}</div>
            </div>
          ))
        ) : (
          <div className="up-empty">No upcoming events</div>
        )}
      </div>

      <div className="section">
        <div className="section-title">My Calendars</div>
        <div className="my-cal-list">
          <label className="cal-row"><input type="checkbox" defaultChecked /> Work</label>
          <label className="cal-row"><input type="checkbox" defaultChecked /> Personal</label>
          <label className="cal-row"><input type="checkbox" /> Holidays</label>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Categories</div>
        <div className="cat-list">
          {(() => {
            const counts = events.reduce((acc, e) => {
              const k = e.category || 'Other'
              acc[k] = (acc[k] || 0) + 1
              return acc
            }, {})
            const categories = [
              { key: 'Work', color: '#1f6feb' },
              { key: 'Personal', color: '#ff7a59' },
              { key: 'Health', color: '#10b981' },
              { key: 'Tasks', color: '#a78bfa' },
              { key: 'Birthdays', color: '#f59e0b' },
            ]
            const max = Math.max(1, ...Object.values(counts))
            return categories.map((c) => {
              const count = counts[c.key] || 0
              const pct = Math.round((count / max) * 100)
              return (
                <div key={c.key} className="cat-item">
                  <div className="cat-left">
                    <span className="cat-dot" style={{ background: c.color }} />
                    <div className="cat-name">{c.key}</div>
                  </div>
                  <div className="cat-right">
                    <div className="cat-count">{count}</div>
                    <div className="progress"><div className="progress-fill" style={{ width: `${pct}%`, background: c.color }} /></div>
                  </div>
                </div>
              )
            })
          })()}
        </div>
      </div>
    </aside>
  )
}
