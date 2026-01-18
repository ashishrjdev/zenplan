import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ResetPasswordPage.css'

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [searchParams] = useSearchParams()
  const { confirmResetPassword } = useAuth()
  const navigate = useNavigate()

  const oobCode = searchParams.get('oobCode')

  useEffect(() => {
    if (!oobCode) {
      setError('Invalid reset link. Please request a new password reset.')
    }
  }, [oobCode])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!newPassword || !confirmNewPassword) {
      setError('Please fill in all fields')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (newPassword !== confirmNewPassword) {
      setError('Passwords do not match')
      return
    }

    if (!oobCode) {
      setError('Invalid reset link')
      return
    }

    try {
      setError('')
      setMessage('')
      setLoading(true)
      await confirmResetPassword(oobCode, newPassword)
      setMessage('Password updated successfully! Redirecting to login...')
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    } catch (err) {
      setError(err.message || 'Failed to reset password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="reset-password-page">
      <Navbar showNavLinks={false} currentPage="reset-password" />
      
      <div className="reset-password-container">
        <div className="reset-password-card">
          <div className="reset-password-header">
            <h1 className="reset-password-title">Reset your password</h1>
            <p className="reset-password-description">
              Choose a strong password to keep your ZenPlan secure.
            </p>
          </div>

          {error && (
            <div className="error-message" style={{ 
              color: '#ef4444', 
              marginBottom: '1rem',
              marginLeft: '2rem',
              marginRight: '2rem',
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
              marginLeft: '2rem',
              marginRight: '2rem',
              padding: '0.75rem', 
              backgroundColor: '#d1fae5', 
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}>
              {message}
            </div>
          )}

          <form className="reset-password-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="newPassword" className="form-label">New Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="newPassword" 
                  name="newPassword" 
                  className="form-input password-input" 
                  placeholder="••••••••" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required 
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmNewPassword" className="form-label">Confirm New Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  id="confirmNewPassword" 
                  name="confirmNewPassword" 
                  className="form-input password-input" 
                  placeholder="••••••••" 
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required 
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <span className="material-symbols-outlined">
                    {showConfirmPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="password-requirements">
              <p className="requirements-title">Password Requirements</p>
              <div className="requirements-list">
                <label className="requirement-item">
                  <input type="checkbox" checked disabled className="requirement-checkbox" />
                  <p className="requirement-text checked">At least 8 characters</p>
                </label>
                <label className="requirement-item">
                  <input type="checkbox" disabled className="requirement-checkbox" />
                  <p className="requirement-text">Includes a number</p>
                </label>
                <label className="requirement-item">
                  <input type="checkbox" disabled className="requirement-checkbox" />
                  <p className="requirement-text">Includes a special character</p>
                </label>
              </div>
            </div>

            <button type="submit" className="btn-update" disabled={loading || !oobCode}>
              {loading ? 'Updating...' : 'Update Password'}
            </button>

            <div className="back-to-login">
              <Link to="/login" className="back-link">
                <span className="material-symbols-outlined">arrow_back</span>
                Remembered your password? Log in
              </Link>
            </div>
          </form>
        </div>

        <Footer variant="auth" />
      </div>
    </div>
  )
}
