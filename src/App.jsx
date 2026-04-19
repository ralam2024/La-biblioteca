import { Canvas } from '@react-three/fiber'
import { Sky } from '@react-three/drei'
import { Physics, RigidBody } from '@react-three/rapier'
import Library from './components/Library'
import Librarian from './components/Librarian'
import KnowledgeCrystal from './components/KnowledgeCrystal'
import DustParticles from './components/DustParticles'
import UIOverlay from './components/UIOverlay'
import CameraConfigPanel from './components/CameraConfigPanel'
import GateUI from './components/GateUI'
import { EntitiesManager } from './components/Entities'
import './UIOverlay.css'

function App() {
  return (
    <div id="game-container">
      {/* 🚀 CAPA DE DISEÑO WEB (Mecánica Educativa + Puntaje) */}
      <UIOverlay />
      <CameraConfigPanel />
      <GateUI />

      <Canvas shadows camera={{ fov: 45, position: [0, 8, 12] }}>
        <Sky sunPosition={[50, 20, 50]} turbidity={0.5} rayleigh={0.5} />
        <ambientLight intensity={1.5} color="#ffffff" />
        
        {/* ✨ PARTÍCULAS ATMOSFÉRICAS PREMIUM */}
        <DustParticles count={400} />

        <Physics gravity={[0, -9.81, 0]}>
          <Library />
          <Librarian />
          
          {/* 💎 EL PRIMER RETO (Cristal reposando en el Santuario Norte) */}
          <KnowledgeCrystal position={[0, 2.5, -15]} />

          {/* 🧟 EJÉRCITO DE MALEVO Y EL REY OSCURO */}
          <EntitiesManager />
          
          {/* 📖 LIBRO DE SECRETOS ZOMBIES (Cerca de Malevo, z=150) */}
          <RigidBody type="fixed">
             <mesh position={[0, 1, 153]}>
                <boxGeometry args={[0.8, 1, 0.2]} />
                <meshStandardMaterial color="#300" emissive="red" emissiveIntensity={0.5} />
             </mesh>
          </RigidBody>
        </Physics>
      </Canvas>
    </div>
  )
}

export default App
