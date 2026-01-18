import { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { publicNavItems, dashboardNavItems, isActiveNavItem } from '../config/navigation'
import './Navbar.css'

export default function Navbar({ 
  variant = 'public', // 'public' | 'dashboard'
  navItems = null, // Optional: override default nav items
  showNavLinks = true 
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser, logout, getUserProfile } = useAuth()
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)
  const [userProfile, setUserProfile] = useState(null)
  const dropdownRef = useRef(null)

  // Load user profile when currentUser changes
  useEffect(() => {
    if (currentUser && variant === 'dashboard') {
      getUserProfile(currentUser.uid).then(profile => {
        setUserProfile(profile)
      })
    }
  }, [currentUser, variant, getUserProfile])

  const handleLogout = async () => {
    try {
      await logout()
      setUserDropdownOpen(false)
      navigate('/')
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  // Get user initials for avatar
  const getUserInitials = () => {
    if (userProfile) {
      const firstName = userProfile.firstName || ''
      const lastName = userProfile.lastName || ''
      if (firstName || lastName) {
        return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || ''
      }
    }
    
    const displayName = currentUser?.displayName || userProfile?.displayName || ''
    if (displayName) {
      const names = displayName.trim().split(' ')
      if (names.length >= 2) {
        return `${names[0].charAt(0)}${names[names.length - 1].charAt(0)}`.toUpperCase()
      }
      return displayName.charAt(0).toUpperCase()
    }
    
    const email = currentUser?.email || ''
    if (email) {
      return email.charAt(0).toUpperCase()
    }
    
    return 'U'
  }
  
  // Determine which nav items to use
  const items = navItems || (variant === 'dashboard' ? dashboardNavItems : publicNavItems)
  const filteredItems = items.filter(item => item.showInNav)
  
  // Check if we're on auth pages
  const isAuthPage = ['/login', '/signup', '/forgot-password', '/reset-password'].includes(location.pathname)
  const isLoginPage = location.pathname === '/login'
  const isSignupPage = location.pathname === '/signup'
  const isForgotPasswordPage = location.pathname === '/forgot-password'
  const isResetPasswordPage = location.pathname === '/reset-password'

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false)
      }
    }

    if (userDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [userDropdownOpen])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleLogoClick = (e) => {
    if (location.pathname !== '/') {
      e.preventDefault()
      navigate('/')
    } else {
      scrollToTop()
    }
  }

  const handleNavClick = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault()
      if (location.pathname !== '/') {
        navigate('/')
        // Wait for navigation then scroll
        setTimeout(() => {
          const element = document.querySelector(path)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }, 100)
      } else {
        const element = document.querySelector(path)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
  }

  // Dashboard variant
  if (variant === 'dashboard') {
    return (
      <header className="header header-dashboard">
        <div className="header-container">
          <div className="header-left">
            <Link to="/" className="logo-container" onClick={handleLogoClick} style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div className="logo-icon-wrapper">
                <span className="material-symbols-outlined">spa</span>
              </div>
              <h2 className="logo-text">ZenPlan</h2>
            </Link>
          </div>
          
          {showNavLinks && filteredItems.length > 0 && (
            <nav className="header-nav">
              {filteredItems.map((item) => {
                const active = isActiveNavItem(item.path, location.pathname)
                // Disable Templates for now
                if (item.path === '/templates') {
                  return (
                    <span
                      key={item.path}
                      className={`nav-link nav-link-disabled ${active ? 'active' : ''}`}
                      style={{ cursor: 'not-allowed', opacity: 0.5 }}
                    >
                      {item.label}
                    </span>
                  )
                }
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-link ${active ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          )}
          
          <div className="header-right">
            <button className="icon-button">
              <span className="material-symbols-outlined">search</span>
            </button>
            <div className="user-profile" ref={dropdownRef}>
              <button 
                className="user-profile-button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              >
                <div className="avatar-wrapper">
                  <span className="avatar-initials">{getUserInitials()}</span>
                </div>
                <div className="online-indicator"></div>
              </button>
              
              {userDropdownOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <p className="user-name">
                      {userProfile?.displayName || currentUser?.displayName || 'User'}
                    </p>
                    <p className="user-email">{currentUser?.email || ''}</p>
                  </div>
                  <div className="user-dropdown-menu">
                    <Link to="/profile" className="dropdown-item" onClick={() => setUserDropdownOpen(false)}>
                      <span className="material-symbols-outlined">person</span>
                      <span>Profile</span>
                    </Link>
                    <Link to="/settings" className="dropdown-item" onClick={() => setUserDropdownOpen(false)}>
                      <span className="material-symbols-outlined">settings</span>
                      <span>Settings</span>
                    </Link>
                    <button className="dropdown-item dropdown-item-signout" onClick={handleLogout}>
                      <span className="material-symbols-outlined">logout</span>
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    )
  }

  // Public variant (default)
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo-container" onClick={handleLogoClick} style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="logo-icon-wrapper">
            <span className="material-symbols-outlined">spa</span>
          </div>
          <h2 className="logo-text">ZenPlan</h2>
        </Link>
        
        {showNavLinks && filteredItems.length > 0 && (
          <nav className="nav-links">
            {filteredItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
        
        <div className="header-actions">
          {isAuthPage ? (
            <>
              <Link to="/login" className={isLoginPage || isForgotPasswordPage || isResetPasswordPage ? "btn-nav-active" : "btn-nav-inactive"}>Log In</Link>
              <Link to="/signup" className={isSignupPage ? "btn-nav-active" : "btn-nav-inactive"}>Sign Up</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn-link">
                <button className="login-btn">Log In</button>
              </Link>
              <Link to="/login" className="btn-primary btn-header" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
