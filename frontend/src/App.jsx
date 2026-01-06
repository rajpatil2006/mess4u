import { useState, useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import SignupOptions from './pages/SignupOptions'
import LoginPage from './pages/LoginPage'
import ProviderSignup from './pages/ProviderSignup'
import ProviderDashboard from './pages/ProviderDashboard'
import MessDetails from './pages/MessDetails'
import './App.css'

function App() {
  const [view, setView] = useState('landing')
  const [auth, setAuth] = useState({ token: null, user: null })

  useEffect(() => {
    const stored = localStorage.getItem('mess4u_auth')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed?.token && parsed?.user) {
          setAuth(parsed)
          setView('dashboard')
        }
      } catch (err) {
        // ignore parse errors
      }
    }
  }, [])

  const goLanding = () => setView('landing')
  const goSignup = () => setView('signup')
  const goLogin = () => setView('login')
  const goProviderSignup = () => setView('provider-signup')
  const goDashboard = () => setView('dashboard')
  const goMessDetails = () => setView('mess-details')

  const handleLoginSuccess = (data) => {
    const next = { token: data.token, user: data.user }
    setAuth(next)
    localStorage.setItem('mess4u_auth', JSON.stringify(next))
    setView('dashboard')
  }

  const handleLogout = () => {
    setAuth({ token: null, user: null })
    localStorage.removeItem('mess4u_auth')
    setView('landing')
  }

  if (view === 'mess-details' && auth.user) {
    return (
      <MessDetails
        token={auth.token}
        user={auth.user}
        onNavigate={(section) => {
          if (section === 'dashboard') goDashboard()
        }}
        onLogout={handleLogout}
      />
    )
  }

  if (view === 'dashboard' && auth.user) {
    return (
      <ProviderDashboard
        user={auth.user}
        onLogout={handleLogout}
        onNavigate={(section) => {
          if (section === 'mess-details') goMessDetails()
          else goDashboard()
        }}
        activeSection="dashboard"
      />
    )
  }

  if (view === 'signup') {
    return (
      <SignupOptions
        onBack={goLanding}
        onLogin={goLogin}
        onProviderSignup={goProviderSignup}
        onConsumerSignup={goSignup}
      />
    )
  }

  if (view === 'login') {
    return <LoginPage onBack={goLanding} onSignup={goSignup} onLoginSuccess={handleLoginSuccess} />
  }

  if (view === 'provider-signup') {
    return <ProviderSignup onBack={goLanding} onLogin={goLogin} />
  }

  return <LandingPage onSignup={goSignup} onLogin={goLogin} />
}

export default App
