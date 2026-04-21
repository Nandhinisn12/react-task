import React from 'react'

function Progress({ value }) {
  return (
    <div className="progress">
      <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}

export default function CategoryColumn({ events = [] }) {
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

  return (
    <aside className="category-col">
      <div className="cat-header">Categories</div>
      <div className="cat-list">
        {categories.map((c) => {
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
                <Progress value={pct} />
              </div>
            </div>
          )
        })}
      </div>
    </aside>
  )
}
