
import { useState, useEffect } from 'react'

function Patients() {
  const [patients, setPatients] = useState([])

  useEffect(() => {
    const savedPatients = JSON.parse(localStorage.getItem('patients')) || []
    setPatients(savedPatients)
  }, [])

  function deletePatient(id) {
    const newPatients = patients.filter(patient => patient.id !== id)

    setPatients(newPatients)
    localStorage.setItem('patients', JSON.stringify(newPatients))
  }

  return (
    <div className="patients-page">

      <h2>Registered Patients</h2>

      {patients.length === 0 ? (
        <p>No patients registered yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.map(patient => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.phone}</td>
                <td>{patient.email}</td>
                <td>
                  <button onClick={() => deletePatient(patient.id)}>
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

export default Patients
