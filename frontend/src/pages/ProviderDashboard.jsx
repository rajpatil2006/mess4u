import './ProviderDashboard.css'

function ProviderDashboard({ user, onLogout, onNavigate, activeSection = 'dashboard' }) {
  const displayName = user?.firstName
    ? `${user.firstName} ${user.lastName || ''}`.trim()
    : user?.email || 'Mess Provider'

  return (
    <div className="provider-dashboard">
      <div className="floating-shape shape-1" />
      <div className="floating-shape shape-2" />
      <div className="floating-shape shape-3" />

      <aside className="dash-sidebar glassy">
        <div className="logo">Mess4U</div>
        <nav className="nav-links">
          <button className={`nav-link ${activeSection === 'dashboard' ? 'active' : ''}`} onClick={() => onNavigate('dashboard')}>
            Dashboard
          </button>
          <button className={`nav-link ${activeSection === 'mess-details' ? 'active' : ''}`} onClick={() => onNavigate('mess-details')}>
            Mess Details
          </button>
          <button className="nav-link">Today&apos;s Menu</button>
          <button className="nav-link">Menu History</button>
        </nav>
        <button className="btn-logout" onClick={onLogout}>Logout</button>
      </aside>

      <main className="dash-main">
        <header className="dash-header">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1 className="hero-title">
              Hello, <span className="highlight">{displayName}</span> ✨
            </h1>
            <p className="subtext">Here&apos;s a quick look at your mess today.</p>
          </div>
          <div className="hero-actions">
            <button className="btn-primary ghost">View Profile</button>
            <button className="btn-primary">New Menu</button>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card glassy">
            <p className="stat-label">Active Menus</p>
            <h2 className="stat-value">5</h2>
            <p className="stat-hint">Based on today&apos;s schedule</p>
          </div>
          <div className="stat-card glassy">
            <p className="stat-label">Orders Today</p>
            <h2 className="stat-value">42</h2>
            <p className="stat-hint">Real-time updates enabled</p>
          </div>
          <div className="stat-card glassy">
            <p className="stat-label">Rating</p>
            <h2 className="stat-value">4.8</h2>
            <p className="stat-hint">Great job! Keep it up.</p>
          </div>
        </section>

        <section className="panels-grid">
          <div className="panel glassy">
            <div className="panel-header">
              <h3>Today&apos;s Highlights</h3>
              <button className="chip">Live</button>
            </div>
            <ul className="list">
              <li className="list-item">
                <div>
                  <p className="list-title">Breakfast Menu</p>
                  <p className="list-sub">Poha, Upma, Chai</p>
                </div>
                <span className="badge">Served</span>
              </li>
              <li className="list-item">
                <div>
                  <p className="list-title">Lunch Menu</p>
                  <p className="list-sub">Dal Tadka, Jeera Rice, Salad</p>
                </div>
                <span className="badge warning">Preparing</span>
              </li>
              <li className="list-item">
                <div>
                  <p className="list-title">Dinner Menu</p>
                  <p className="list-sub">Paneer Masala, Roti, Gulab Jamun</p>
                </div>
                <span className="badge neutral">Scheduled</span>
              </li>
            </ul>
          </div>

          <div className="panel glassy">
            <div className="panel-header">
              <h3>Quick Actions</h3>
            </div>
            <div className="actions-grid">
              <button className="action-card">
                <span className="action-title">Add Menu</span>
                <span className="action-sub">Create a new meal plan</span>
              </button>
              <button className="action-card">
                <span className="action-title">Update Stock</span>
                <span className="action-sub">Keep items in sync</span>
              </button>
              <button className="action-card">
                <span className="action-title">View Feedback</span>
                <span className="action-sub">See what users say</span>
              </button>
              <button className="action-card">
                <span className="action-title">Reports</span>
                <span className="action-sub">Export weekly stats</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ProviderDashboard

