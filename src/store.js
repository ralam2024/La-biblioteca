import { create } from 'zustand'

export const useGameStore = create((set) => ({
  isTriviaActive: false,
  score: 0,
  crystalActive: true,

  // Configuración dinámica de cámara
  cameraDistance: 8,
  cameraHeight: 4.5,
  cameraLookAtY: 1.2,
  cameraMode: 'third',
  setCameraConfig: (config) => set((state) => ({ ...state, ...config })),

  // Estado del Portal Matemático
  isGatePanelActive: false,
  gateQuestion: '',
  gateCorrectAnswer: null,
  isGateOpen: false,

  setGatePanel: (active) => set((state) => {
    // Solo generamos una nueva pregunta si pasamos de CERRADO a ABIERTO
    if (active && !state.isGatePanelActive && !state.isGateOpen) {
      const a = Math.floor(Math.random() * 50) + 10;
      const b = Math.floor(Math.random() * 50) + 10;
      return { 
        isGatePanelActive: true, 
        gateQuestion: `${a} + ${b} = ?`, 
        gateCorrectAnswer: a + b 
      };
    }
    return { isGatePanelActive: active };
  }),
  submitGateAnswer: (answer) => set((state) => {
    const userAnswer = Number(answer);
    if (!isNaN(userAnswer) && userAnswer === state.gateCorrectAnswer) {
      return { 
        isGateOpen: true, 
        isGatePanelActive: false, 
        gateQuestion: '', 
        gateCorrectAnswer: null 
      };
    }
    return {}; 
  }),
  setGateOpen: (open) => set({ isGateOpen: open }),

  answerQuestion: (isCorrect) => set((state) => {
    if (isCorrect) {
      return { 
        score: state.score + 10, 
        isTriviaActive: false, 
        crystalActive: false 
      }
    }
    return { isTriviaActive: false }
  }),

  // --- SISTEMA DE COMBATE Y MISIONES ---
  playerHealth: 100,
  currentWeapon: 'none',
  missionStatus: 'find_book_clue', 
  zombiesDefeated: 0,

  damagePlayer: (amount) => set((state) => ({ playerHealth: Math.max(0, state.playerHealth - amount) })),
  healPlayer: (amount) => set((state) => ({ playerHealth: Math.min(100, state.playerHealth + amount) })),
  setMission: (status) => set({ missionStatus: status }),
  setWeapon: (weapon) => set({ currentWeapon: weapon }),
  incrementZombiesDefeated: () => set((state) => ({ zombiesDefeated: state.zombiesDefeated + 1 }))
}))
