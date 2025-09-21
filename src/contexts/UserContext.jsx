import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    isLoggedIn: false,
    email: '',
    subscriptionTier: 'free',
    generationsUsed: 0,
    generationsLimit: 3
  })

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Futuristic Vehicle',
      description: 'AI-generated sports car with sleek design',
      createdAt: new Date('2024-01-15'),
      models: [
        {
          id: 1,
          name: 'Sports Car v1',
          generatedConfig: { style: 'futuristic', complexity: 0.8 },
          format: 'glTF',
          createdAt: new Date('2024-01-15')
        }
      ]
    },
    {
      id: 2,
      name: 'Architectural Structure',
      description: 'Modern building concept',
      createdAt: new Date('2024-01-10'),
      models: [
        {
          id: 2,
          name: 'Modern Building',
          generatedConfig: { style: 'architectural', complexity: 0.6 },
          format: 'OBJ',
          createdAt: new Date('2024-01-10')
        }
      ]
    }
  ])

  const login = (email) => {
    setUser(prev => ({
      ...prev,
      isLoggedIn: true,
      email
    }))
  }

  const logout = () => {
    setUser(prev => ({
      ...prev,
      isLoggedIn: false,
      email: ''
    }))
  }

  const upgradeSubscription = (tier) => {
    setUser(prev => ({
      ...prev,
      subscriptionTier: tier,
      generationsLimit: tier === 'pro' ? 50 : tier === 'premium' ? 999 : 3
    }))
  }

  const useGeneration = () => {
    setUser(prev => ({
      ...prev,
      generationsUsed: Math.min(prev.generationsUsed + 1, prev.generationsLimit)
    }))
  }

  const addProject = (project) => {
    const newProject = {
      ...project,
      id: projects.length + 1,
      createdAt: new Date(),
      models: []
    }
    setProjects(prev => [newProject, ...prev])
    return newProject
  }

  const addModelToProject = (projectId, model) => {
    const newModel = {
      ...model,
      id: Date.now(),
      createdAt: new Date()
    }
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, models: [...project.models, newModel] }
        : project
    ))
    return newModel
  }

  return (
    <UserContext.Provider value={{
      user,
      projects,
      login,
      logout,
      upgradeSubscription,
      useGeneration,
      addProject,
      addModelToProject
    }}>
      {children}
    </UserContext.Provider>
  )
}