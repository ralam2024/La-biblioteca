import React from 'react'
import { useGameStore } from '../store'

export default function UIOverlay() {
  const isTriviaActive = useGameStore((state) => state.isTriviaActive)
  const score = useGameStore((state) => state.score)
  const answerQuestion = useGameStore((state) => state.answerQuestion)

  return (
    <div className="ui-layer">
      {/* HUD PERMANENTE SUPERIOR */}
      <div className="hud">
        <div className="score-board">
          <h2>Conocimiento Recuperado: {score} CP</h2>
        </div>
        <div className="objective">
          <p>Objetivo: Encuentra la reliquia azul de luz.</p>
        </div>
      </div>

      {/* MODAL DE TRIVIA (SOLO APARECE AL TOCAR EL CRISTAL) */}
      {isTriviaActive && (
        <div className="trivia-modal-overlay">
          <div className="trivia-card glass-panel">
            <h1 className="trivia-title">Compendio Antiguo</h1>
            <p className="trivia-lore">Para asimilar este cristal de conocimiento en la biblioteca y repeler la oscuridad, deberás probar tu intelecto:</p>
            
            <div className="question-box">
              <h3>¿Cuál es el valor resultante de la ecuación: 8 x 7?</h3>
            </div>
            
            <div className="answers-grid">
              <button className="btn-answer" onClick={() => answerQuestion(false)}>42</button>
              <button className="btn-answer" onClick={() => answerQuestion(false)}>54</button>
              <button className="btn-answer correct" onClick={() => answerQuestion(true)}>56</button>
              <button className="btn-answer" onClick={() => answerQuestion(false)}>64</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
