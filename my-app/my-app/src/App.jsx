import { useState } from 'react'
import Form from './components/Form'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import PatientForm from './components/PatientForm'
import Patients from './components/Patients'
import AppointmentForm from './components/AppointmentForm'
import Confirmed from './components/Confirmed'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
const [page, setPage] = useState('dashboard')
  if (!isLoggedIn) {
    return <Form setIsLoggedIn={setIsLoggedIn} />
  }

  return (
    <div className="app">
      <Sidebar setPage={setPage}/>

      {/* <section>
        <Form />
      </section> */}

      <main className="main-content">
        {page === 'appointments' && <AppointmentForm />}
            {page === 'dashboard' && <Dashboard />}
        {page === 'register' && <PatientForm />}
        {page === 'patients' && <Patients />}
        {page === 'confirmed' && <Confirmed />}
      </main>
    </div>
  )
}

export default App
