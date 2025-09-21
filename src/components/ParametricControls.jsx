import React from 'react'
import { RotateCcw } from 'lucide-react'

const ParametricControls = ({ parameters, onParameterChange, onReset }) => {
  const controls = [
    { key: 'height', label: 'Height', min: 0.1, max: 3.0, step: 0.1 },
    { key: 'width', label: 'Width', min: 0.1, max: 3.0, step: 0.1 },
    { key: 'depth', label: 'Depth', min: 0.1, max: 3.0, step: 0.1 },
    { key: 'roughness', label: 'Roughness', min: 0.0, max: 1.0, step: 0.1 },
    { key: 'metalness', label: 'Metalness', min: 0.0, max: 1.0, step: 0.1 }
  ]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Parametric Controls</h2>
        <button
          onClick={onReset}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          title="Reset Parameters"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>
      
      <div className="space-y-4">
        {controls.map((control) => (
          <div key={control.key}>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium">{control.label}</label>
              <span className="text-sm text-text-secondary">
                {parameters[control.key].toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={parameters[control.key]}
              onChange={(e) => onParameterChange(control.key, parseFloat(e.target.value))}
              className="slider"
            />
          </div>
        ))}
        
        <div>
          <label className="block text-sm font-medium mb-2">Color</label>
          <input
            type="color"
            value={parameters.color}
            onChange={(e) => onParameterChange('color', e.target.value)}
            className="w-full h-10 rounded-md border border-primary bg-bg cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}

export default ParametricControls