import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import './LoginPage.css'
import 'react-toastify/dist/ReactToastify.css'

function LoginPage({ onBack, onSignup, onLoginSuccess }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const validate = () => {
    if (!form.email.trim()) return 'Email is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Enter a valid email address'
    if (!form.password) return 'Password is required'
    return ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const err = validate()
    if (err) {
      toast.error(err, { toastId: 'login-error' })
      return
    }

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
    setSubmitting(true)
    fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.email.trim(),
        password: form.password,
      }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data.message || 'Login failed')
        toast.success('Login successful', { toastId: 'login-success' })
        setForm({ email: '', password: '' })
        onLoginSuccess?.(data)
      })
      .catch((err) => toast.error(err.message || 'Login failed', { toastId: 'login-error' }))
      .finally(() => setSubmitting(false))
  }

  return (
    <div className="login-page">
      <header className="login-header">
        <div className="logo">Mess4U</div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={onBack}>Back</button>
          <button className="btn-primary" onClick={onSignup}>Sign Up</button>
        </div>
      </header>

      <main className="login-form-wrapper">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2 className="form-title">Mess Provider Login</h2>
          <input
            type="email"
            placeholder="Email Address"
            className="input"
            value={form.email}
            onChange={handleChange('email')}
          />
          <input
            type="password"
            placeholder="Password"
            className="input"
            value={form.password}
            onChange={handleChange('password')}
          />
          <button type="submit" className="btn-primary submit-btn" disabled={submitting}>
            {submitting ? 'Logging in...' : 'Log In'}
          </button>
        </form>
      </main>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
    </div>
  )
}

export default LoginPage

