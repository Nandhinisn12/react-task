import React from 'react'

export default function NavBar({ onToday, onPrev, onNext, onOpenCreate }) {
  return (
    <header className="nav">
      <div className="nav-left">
        <div className="nav-user">
          <div className="nav-avatar">U</div>
          <div className="nav-user-info">
            <div className="nav-username">User</div>
            <div className="nav-subtitle">Product Designer • San Francisco</div>
          </div>
        </div>
        <button className="nav-notify" aria-label="Notifications">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.5 17h-7a2.5 2.5 0 0 0 2.5 2.5A2.5 2.5 0 0 0 15.5 17z" fill="currentColor"/>
            <path d="M18 13v-3a6 6 0 1 0-12 0v3l-2 2v1h16v-1z" stroke="currentColor" strokeWidth="0" fill="currentColor"/>
          </svg>
        </button>
      </div>
      <div className="nav-right">
        <button onClick={onPrev} className="btn">◀</button>
        <button onClick={onToday} className="btn">Today</button>
        <button onClick={onNext} className="btn">▶</button>
        <button className="btn ghost">Month</button>
        <button className="btn ghost">Week</button>
        <button className="btn ghost">Day</button>
        <button className="btn primary" onClick={onOpenCreate}>+ New</button>
      </div>
    </header>
  )
}
