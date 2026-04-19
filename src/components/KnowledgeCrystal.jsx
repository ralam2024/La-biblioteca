import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { useGameStore } from '../store'

export default function KnowledgeCrystal({ position }) {
  const crystalRef = useRef()
  
  // Conectar estado global
  const active = useGameStore((state) => state.crystalActive)
  const openTrivia = useGameStore((state) => state.openTrivia)

  // Animación del cristal flotando y rotando
  useFrame((state) => {
    if (crystalRef.current && active) {
      crystalRef.current.rotation.y += 0.02
      crystalRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.2
    }
  })

  // Si no está activo (ya lo recogieron), no se muestra en el mundo
  if (!active) return null

  return (
    <group position={position}>
      {/* Sensor de colisión sin gravedad (cuando el personaje lo toca) */}
      <RigidBody 
        type="fixed" 
        colliders={false}
        onIntersectionEnter={(payload) => {
          // Activar el modal educativo y pausar interacciones si lo deseas
          openTrivia()
        }}
      >
        <CuboidCollider args={[1, 1, 1]} sensor />
        
        {/* El modelo Visual del Cristal Base */}
        <group ref={crystalRef}>
          <mesh castShadow>
            <octahedronGeometry args={[0.4]} />
            <meshStandardMaterial 
              color="#00ffff" /* Cian brillante / conocimiento */
              emissive="#00bfff" 
              emissiveIntensity={2} 
              transparent 
              opacity={0.8}
            />
          </mesh>
          <pointLight color="#00ffff" intensity={2} distance={5} />
        </group>

      </RigidBody>
    </group>
  )
}
