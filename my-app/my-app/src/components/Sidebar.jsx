
function Sidebar({setPage}) {
  return (
    <aside className="sidebar" style={{fontFamily : 'poppins', color: 'white'}}>
        <img src="Glossy Blue Healthcare Cross Logo.png" alt="Hospital Logo" className="logo" />
      <h2 style={{ fontFamily: 'Poppins', color: 'white' }}>CLINIC MANAGEMENT</h2>

      <nav>
         <button onClick={() => setPage('dashboard')}>DASHBOARD</button>
        <button onClick={() => setPage('appointments')}>BOOK APPOINTMENTS</button>
        <button onClick={() => setPage('confirmed')}>CONFIRMED APPOINTMENTS</button>
        <button onClick={() => setPage('register')}>REGISTER NEW PATIENT</button>
        <button onClick={() => setPage('patients')}>
  SHOW REGISTERED PATIENTS
</button>
      </nav>
    </aside>
  )
}

export default Sidebar
