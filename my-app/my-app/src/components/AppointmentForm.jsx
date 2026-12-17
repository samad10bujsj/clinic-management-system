
import { useState } from 'react'

function AppointmentForm() {

  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [reason, setReason] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const appointment = {
      id: Date.now(),
      name: name,
      date: date,
      time: time,
      reason: reason,
      status: 'Pending'
    }

    const appointments = JSON.parse(localStorage.getItem('appointments')) || []

    appointments.push(appointment)

    localStorage.setItem('appointments', JSON.stringify(appointments))

    setName('')
    setDate('')
    setTime('')
    setReason('')

    alert('Appointment booked successfully!')
  }

  return (
    <div className="patient-form">

      <h2>Book Appointment</h2>

      <form onSubmit={handleSubmit}>

        <label>Patient Name</label>
        <input
          type="text"
          placeholder="Enter patient name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Appointment Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Appointment Time</label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />

        <label>Reason for Appointment</label>
        <input
          type="text"
          placeholder="Enter reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
        />

        <button type="submit">Book Appointment</button>

      </form>

    </div>
  )
}

export default AppointmentForm
