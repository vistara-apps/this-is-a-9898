import React, { useState } from 'react'
import { X, Download, Code, Share2, Copy, Check } from 'lucide-react'

const ExportModal = ({ model, onClose }) => {
  const [activeTab, setActiveTab] = useState('export')
  const [exportFormat, setExportFormat] = useState('glTF')
  const [embedCode, setEmbedCode] = useState('')
  const [copied, setCopied] = useState(false)

  const formats = [
    { id: 'glTF', name: 'glTF (.gltf)', description: 'Best for web and real-time applications' },
    { id: 'OBJ', name: 'OBJ (.obj)', description: 'Universal format, widely supported' },
    { id: 'FBX', name: 'FBX (.fbx)', description: 'Industry standard, supports animations' },
    { id: 'STL', name: 'STL (.stl)', description: 'Perfect for 3D printing' }
  ]

  const generateEmbedCode = () => {
    const embedHtml = `<iframe 
  src="https://meshcraft.ai/embed/${model.id}" 
  width="800" 
  height="600" 
  frameborder="0" 
  allowfullscreen>
</iframe>`
    setEmbedCode(embedHtml)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExport = () => {
    // Simulate file download
    const blob = new Blob(['# Exported 3D Model Data'], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${model.name}.${exportFormat.toLowerCase()}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  React.useEffect(() => {
    if (activeTab === 'embed') {
      generateEmbedCode()
    }
  }, [activeTab, model.id])

  return (
    <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-modal border border-primary">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-primary">
          <h2 className="text-xl font-semibold">Export & Share</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-bg rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-primary">
          <button
            onClick={() => setActiveTab('export')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'export'
                ? 'text-accent border-b-2 border-accent bg-bg/50'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Download className="w-4 h-4 inline mr-2" />
            Export
          </button>
          <button
            onClick={() => setActiveTab('embed')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'embed'
                ? 'text-accent border-b-2 border-accent bg-bg/50'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Code className="w-4 h-4 inline mr-2" />
            Embed
          </button>
          <button
            onClick={() => setActiveTab('share')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'share'
                ? 'text-accent border-b-2 border-accent bg-bg/50'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Share2 className="w-4 h-4 inline mr-2" />
            Share
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'export' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Choose Export Format</h3>
                <div className="space-y-3">
                  {formats.map((format) => (
                    <label
                      key={format.id}
                      className={`block p-4 rounded-lg border cursor-pointer transition-all ${
                        exportFormat === format.id
                          ? 'border-accent bg-accent/10'
                          : 'border-primary hover:border-accent/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="format"
                        value={format.id}
                        checked={exportFormat === format.id}
                        onChange={(e) => setExportFormat(e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{format.name}</p>
                          <p className="text-sm text-text-secondary">{format.description}</p>
                        </div>
                        {exportFormat === format.id && (
                          <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                            <Check className="w-3 h-3 text-bg" />
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={handleExport}
                className="btn-primary w-full py-3 flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Download {exportFormat} File</span>
              </button>
            </div>
          )}

          {activeTab === 'embed' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Embed Code</h3>
                <p className="text-text-secondary mb-4">
                  Copy this code to embed your 3D model on any website:
                </p>
                <div className="relative">
                  <pre className="bg-bg p-4 rounded-lg text-sm overflow-x-auto border border-primary">
                    <code>{embedCode}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard(embedCode)}
                    className="absolute top-2 right-2 p-2 bg-surface rounded-md hover:bg-primary transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-bg/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Preview</h4>
                <div className="aspect-video bg-bg rounded border border-primary flex items-center justify-center">
                  <p className="text-text-secondary">3D Model Viewer</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'share' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Share Your Model</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Direct Link</label>
                    <div className="flex">
                      <input
                        type="text"
                        value={`https://meshcraft.ai/model/${model.id}`}
                        readOnly
                        className="input-field flex-1 mr-2"
                      />
                      <button
                        onClick={() => copyToClipboard(`https://meshcraft.ai/model/${model.id}`)}
                        className="btn-secondary px-4"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center space-x-2 p-3 bg-[#1877F2] rounded-lg text-white hover:brightness-110 transition-all">
                      <span>Share on Facebook</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 p-3 bg-[#1DA1F2] rounded-lg text-white hover:brightness-110 transition-all">
                      <span>Share on Twitter</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ExportModal