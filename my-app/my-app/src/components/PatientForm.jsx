
import { useState } from 'react'

function PatientForm() {

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const patient = {
      id: Date.now(),
      name,
      phone,
      email
    }

    const patients = JSON.parse(localStorage.getItem('patients')) || []

    patients.push(patient)

    localStorage.setItem('patients', JSON.stringify(patients))

    setName('')
    setPhone('')
    setEmail('')

    alert('Patient registered successfully!')
  }

  return (
    <div className="patient-form">

      <h2>Register New Patient</h2>

      <form onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          Register Patient
        </button>

      </form>

    </div>
  )
}

export default PatientForm
