import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import './ProviderSignup.css'
import 'react-toastify/dist/ReactToastify.css'

function ProviderSignup({ onBack, onLogin }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onlyLetters = /^[A-Za-z]+$/
  const passwordRule = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validateField = (field, value) => {
    if (field === 'firstName') {
      if (!value.trim()) return 'First name is required'
      if (!onlyLetters.test(value.trim())) return 'First name must contain only letters'
    }
    if (field === 'lastName') {
      if (!value.trim()) return 'Last name is required'
      if (!onlyLetters.test(value.trim())) return 'Last name must contain only letters'
    }
    if (field === 'email') {
      if (!value.trim()) return 'Email is required'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Enter a valid email address'
    }
    if (field === 'password') {
      if (!value) return 'Password is required'
      if (!passwordRule.test(value)) return 'At least 6 chars, 1 capital, 1 number, 1 special symbol'
    }
    return ''
  }

  const handleBlur = (field) => (e) => {
    const msg = validateField(field, e.target.value)
    if (msg) {
      setErrors((prev) => ({ ...prev, [field]: msg }))
      toast.warn(msg, { toastId: `${field}-warn` })
    } else {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.firstName.trim()) {
      nextErrors.firstName = 'First name is required'
    } else if (!onlyLetters.test(form.firstName.trim())) {
      nextErrors.firstName = 'First name must contain only letters'
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = 'Last name is required'
    } else if (!onlyLetters.test(form.lastName.trim())) {
      nextErrors.lastName = 'Last name must contain only letters'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address'
    }

    if (!form.password) {
      nextErrors.password = 'Password is required'
    } else if (!passwordRule.test(form.password)) {
      nextErrors.password =
        'At least 6 chars, 1 capital, 1 number, 1 special symbol'
    }

    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      const firstError = Object.values(nextErrors)[0]
      if (firstError) toast.error(firstError, { toastId: 'submit-error' })
      return
    }

    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      password: form.password,
      phone: form.phone.trim() || undefined,
    }

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

    setSubmitting(true)
    fetch(`${API_BASE}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (!res.ok) {
          throw new Error(data.message || 'Signup failed')
        }
        toast.success(data.message || 'Signup successful', { toastId: 'signup-success' })
        setForm({ firstName: '', lastName: '', email: '', password: '', phone: '' })
        onLogin()
      })
      .catch((err) => {
        toast.error(err.message || 'Signup failed', { toastId: 'signup-error' })
      })
      .finally(() => setSubmitting(false))
  }

  return (
    <div className="provider-signup-page">
      <header className="provider-signup-header">
        <div className="logo">Mess4U</div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={onBack}>Back</button>
          <button className="btn-primary" onClick={onLogin}>Login</button>
        </div>
      </header>

      <main className="provider-form-wrapper">
        <h2 className="form-title">Create Your Account as Mess Provider</h2>
        <form className="provider-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <input
              type="text"
              placeholder="First Name"
              className={`input ${errors.firstName ? 'input-error' : ''}`}
              value={form.firstName}
              onChange={handleChange('firstName')}
              onBlur={handleBlur('firstName')}
            />
            {errors.firstName && <p className="error-text">{errors.firstName}</p>}
          </div>

          <div className="field">
            <input
              type="text"
              placeholder="Last Name"
              className={`input ${errors.lastName ? 'input-error' : ''}`}
              value={form.lastName}
              onChange={handleChange('lastName')}
              onBlur={handleBlur('lastName')}
            />
            {errors.lastName && <p className="error-text">{errors.lastName}</p>}
          </div>

          <div className="field">
            <input
              type="email"
              placeholder="Email Address"
              className={`input ${errors.email ? 'input-error' : ''}`}
              value={form.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="field">
            <input
              type="password"
              placeholder="Password"
              className={`input ${errors.password ? 'input-error' : ''}`}
              value={form.password}
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
            />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </div>

          <div className="field">
            <input
              type="text"
              placeholder="Phone (optional)"
              className="input"
              value={form.phone}
              onChange={handleChange('phone')}
            />
          </div>

          <button type="submit" className="btn-primary submit-btn" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Sign Up'}
          </button>
        </form>
        <ToastContainer position="top-right" autoClose={2000} hideProgressBar />
      </main>
    </div>
  )
}

export default ProviderSignup

