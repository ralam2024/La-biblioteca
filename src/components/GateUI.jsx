import React, { useState } from 'react'
import { useGameStore } from '../store'
import './GateUI.css'

export default function GateUI() {
  const isGatePanelActive = useGameStore(s => s.isGatePanelActive)
  const setGatePanel = useGameStore(s => s.setGatePanel)
  const gateQuestion = useGameStore(s => s.gateQuestion)
  const submitGateAnswer = useGameStore(s => s.submitGateAnswer)
  
  const [inputValue, setInputValue] = useState('')
  const [status, setStatus] = useState('idle') // idle, wrong

  if (!isGatePanelActive) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    // Pequeño truco: si la respuesta es correcta el componente se desmonta solo.
    // Si no, activamos el estado 'wrong'.
    submitGateAnswer(inputValue)
    setStatus('wrong')
    setTimeout(() => setStatus('idle'), 2000)
    setInputValue('')
  }

  return (
    <div className="gate-ui-overlay">
      <div className={`gate-card ${status}`}>
        <h3>PROTOCOLO DE ACCESO</h3>
        <p>Introduce la secuencia de verificación:</p>
        <div className="gate-math-box">
          {gateQuestion}
        </div>
        <form onSubmit={handleSubmit}>
          <input 
            type="number" 
            autoFocus
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Esperando respuesta..."
          />
          <div className="gate-actions">
            <button type="button" className="cancel" onClick={() => setGatePanel(false)}>Cerrar</button>
            <button type="submit" className="confirm">VERIFICAR</button>
          </div>
        </form>
        {status === 'wrong' && <div className="gate-error">RESPUESTA INCORRECTA - REINTENTE</div>}
        <div className="gate-warning">
          * Advertencia: Lógica de alto nivel requerida. Los no-muertos no pueden pasar.
        </div>
      </div>
    </div>
  )
}
