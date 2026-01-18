// Navigation configuration for different page types

export const publicNavItems = [
  { path: '/', label: 'Home', showInNav: false },
  { path: '#features', label: 'Features', showInNav: true },
  { path: '#pricing', label: 'Pricing', showInNav: true },
  { path: '#contact', label: 'Contact Us', showInNav: true }
]

export const dashboardNavItems = [
  { path: '/dashboard', label: 'Dashboard', showInNav: true },
  { path: '/templates', label: 'Templates', showInNav: true }
]

// Helper function to determine if a path matches the current location
export const isActiveNavItem = (navPath, currentPath) => {
  // For hash links, check if current path is the base path
  if (navPath.startsWith('#')) {
    return currentPath === '/' || currentPath === navPath
  }
  // For regular paths, check exact match
  return currentPath === navPath || currentPath.startsWith(navPath + '/')
}
