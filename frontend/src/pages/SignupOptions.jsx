import './SignupOptions.css'

function SignupOptions({ onBack, onLogin, onProviderSignup, onConsumerSignup }) {
  return (
    <div className="signup-options-page">
      <header className="signup-header">
        <div className="logo">Mess4U</div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={onBack}>Back</button>
          <button className="btn-primary" onClick={onLogin}>Login</button>
        </div>
      </header>

      <main className="cards-wrapper">
        <section className="signup-card">
          <div className="card-icon">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=300&fit=crop"
              alt="Mess provider illustration"
            />
          </div>
          <h2 className="card-title">Are you a Mess Provider?</h2>
          <button className="btn-primary" onClick={onProviderSignup}>Sign Up</button>
        </section>

        <section className="signup-card">
          <div className="card-icon">
            <img
              src="https://cdn-icons-png.flaticon.com/512/6153/6153863.png"
              alt="Looking for a mess"
            />
          </div>
          <h2 className="card-title">Looking for a Mess?</h2>
          <button className="btn-primary" onClick={onConsumerSignup}>Sign Up</button>
        </section>
      </main>
    </div>
  )
}

export default SignupOptions