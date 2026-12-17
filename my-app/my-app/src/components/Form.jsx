
function Form({ setIsLoggedIn }) {
  return (
    <div className="login-container" style={{fontFamily : 'poppins'}}>
      <h1>CLINIC MANAGEMENT SYSTEM</h1>
      <h2>Welcome!</h2>
      <p>Sign in to manage clinic appointments</p>

      <form className="login-button">
        <input
          type="email"
          placeholder="Register Patient Name Here"
        required
        />

        <input
          type="number"
          placeholder="Register Patient ID Here"
          required
        />

        <button type="submit">
          LOG IN
        </button>
        <button type="button" onClick={() => setIsLoggedIn(true)}>
        CONTINUE WITHOUT REGISTRATION
        </button>
      </form>
    </div>
  )
}

export default Form
