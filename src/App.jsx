import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ModelStudio from './components/ModelStudio'
import PricingPage from './components/PricingPage'
import { UserProvider } from './contexts/UserContext'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />
      case 'studio':
        return <ModelStudio onNavigate={setCurrentPage} />
      case 'pricing':
        return <PricingPage onNavigate={setCurrentPage} />
      default:
        return <Dashboard onNavigate={setCurrentPage} />
    }
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-bg text-text-primary">
        <AppShell currentPage={currentPage} onNavigate={setCurrentPage}>
          {renderPage()}
        </AppShell>
      </div>
    </UserProvider>
  )
}

export default App