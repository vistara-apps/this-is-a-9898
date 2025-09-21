import React, { useState, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import { Play, Download, Share2, Settings, RotateCcw, Save } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import ModelViewer from './ModelViewer'
import ParametricControls from './ParametricControls'
import ExportModal from './ExportModal'

const ModelStudio = ({ onNavigate }) => {
  const { user, useGeneration, addProject, addModelToProject } = useUser()
  const [currentModel, setCurrentModel] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationConfig, setGenerationConfig] = useState({
    prompt: '',
    style: 'modern',
    complexity: 0.5,
    scale: 1.0,
    material: 'metal'
  })
  const [showExportModal, setShowExportModal] = useState(false)
  const [parameters, setParameters] = useState({
    height: 1.0,
    width: 1.0,
    depth: 1.0,
    roughness: 0.3,
    metalness: 0.7,
    color: '#ffaa00'
  })

  const canGenerate = user.generationsUsed < user.generationsLimit

  const handleGenerate = async () => {
    if (!canGenerate) {
      alert('Generation limit reached. Please upgrade your plan.')
      return
    }

    if (!generationConfig.prompt.trim()) {
      alert('Please enter a description for your 3D model.')
      return
    }

    setIsGenerating(true)
    useGeneration()

    // Simulate AI generation process
    setTimeout(() => {
      const newModel = {
        id: Date.now(),
        name: generationConfig.prompt.slice(0, 30) + '...',
        prompt: generationConfig.prompt,
        config: { ...generationConfig },
        parameters: { ...parameters },
        createdAt: new Date(),
        format: 'glTF'
      }
      setCurrentModel(newModel)
      setIsGenerating(false)
    }, 3000)
  }

  const handleSaveProject = () => {
    if (!currentModel) return

    const project = addProject({
      name: currentModel.prompt.slice(0, 50),
      description: `Generated with style: ${generationConfig.style}`,
    })

    addModelToProject(project.id, currentModel)
    alert('Project saved successfully!')
  }

  const handleParameterChange = (key, value) => {
    setParameters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const resetParameters = () => {
    setParameters({
      height: 1.0,
      width: 1.0,
      depth: 1.0,
      roughness: 0.3,
      metalness: 0.7,
      color: '#ffaa00'
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Model Studio</h1>
          <p className="text-text-secondary">Generate and customize your 3D models with AI</p>
        </div>
        
        {user.isLoggedIn && (
          <div className="text-right">
            <p className="text-sm text-text-secondary">Generations</p>
            <p className="text-lg font-semibold">
              {user.generationsUsed}/{user.generationsLimit}
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Generation Controls */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Generate Model</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Describe your model</label>
                <textarea
                  value={generationConfig.prompt}
                  onChange={(e) => setGenerationConfig(prev => ({ ...prev, prompt: e.target.value }))}
                  placeholder="A futuristic sports car with sleek curves and LED lights..."
                  className="input-field w-full h-24 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Style</label>
                <select
                  value={generationConfig.style}
                  onChange={(e) => setGenerationConfig(prev => ({ ...prev, style: e.target.value }))}
                  className="input-field w-full"
                >
                  <option value="modern">Modern</option>
                  <option value="futuristic">Futuristic</option>
                  <option value="vintage">Vintage</option>
                  <option value="minimal">Minimal</option>
                  <option value="organic">Organic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Complexity: {generationConfig.complexity.toFixed(1)}
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.1"
                  value={generationConfig.complexity}
                  onChange={(e) => setGenerationConfig(prev => ({ ...prev, complexity: parseFloat(e.target.value) }))}
                  className="slider"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Material</label>
                <select
                  value={generationConfig.material}
                  onChange={(e) => setGenerationConfig(prev => ({ ...prev, material: e.target.value }))}
                  className="input-field w-full"
                >
                  <option value="metal">Metal</option>
                  <option value="plastic">Plastic</option>
                  <option value="wood">Wood</option>
                  <option value="glass">Glass</option>
                  <option value="ceramic">Ceramic</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !canGenerate}
                className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-semibold transition-all ${
                  isGenerating || !canGenerate
                    ? 'bg-primary/50 cursor-not-allowed'
                    : 'btn-primary'
                }`}
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-bg"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Generate Model</span>
                  </>
                )}
              </button>

              {!canGenerate && (
                <p className="text-sm text-accent text-center">
                  Generation limit reached. 
                  <button
                    onClick={() => onNavigate('pricing')}
                    className="underline ml-1"
                  >
                    Upgrade plan
                  </button>
                </p>
              )}
            </div>
          </div>

          {/* Parametric Controls */}
          {currentModel && (
            <ParametricControls
              parameters={parameters}
              onParameterChange={handleParameterChange}
              onReset={resetParameters}
            />
          )}
        </div>

        {/* 3D Viewer */}
        <div className="lg:col-span-2">
          <div className="card h-[600px] relative">
            <div className="absolute top-4 left-4 z-10 flex space-x-2">
              {currentModel && (
                <>
                  <button
                    onClick={() => setShowExportModal(true)}
                    className="bg-surface/80 backdrop-blur-sm text-text-primary p-2 rounded-lg hover:bg-primary transition-colors"
                    title="Export Model"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleSaveProject}
                    className="bg-surface/80 backdrop-blur-sm text-text-primary p-2 rounded-lg hover:bg-primary transition-colors"
                    title="Save Project"
                  >
                    <Save className="w-5 h-5" />
                  </button>
                  <button
                    className="bg-surface/80 backdrop-blur-sm text-text-primary p-2 rounded-lg hover:bg-primary transition-colors"
                    title="Share Model"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {isGenerating ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-accent mx-auto mb-4"></div>
                  <h3 className="text-xl font-semibold mb-2">Generating Your Model</h3>
                  <p className="text-text-secondary">Our AI is crafting your 3D model...</p>
                </div>
              </div>
            ) : currentModel ? (
              <Canvas>
                <PerspectiveCamera makeDefault position={[5, 5, 5]} />
                <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
                <Environment preset="studio" />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <ModelViewer
                  parameters={parameters}
                  config={currentModel.config}
                />
              </Canvas>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Settings className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Ready to Create</h3>
                  <p className="text-text-secondary">Enter a description and generate your first 3D model</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && currentModel && (
        <ExportModal
          model={currentModel}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  )
}

export default ModelStudio