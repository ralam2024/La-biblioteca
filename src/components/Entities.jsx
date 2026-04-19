import React, { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CapsuleCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { useGameStore } from '../store'

const ZombieBody = ({ color = "#4a5d4d" }) => (
  <group>
    {/* Cabeza ladeada */}
    <mesh position={[0, 1.6, 0.1]} rotation={[0.2, 0.2, 0]}>
      <boxGeometry args={[0.35, 0.35, 0.35]} />
      <meshStandardMaterial color={color} />
      {/* Ojos brillantes */}
      <mesh position={[0.1, 0.05, 0.16]}>
        <sphereGeometry args={[0.04]} />
        <meshStandardMaterial color="yellow" emissive="yellow" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.1, 0.05, 0.16]}>
        <sphereGeometry args={[0.04]} />
        <meshStandardMaterial color="yellow" emissive="yellow" emissiveIntensity={2} />
      </mesh>
    </mesh>
    {/* Torso encorvado */}
    <mesh position={[0, 1.1, 0]} rotation={[0.3, 0, 0]}>
      <boxGeometry args={[0.5, 0.7, 0.3]} />
      <meshStandardMaterial color="#2c332e" />
    </mesh>
    {/* Brazos extendidos al frente (Típico zombie) */}
    <mesh position={[0.3, 1.3, 0.4]} rotation={[-1.2, 0, 0]}>
      <boxGeometry args={[0.15, 0.6, 0.15]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh position={[-0.3, 1.3, 0.4]} rotation={[-1.1, 0, 0.2]}>
      <boxGeometry args={[0.15, 0.6, 0.15]} />
      <meshStandardMaterial color={color} />
    </mesh>
    {/* Piernas */}
    <mesh position={[0.15, 0.4, 0]}>
      <boxGeometry args={[0.18, 0.8, 0.2]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
    <mesh position={[-0.15, 0.4, 0]}>
      <boxGeometry args={[0.18, 0.8, 0.2]} />
      <meshStandardMaterial color="#1a1a1a" />
    </mesh>
  </group>
)

export const Zombie = ({ position, isMalevo = false }) => {
  const rigidBody = useRef()
  const [health, setHealth] = useState(isMalevo ? 500 : 100)
  const isDead = health <= 0
  const playerPos = useRef(new THREE.Vector3())
  const speed = isMalevo ? 4 : 2.5
  
  useFrame((state) => {
    if (isDead || !rigidBody.current) return

    // IA Básica: Seguir al jugador si está cerca
    // Obtenemos posición de la cámara como proxy del jugador
    const currentPos = rigidBody.current.translation()
    const dist = state.camera.position.distanceTo(new THREE.Vector3(currentPos.x, currentPos.y, currentPos.z))

    if (dist < 40) {
      const dir = new THREE.Vector3().subVectors(state.camera.position, new THREE.Vector3(currentPos.x, currentPos.y, currentPos.z)).normalize()
      rigidBody.current.setLinvel({ x: dir.x * speed, y: rigidBody.current.linvel().y, z: dir.z * speed }, true)
      
      // Rotar hacia el jugador
      const targetRotation = Math.atan2(dir.x, dir.z)
      rigidBody.current.setNextKinematicRotation(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, targetRotation, 0)))
    }

    // Lógica de daño (Detectar ataques del jugador - Simplificado para esta fase)
    // En una fase posterior integraremos proyectiles reales
  })

  if (isDead) return null

  return (
    <RigidBody ref={rigidBody} type="dynamic" position={position} enabledRotations={[false, false, false]} colliders={false}>
      <CapsuleCollider args={[0.6, 0.4]} position={[0, 0.9, 0]} />
      {isMalevo ? (
        <group scale={[1.5, 1.5, 1.5]}>
          <ZombieBody color="#1a0a2e" />
          {/* Corona de sombras */}
          <mesh position={[0, 1.9, 0.1]}>
             <torusGeometry args={[0.2, 0.05, 8, 24]} />
             <meshStandardMaterial color="purple" emissive="purple" emissiveIntensity={5} />
          </mesh>
        </group>
      ) : (
        <ZombieBody />
      )}
    </RigidBody>
  )
}

export const EntitiesManager = () => {
  const zombies = useMemo(() => {
    const arr = []
    for(let i=0; i<15; i++) {
      // Zombies en el yermo (lejos de la biblioteca)
      const angle = Math.random() * Math.PI * 2
      const dist = 80 + Math.random() * 50
      arr.push([Math.cos(angle)*dist, 2, Math.sin(angle)*dist])
    }
    return arr
  }, [])

  return (
    <group>
      {zombies.map((pos, i) => <Zombie key={i} position={pos} />)}
      {/* Malevo el Oscuro en su trono de ruinas (Zona Norte lejana) */}
      <Zombie position={[0, 5, 150]} isMalevo={true} />
    </group>
  )
}
