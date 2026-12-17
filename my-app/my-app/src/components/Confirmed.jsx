
import { useState, useEffect } from 'react'

function Confirmed() {
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    const savedAppointments = JSON.parse(localStorage.getItem('appointments')) || []
    setAppointments(savedAppointments)
  }, [])

  function deleteAppointment(id) {
    const newAppointments = appointments.filter(item => item.id !== id)
    setAppointments(newAppointments)
    localStorage.setItem('appointments', JSON.stringify(newAppointments))
  }

  function editAppointment(appointment) {
    const name = prompt('Enter patient name', appointment.name)
    const date = prompt('Enter appointment date', appointment.date)
    const time = prompt('Enter appointment time', appointment.time)
    const reason = prompt('Enter reason', appointment.reason)

    if (name && date && time && reason) {
      const newAppointments = appointments.map(item =>
        item.id === appointment.id
          ? { ...item, name, date, time, reason }
          : item
      )

      setAppointments(newAppointments)
      localStorage.setItem('appointments', JSON.stringify(newAppointments))
    }
  }

  function completeAppointment(id) {
    const newAppointments = appointments.map(item =>
      item.id === id ? { ...item, status: 'Completed' } : item
    )

    setAppointments(newAppointments)
    localStorage.setItem('appointments', JSON.stringify(newAppointments))
  }

  return (
    <div className="patients-page">
      <h2>Confirmed Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map(appointment => (
              <tr key={appointment.id}>
                <td>{appointment.name}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.reason}</td>
                <td>{appointment.status}</td>
                <td>
                  <button onClick={() => editAppointment(appointment)}>
                    Edit
                  </button>

                  <button onClick={() => completeAppointment(appointment.id)}>
                    Complete
                  </button>

                  <button onClick={() => deleteAppointment(appointment.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Confirmed
