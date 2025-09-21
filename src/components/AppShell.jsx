import React, { useState } from 'react'
import { Menu, X, User, Settings, LogOut, Crown } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const AppShell = ({ children, currentPage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { user, login, logout } = useUser()

  const navigation = [
    { name: 'Dashboard', key: 'dashboard' },
    { name: 'Studio', key: 'studio' },
    { name: 'Pricing', key: 'pricing' }
  ]

  const handleLogin = () => {
    login('demo@meshcraft.ai')
    setIsUserMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-accent">MeshCraft AI</h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => (
                <button
                  key={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    currentPage === item.key
                      ? 'text-accent border-b-2 border-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {user.isLoggedIn && (
                <div className="hidden md:flex items-center space-x-2 text-sm">
                  <Crown className="w-4 h-4 text-accent" />
                  <span className="text-text-secondary">{user.subscriptionTier}</span>
                  <span className="text-text-primary">
                    {user.generationsUsed}/{user.generationsLimit}
                  </span>
                </div>
              )}
              
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 text-text-primary hover:text-accent transition-colors"
                >
                  <User className="w-5 h-5" />
                  {user.isLoggedIn && (
                    <span className="hidden md:inline text-sm">{user.email}</span>
                  )}
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-surface rounded-lg shadow-modal border border-primary z-50">
                    {user.isLoggedIn ? (
                      <>
                        <div className="px-4 py-2 border-b border-primary">
                          <p className="text-sm text-text-primary">{user.email}</p>
                          <p className="text-xs text-text-secondary capitalize">{user.subscriptionTier} Plan</p>
                        </div>
                        <button
                          onClick={() => {
                            onNavigate('pricing')
                            setIsUserMenuOpen(false)
                          }}
                          className="flex items-center w-full px-4 py-2 text-sm text-text-primary hover:bg-bg transition-colors"
                        >
                          <Crown className="w-4 h-4 mr-2" />
                          Upgrade Plan
                        </button>
                        <button
                          onClick={() => {
                            logout()
                            setIsUserMenuOpen(false)
                          }}
                          className="flex items-center w-full px-4 py-2 text-sm text-text-primary hover:bg-bg transition-colors"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={handleLogin}
                        className="w-full px-4 py-2 text-sm text-text-primary hover:bg-bg transition-colors"
                      >
                        Sign In
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-text-primary hover:text-accent transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-surface border-t border-primary">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`block w-full text-left px-3 py-2 text-base font-medium transition-colors ${
                    currentPage === item.key
                      ? 'text-accent bg-bg'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}

export default AppShell