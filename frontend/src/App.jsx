import { useState, useEffect } from 'react'
import './App.css'

// API base URL from environment variable
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

function App() {
  // --- State ---
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Form state
  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    age: '',
    doctorName: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: ''
  })

  // Dashboard counts
  const [total, setTotal] = useState(0)
  const [pending, setPending] = useState(0)
  const [completed, setCompleted] = useState(0)
  const [cancelled, setCancelled] = useState(0)

  // Search
  const [searchTerm, setSearchTerm] = useState('')

  // Editing state
  const [editingId, setEditingId] = useState(null)

  // Messages
  const [success, setSuccess] = useState('')
  const [msgType, setMsgType] = useState('')

  // Load appointments from backend
  useEffect(() => {
    async function fetchAppointments() {
      setLoading(true)
      try {
        const res = await fetch(`${API_BASE}/appointments`)
        if (!res.ok) throw new Error('Failed to load appointments')
        const data = await res.json()
        setAppointments(data)

        // Update dashboard counts
        const counts = { total: data.length, pending: 0, completed: 0, cancelled: 0 }
        data.forEach(a => {
          counts.total++
          if (a.status === 'Pending') counts.pending++
          if (a.status === 'Completed') counts.completed++
          if (a.status === 'Cancelled') counts.cancelled++
        })
        setTotal(counts.total)
        setPending(counts.pending)
        setCompleted(counts.completed)
        setCancelled(counts.cancelled)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchAppointments()
  }, [API_BASE, searchTerm])

  // Update form field on change
  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  // Add or update appointment
  const saveAppointment = async e => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      let method, url
      if (editingId) {
        method = 'PUT'
        url = `${API_BASE}/appointments/${editingId}`
      } else {
        method = 'POST'
        url = `${API_BASE}/appointments`
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, status: editingId ? undefined : 'Pending' })
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Server error')
      }

      const data = await res.json()
      setAppointments(prev => [...prev, data])

      // Update counts after adding new appointment
      setTotal(prev => prev + 1)
      setPending(prev => prev + 1) // new appointments default to Pending

      // Clear/ reset form
      if (!editingId) {
        setForm({
          patientName: '', phone: '', age: '',
          doctorName: '', appointmentDate: '',
          appointmentTime: '', reason: ''
        })
        setEditingId(null)
      } else {
        // When editing, refresh the edited item
        const idx = appointments.findIndex(a => a._id === editingId)
        if (idx > -1) setAppointments(prev => prev.map((a, i) =>
          a._id === editingId ? data : a
        ))
        setEditingId(null)
      }

      setSuccess(`${editingId ? 'Updated' : 'Booked'} appointment successfully`)
      setMsgType('success')
    } catch (err) {
      setError(err.message)
      setMsgType('error')
    }
  }

  // Delete appointment
  const deleteAppointment = async id => {
    if (!confirm('Are you sure you want to delete this appointment?')) return
    setError('')

    try {
      const res = await fetch(`${API_BASE}/appointments/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')

      setAppointments(prev => prev.filter(a => a._id !== id))

      // Update counts
      setTotal(prev => prev - 1)
      // Adjust status count based on what was deleted
      const old = appointments.find(a => a._id === id)
      if (old) {
        if (old.status === 'Pending') setPending(prev => Math.max(0, prev - 1))
        if (old.status === 'Completed') setCompleted(prev => Math.max(0, prev - 1))
        if (old.status === 'Cancelled') setCancelled(prev => Math.max(0, prev - 1))
      }

      setSuccess('Appointment deleted successfully')
      setMsgType('success')
    } catch (err) {
      setError(err.message)
      setMsgType('error')
    }
  }

  // Filter appointments by search term
  const filteredAppointments = appointments.filter(a =>
    a.patientName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Status change handler
  const handleStatusChange = async (id, newStatus) => {
    setError('')
    try {
      const res = await fetch(`${API_BASE}/appointments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })
      if (!res.ok) throw new Error('Failed to update status')
      const updated = await res.json()
      setAppointments(prev =>
        prev.map(a => a._id === id ? updated : a)
      )
      setSuccess('Status updated successfully')
      setMsgType('success')
    } catch (err) {
      setError(err.message)
      setMsgType('error')
    }
  }

  // Initial form load: if editing, populate form
  useEffect(() => {
    if (editingId) {
      const appointment = appointments.find(a => a._id === editingId)
      if (appointment) {
        setForm({
          patientName: appointment.patientName,
          phone: appointment.phone,
          age: String(appointment.age),
          doctorName: appointment.doctorName,
          appointmentDate: appointment.appointmentDate,
          appointmentTime: appointment.appointmentTime,
          reason: appointment.reason || ''
        })
      }
    }
  }, [editingId, appointments])

  // --- Render ---

  // Dashboard cards
  const dashboard = () => (
    <div className="dashboard">
      <div className="card total">
        <h3>Total</h3>
        <div className="number">{total}</div>
      </div>
      <div className="card pending">
        <h3>Pending</h3>
        <div className="number">{pending}</div>
      </div>
      <div className="card completed">
        <h3>Completed</h3>
        <div className="number">{completed}</div>
      </div>
      <div className="card cancelled">
        <h3>Cancelled</h3>
        <div className="number">{cancelled}</div>
      </div>
    </div>
  )

  // Appointment card / row
  const AppointmentRow = ({ a }) => (
    <div className="appointment-card">
      <div>
        <strong>Patient:</strong> {a.patientName}
      </div>
      <div>
        <strong>Doctor:</strong> {a.doctorName}
      </div>
      <div>
        <strong>Date:</strong> {a.appointmentDate}
      </div>
      <div>
        <strong>Time:</strong> {a.appointmentTime}
      </div>
      <div>
        <strong>Status:</strong> <span className={a.status.toLowerCase()}>{a.status}</span>
      </div>
      <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
        <button
          onClick={() => handleStatusChange(a._id, 'Completed')}
          className="btn-small success"
          title="Mark as Completed"
        >
          ✓ Done
        </button>
        <button
          onClick={() => handleStatusChange(a._id, 'Cancelled')}
          className="btn-small danger"
          title="Cancel"
        >
          ✗ Cancel
        </button>
        <button
          onClick={() => setEditingId(a._id)}
          className="btn-small edit"
          title="Edit"
        >
          ✎ Edit
        </button>
        <button
          onClick={() => deleteAppointment(a._id)}
          className="btn-small delete"
          title="Delete"
        >
          ✕ Del
        </button>
      </div>
    </div>
  )

  // Search box
  const SearchBox = () => (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search by patient name..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        aria-label="Search appointments"
      />
    </div>
  )

  // Form component
  const Form = () => (
    <form onSubmit={e => saveAppointment(e)} className="form-card">
      <h3>{editingId ? 'Edit Appointment' : 'Book New Appointment'}</h3>

      <input
        type="text"
        name="patientName"
        placeholder="Patient name"
        value={form.patientName}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="doctorName"
        placeholder="Doctor name"
        value={form.doctorName}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="appointmentDate"
        value={form.appointmentDate}
        onChange={handleChange}
        required
      />
      <input
        type="time"
        name="appointmentTime"
        value={form.appointmentTime}
        onChange={handleChange}
        required
      />
      <textarea
        name="reason"
        placeholder="Reason for visit (optional)"
        value={form.reason}
        onChange={handleChange}
      ></textarea>

      <div className="form-actions">
        <button type="submit"
          disabled={loading}
          className="btn-primary">
          {editingId ? 'Update' : 'Book Appointment'}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setForm({
                patientName: '', phone: '', age: '',
                doctorName: '', appointmentDate: '',
                appointmentTime: '', reason: ''
              })
              setEditingId(null)
              setSuccess('')
            }}
            className="btn-secondary"
            title="Cancel edit"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )

  // --- Layout ---
  return (
    <div className="app">
      {/* Dashboard header with counts */}
      <header className="header">
        <h2>MedicoSlot — Clinic Appointment Management</h2>
        <div className="actions">
          <SearchBox />
        </div>
      </header>

      <main className="main-content">
        {/* Dashboard cards */}
        <section className="dashboard-section">
          {dashboard()}
        </section>

        {/* Appointments list / form area */}
        <section className="appointments-section">
          {/* Form */}
          <section className="form-area">
            {loading ? (
              <p>Loading appointments…</p>
            ) : error && (
              <p className="error">{error}</p>
            )}
            <Form />
          </section>

          {/* Appointments list */}
          <section className="list-area">
            <h3>Appointments</h3>
            {filteredAppointments.length === 0 && searchTerm && (
              <p>No appointments found matching "{searchTerm}".</p>
            )}
            {loading ? (
              <p>Loading…</p>
            ) : !error && filteredAppointments.length === 0 && (
              <p>No appointments found.</p>
            )}
            <div className="appointments-list">
              {filteredAppointments.map(a => (
                <AppointmentRow key={a._id} a={a} />
              ))}
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}

export default App
