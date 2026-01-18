import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ForgotPasswordPage.css'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { resetPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email) {
      setError('Please enter your email address')
      return
    }

    try {
      setError('')
      setMessage('')
      setLoading(true)
      await resetPassword(email)
      setMessage('Check your email for a password reset link')
    } catch (err) {
      setError(err.message || 'Failed to send reset email')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="forgot-password-page">
      <Navbar showNavLinks={false} currentPage="forgot-password" />
      
      <div className="forgot-password-container">
        <div className="forgot-password-card">
          <div className="forgot-password-icon-wrapper">
            <span className="material-symbols-outlined">lock_reset</span>
          </div>

          <div className="forgot-password-header">
            <h1 className="forgot-password-title">Forgot Password?</h1>
            <p className="forgot-password-description">
              Enter the email address associated with your account and we'll send you a link to reset your password.
            </p>
          </div>

          {error && (
            <div className="error-message" style={{ 
              color: '#ef4444', 
              marginBottom: '1rem', 
              padding: '0.75rem', 
              backgroundColor: '#fee2e2', 
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}>
              {error}
            </div>
          )}

          {message && (
            <div className="success-message" style={{ 
              color: '#10b981', 
              marginBottom: '1rem', 
              padding: '0.75rem', 
              backgroundColor: '#d1fae5', 
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}>
              {message}
            </div>
          )}

          <form className="forgot-password-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                className="form-input" 
                placeholder="e.g. name@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <button type="submit" className="btn-reset" disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>

          <div className="back-to-login">
            <Link to="/login" className="back-link">
              <span className="material-symbols-outlined">arrow_back</span>
              Back to Sign In
            </Link>
          </div>
        </div>

        <Footer variant="auth" />
      </div>
    </div>
  )
}
