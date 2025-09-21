import React from 'react'
import { Plus, Eye, Download, Share2, Calendar, Zap } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Dashboard = ({ onNavigate }) => {
  const { user, projects } = useUser()

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeIn">
          Welcome to <span className="text-accent">MeshCraft AI</span>
        </h1>
        <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          Generate, refine, and embed 3D models effortlessly with AI. 
          Transform your ideas into stunning 3D content in minutes.
        </p>
        
        {!user.isLoggedIn && (
          <div className="bg-surface rounded-xl p-6 mb-8 max-w-md mx-auto border border-primary">
            <h3 className="text-lg font-semibold mb-2">Get Started Today</h3>
            <p className="text-text-secondary text-sm mb-4">
              Sign in to start creating amazing 3D models with AI
            </p>
            <button className="btn-primary w-full">
              Sign In / Sign Up
            </button>
          </div>
        )}

        <button
          onClick={() => onNavigate('studio')}
          className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Start Creating</span>
        </button>
      </div>

      {/* Stats Row */}
      {user.isLoggedIn && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-accent rounded-lg mx-auto mb-4">
              <Zap className="w-6 h-6 text-bg" />
            </div>
            <h3 className="text-2xl font-bold mb-1">{user.generationsUsed}</h3>
            <p className="text-text-secondary">Generations Used</p>
            <p className="text-sm text-text-secondary mt-1">
              {user.generationsLimit - user.generationsUsed} remaining
            </p>
          </div>
          
          <div className="card text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-lg mx-auto mb-4">
              <Eye className="w-6 h-6 text-text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-1">{projects.length}</h3>
            <p className="text-text-secondary">Projects Created</p>
          </div>
          
          <div className="card text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-surface rounded-lg mx-auto mb-4 border border-primary">
              <Download className="w-6 h-6 text-text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-1">
              {projects.reduce((acc, project) => acc + project.models.length, 0)}
            </h3>
            <p className="text-text-secondary">Models Generated</p>
          </div>
        </div>
      )}

      {/* Recent Projects */}
      {user.isLoggedIn && projects.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Recent Projects</h2>
            <button
              onClick={() => onNavigate('studio')}
              className="btn-secondary"
            >
              View All
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((project) => (
              <div key={project.id} className="card hover:shadow-modal transition-all duration-300 cursor-pointer group">
                <div className="aspect-video bg-bg rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Eye className="w-8 h-8 text-accent" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div className="flex space-x-2">
                      <button className="p-2 bg-surface rounded-lg hover:bg-primary transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-surface rounded-lg hover:bg-primary transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-surface rounded-lg hover:bg-primary transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1 text-text-secondary">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(project.createdAt)}</span>
                  </div>
                  <span className="text-accent font-medium">
                    {project.models.length} model{project.models.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features Overview */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-center mb-8">Powerful AI Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">AI Generation</h3>
            <p className="text-text-secondary text-sm">
              Create unique 3D models from text prompts with advanced AI
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Real-time Preview</h3>
            <p className="text-text-secondary text-sm">
              See your models in 3D as you adjust parameters in real-time
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Download className="w-8 h-8 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">Multiple Formats</h3>
            <p className="text-text-secondary text-sm">
              Export in OBJ, FBX, glTF and more for any workflow
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Share2 className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Web Embedding</h3>
            <p className="text-text-secondary text-sm">
              Share your models anywhere with embeddable viewers
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-surface rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-4">Ready to Create Something Amazing?</h2>
        <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
          Join thousands of creators who are already using MeshCraft AI to bring their 3D visions to life.
          Start with our free tier and upgrade as you grow.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('studio')}
            className="btn-primary px-8 py-3"
          >
            Start Creating Now
          </button>
          <button
            onClick={() => onNavigate('pricing')}
            className="btn-secondary px-8 py-3"
          >
            View Pricing
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard