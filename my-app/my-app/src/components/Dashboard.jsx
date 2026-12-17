
import { useState, useEffect } from 'react'

function Dashboard() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])

  useEffect(() => {
    function getData() {
      setPatients(JSON.parse(localStorage.getItem('patients')) || [])
      setAppointments(JSON.parse(localStorage.getItem('appointments')) || [])
    }

    getData()

    window.addEventListener('focus', getData)

    return () => {
      window.removeEventListener('focus', getData)
    }
  }, [])

  const confirmed = appointments.filter(item => item.status === 'Confirmed')
  const completed = appointments.filter(item => item.status === 'Completed')
  const booked = appointments.filter(item => item.status !== 'Completed')

  return (
    <div>
      <img src="Glossy Blue Healthcare Cross Logo.png" alt="Hospital Logo" className="logo" style={{ width: '100px', height: 'auto' }} />

      <p style={{ color: 'white' }}>Welcome to Clinic Management System</p>

      <div className="cards" style={{ color: 'white' }}>
        
        <div className="card">
          <h3>Completed Appointments</h3>
          <h2>{completed.length}</h2>
        </div>
      </div>

      <h2 style={{ color: 'white' }}>Recent Appointments</h2>

      {appointments.length === 0 ? (
        <p style={{ color: 'white' }}>No appointments yet.</p>
      ) : (
        appointments.slice(-5).reverse().map(item => (
          <p style={{ color: 'white' }} key={item.id}>
            {item.name} - {item.date} - {item.status}
          </p>
        ))
      )}
    </div>
  )
}

export default Dashboard
