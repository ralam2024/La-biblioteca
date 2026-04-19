import React from 'react'
import { useGameStore } from '../store'
import './CameraConfigPanel.css'

export default function CameraConfigPanel() {
  const { cameraDistance, cameraHeight, cameraLookAtY, cameraMode, setCameraConfig } = useGameStore()

  const handleModeChange = (mode) => {
    if (mode === 'first') {
      // Primera persona interactiva: Ligeramente enfrente de la cabeza para no ver el interior del cráneo
      setCameraConfig({ cameraMode: 'first', cameraDistance: -0.4, cameraHeight: 1.6, cameraLookAtY: 1.6 })
    } else if (mode === 'second') {
      // Segunda Persona: Nos mira fijamente de frente como un director de cine
      setCameraConfig({ cameraMode: 'second', cameraDistance: -5, cameraHeight: 2.0, cameraLookAtY: 1.2 })
    } else {
      // Tercera persona original: Chase
      setCameraConfig({ cameraMode: 'third', cameraDistance: 8, cameraHeight: 4.5, cameraLookAtY: 1.2 })
    }
  }

  return (
    <div className="camera-config-panel">
      <h3>Director de Cámara</h3>
      
      <div className="config-group mode-selector">
        <button className={cameraMode === 'first' ? 'active' : ''} onClick={() => handleModeChange('first')}>1RA PERS.</button>
        <button className={cameraMode === 'second' ? 'active' : ''} onClick={() => handleModeChange('second')}>2DA PERS.</button>
        <button className={cameraMode === 'third' ? 'active' : ''} onClick={() => handleModeChange('third')}>3RA PERS.</button>
      </div>

      <div className="config-group">
        <label>Distancia Orbital (Z) <span>{cameraDistance.toFixed(1)}m</span></label>
        <input 
          type="range" 
          min="-15" max="15" step="0.1" 
          value={cameraDistance}
          onChange={(e) => setCameraConfig({ cameraDistance: parseFloat(e.target.value) })}
        />
      </div>

      <div className="config-group">
        <label>Altura del Drone (Y) <span>{cameraHeight.toFixed(1)}m</span></label>
        <input 
          type="range" 
          min="0" max="15" step="0.1" 
          value={cameraHeight}
          onChange={(e) => setCameraConfig({ cameraHeight: parseFloat(e.target.value) })}
        />
      </div>

      <div className="config-group">
        <label>Punto Focal Objetivo <span>{cameraLookAtY.toFixed(1)}m</span></label>
        <input 
          type="range" 
          min="-2" max="10" step="0.1" 
          value={cameraLookAtY}
          onChange={(e) => setCameraConfig({ cameraLookAtY: parseFloat(e.target.value) })}
        />
      </div>
    </div>
  )
}
