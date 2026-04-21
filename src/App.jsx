import { useState, useMemo, useEffect } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import Sidebar from './components/Sidebar'
import Calendar from './components/Calendar'
import EventModal from './components/EventModal'

function App() {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Team Standup',
      date: new Date().toISOString().slice(0, 10),
      start: '09:00',
      end: '09:30',
      location: 'Zoom',
      category: 'Work',
    },
    {
      id: 2,
      title: 'Doctor',
      date: new Date(Date.now() + 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10),
      start: '14:00',
      end: '15:00',
      location: 'Clinic',
      category: 'Health',
    },
  ])
  const [viewDate, setViewDate] = useState(new Date())
  const [showModal, setShowModal] = useState(false)
  const [filters, setFilters] = useState({ Personal: true, Tasks: true, Birthdays: true })

  const addEvent = (ev) => {
    setEvents((s) => [{ ...ev, id: Date.now() }, ...s])
    setShowModal(false)
  }

  useEffect(() => {
    const handler = (e) => {
      const d = e.detail && e.detail.date
      if (d) setViewDate(new Date(d))
    }
    window.addEventListener('miniCalendarSet', handler)
    return () => window.removeEventListener('miniCalendarSet', handler)
  }, [])

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (e.category === 'Personal' && !filters.Personal) return false
      if (e.category === 'Tasks' && !filters.Tasks) return false
      if (e.category === 'Birthdays' && !filters.Birthdays) return false
      return true
    })
  }, [events, filters])

  return (
    <div className="app-root">
      <NavBar
        onToday={() => setViewDate(new Date())}
        onPrev={() => setViewDate((d) => new Date(d.setDate(d.getDate() - 7)))}
        onNext={() => setViewDate((d) => new Date(d.setDate(d.getDate() + 7)))}
        onOpenCreate={() => setShowModal(true)}
      />
      <div className="app-body">
        <Sidebar
          events={events}
          viewDate={viewDate}
          filters={filters}
          setFilters={setFilters}
        />
        <Calendar events={filteredEvents} viewDate={viewDate} />
      </div>
      {showModal && <EventModal onClose={() => setShowModal(false)} onSave={addEvent} />}
    </div>
  )
}

export default App
