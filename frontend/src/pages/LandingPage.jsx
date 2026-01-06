import './LandingPage.css'

function LandingPage({ onSignup, onLogin }) {
  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="logo">Mess4U</div>
        <div className="auth-buttons">
          <button className="btn-signup" onClick={onSignup}>Sign Up</button>
          <button className="btn-login" onClick={onLogin}>Log In</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-left">
          <h1 className="welcome-heading">Welcome to Mess4U!!</h1>
          <h2 className="tagline-large">Your Meal. Your Choice. Your Time.</h2>
          <p className="description">
            Check today's menu from nearby messes before visiting. Save time and eat smarter!
          </p>
        </div>
        <div className="content-right">
          <div className="meal-image">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=1000&fit=crop" 
              alt="Delicious meal setup"
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default LandingPage

