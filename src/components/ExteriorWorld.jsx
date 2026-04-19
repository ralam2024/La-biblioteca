import React, { useMemo, useState, useEffect, useRef } from 'react'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '../store'

const DeadTree = ({ position, rotation, scale }) => (
  <RigidBody type="fixed" colliders="cuboid">
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 2, 0]}><cylinderGeometry args={[0.3, 0.5, 4, 5]} /><meshStandardMaterial color="#2b231c" roughness={1} /></mesh>
      <mesh castShadow receiveShadow position={[0.4, 3.5, 0]} rotation={[0, 0, -0.8]}><cylinderGeometry args={[0.1, 0.2, 2, 4]} /><meshStandardMaterial color="#2b231c" roughness={1} /></mesh>
      <mesh castShadow receiveShadow position={[-0.4, 2.5, 0.3]} rotation={[0.4, 0, 0.8]}><cylinderGeometry args={[0.1, 0.25, 2.5, 4]} /><meshStandardMaterial color="#2b231c" roughness={1} /></mesh>
    </group>
  </RigidBody>
)

const LivingTree = ({ position, rotation, scale }) => (
  <RigidBody type="fixed" colliders="cuboid">
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 2, 0]}><cylinderGeometry args={[0.4, 0.6, 4, 7]} /><meshStandardMaterial color="#5e442d" roughness={0.9} /></mesh>
      <mesh castShadow receiveShadow position={[0, 4.5, 0]}><sphereGeometry args={[2.5, 12, 12]} /><meshStandardMaterial color="#4cbd40" roughness={0.8} /></mesh>
      <mesh castShadow receiveShadow position={[1.5, 3.5, 1]}><sphereGeometry args={[1.8, 10, 10]} /><meshStandardMaterial color="#3da132" roughness={0.8} /></mesh>
      <mesh castShadow receiveShadow position={[-1.5, 3.8, -1]}><sphereGeometry args={[2.0, 10, 10]} /><meshStandardMaterial color="#64d957" roughness={0.8} /></mesh>
    </group>
  </RigidBody>
)

const Refugee = ({ position, rotation }) => (
  <group position={position} rotation={rotation}>
     <mesh position={[0, 0.4, 0]}><boxGeometry args={[0.2, 0.8, 0.2]} /><meshStandardMaterial color="#222" /></mesh>
     <mesh position={[0, 1.1, 0]}><boxGeometry args={[0.5, 0.7, 0.3]} /><meshStandardMaterial color="#444" /></mesh>
     <mesh position={[0, 1.6, 0]}><sphereGeometry args={[0.25]} /><meshStandardMaterial color="#d2b48c" /></mesh>
  </group>
)

const RuinedHouse = ({ position, rotation, color, hasSurvivor }) => (
  <group position={position} rotation={rotation}>
    <RigidBody type="fixed">
        <mesh castShadow receiveShadow position={[0, 2, -3]}><boxGeometry args={[8, 4, 0.5]} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>
        <mesh castShadow receiveShadow position={[-4, 1.5, 0]}><boxGeometry args={[0.5, 3, 6]} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>
        <mesh castShadow receiveShadow position={[4, 1.0, 1]}><boxGeometry args={[0.5, 2, 3]} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>
        <mesh castShadow receiveShadow position={[2, 0.5, 3]} rotation={[0.2, 0.4, 0]}><boxGeometry args={[3, 1, 1]} /><meshStandardMaterial color={color} roughness={1} /></mesh>
        <mesh castShadow receiveShadow position={[-2, 0.8, 2.5]} rotation={[-0.1, -0.3, 0.2]}><boxGeometry args={[2, 1.5, 1.5]} /><meshStandardMaterial color={color} roughness={1} /></mesh>
    </RigidBody>
    {hasSurvivor && (
      <Refugee position={[1, 0, -1]} rotation={[0, -0.5, 0]} />
    )}
  </group>
)

const Rock = ({ position, rotation, scale, isSafeZone }) => (
  <RigidBody type="fixed">
      <mesh castShadow receiveShadow position={position} rotation={rotation} scale={scale}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={isSafeZone ? '#737871' : '#36393b'} roughness={0.9} />
      </mesh>
  </RigidBody>
)

const GateHalf = ({ isLeft, isOpen }) => {
  const ref = useRef()
  const targetX = isLeft ? (isOpen ? -37.5 : -12.5) : (isOpen ? 37.5 : 12.5)
  
  useFrame(() => {
    if (!ref.current) return
    const curPos = ref.current.translation()
    ref.current.setNextKinematicTranslation({
      x: THREE.MathUtils.lerp(curPos.x, targetX, 0.05),
      y: 4,
      z: 65
    })
  })

  return (
    <RigidBody ref={ref} type="kinematicPosition" colliders={false}>
      <CuboidCollider args={[12.5, 4, 0.2]} />
      <group>
        <mesh castShadow position={[0, 3.8, 0]}><boxGeometry args={[25, 0.4, 0.4]} /><meshStandardMaterial color="#222" metalness={0.8} /></mesh>
        <mesh castShadow position={[0, -3.8, 0]}><boxGeometry args={[25, 0.4, 0.4]} /><meshStandardMaterial color="#222" metalness={0.8} /></mesh>
        <mesh castShadow position={[isLeft ? 12.3 : -12.3, 0, 0]}><boxGeometry args={[0.4, 8, 0.4]} /><meshStandardMaterial color="#222" metalness={0.8} /></mesh>
        {[...Array(12)].map((_, i) => (
          <mesh key={i} castShadow position={[-11 + i * 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 7.6, 8]} />
            <meshStandardMaterial color="#333" metalness={1} />
          </mesh>
        ))}
        <mesh position={[isLeft ? 12.5 : -12.5, 0, 0]}>
          <boxGeometry args={[0.2, 8, 0.6]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      </group>
    </RigidBody>
  )
}

const KeypadDevice = ({ position }) => {
  const isGateOpen = useGameStore(s => s.isGateOpen)
  const isGatePanelActive = useGameStore(s => s.isGatePanelActive)
  const setGatePanel = useGameStore(s => s.setGatePanel)
  const generateGateQuestion = useGameStore(s => s.generateGateQuestion)
  const gateQuestion = useGameStore(s => s.gateQuestion)

  useFrame((state) => {
    // Proximity logic using camera as proxy for player
    const dist = state.camera.position.distanceTo(new THREE.Vector3(...position))
    if (dist < 8 && !isGateOpen && !isGatePanelActive) {
      setGatePanel(true)
    }
  })

  return (
    <group position={position}>
      {/* Cuerpo del dispositivo */}
      <mesh castShadow><boxGeometry args={[0.8, 1.4, 0.4]} /><meshStandardMaterial color="#1a1a1a" /></mesh>
      {/* Pantalla digital */}
      <mesh position={[0, 0.4, 0.21]}><boxGeometry args={[0.6, 0.4, 0.05]} /><meshStandardMaterial color="#000" emissive="#00ccff" emissiveIntensity={0.5} /></mesh>
      {/* Mini-Teclado (Puntitos decorativos) */}
      {[...Array(9)].map((_, i) => (
        <mesh key={i} position={[-0.2 + (i % 3) * 0.2, -0.1 - Math.floor(i / 3) * 0.2, 0.21]}>
          <boxGeometry args={[0.1, 0.1, 0.05]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      ))}
      {/* Luz de estado */}
      <mesh position={[0, -0.5, 0.21]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial 
          color={isGateOpen ? "#4cbd40" : "#ff4444"} 
          emissive={isGateOpen ? "#4cbd40" : "#ff4444"} 
          emissiveIntensity={2} 
        />
      </mesh>
    </group>
  )
}

const MathGate = () => {
  const isGateOpen = useGameStore(s => s.isGateOpen)
  const setGateOpen = useGameStore(s => s.setGateOpen)

  useFrame((state) => {
    // Si la reja está abierta, vigilar que el jugador siga cerca.
    // Usamos un radio generoso de 40 metros para evitar cierres accidentales mientras operamos el teclado.
    if (isGateOpen) {
      const dist = state.camera.position.distanceTo(new THREE.Vector3(0, 4, 65))
      if (dist > 40) {
        setGateOpen(false)
      }
    }
  })

  return (
    <group>
      <GateHalf isLeft={true} isOpen={isGateOpen} />
      <GateHalf isLeft={false} isOpen={isGateOpen} />
      {/* Dispositivo táctil inteligente (Disparo por proximidad) */}
      <KeypadDevice position={[26, 3, 64]} />
    </group>
  )
}

export default function ExteriorWorld() {
  const elements = useMemo(() => {
    const arr = []
    let seed = 4242
    const random = () => {
      let x = Math.sin(seed++) * 10000
      return x - Math.floor(x)
    }

    for(let i=0; i<45; i++) {
        const angle = random() * Math.PI * 2
        const dist = 25 + random() * 35 
        if (Math.sin(angle)*dist > 20 && Math.abs(Math.cos(angle)*dist) < 15) continue
        if (random() > 0.6) {
            arr.push({ id: `sz-${i}`, type: 'livingTree', pos: [Math.cos(angle)*dist, -0.1, Math.sin(angle)*dist], rot: [0, random()*Math.PI, 0], scale: 0.7 + random()*0.6 })
        } else {
            arr.push({ id: `sz-${i}`, type: 'rock', isSafeZone: true, pos: [Math.cos(angle)*dist, 0.1, Math.sin(angle)*dist], rot: [random(), random(), random()], scale: 0.5 + random()*1.2 })
        }
    }

    const ruinColors = ['#4f3e35', '#33383a', '#4a3b37', '#252627']
    for(let i=150; i<250; i++) {
        const angle = random() * Math.PI * 2
        const dist = 75 + random() * 110 
        const x = Math.cos(angle)*dist
        const z = Math.sin(angle)*dist
        const chance = random()
        if (chance < 0.25) { 
            arr.push({ id: `wl-${i}`, type: 'ruin', pos: [x, -0.15, z], rot: [0, random()*Math.PI*2, 0], color: ruinColors[Math.floor(random()*ruinColors.length)], hasSurvivor: random() > 0.75 })
        } else if (chance < 0.55) { 
            arr.push({ id: `wl-${i}`, type: 'deadTree', pos: [x, -0.15, z], rot: [0, random()*Math.PI, 0], scale: 1.0 + random()*2.0 })
        } else { 
            arr.push({ id: `wl-${i}`, type: 'rock', isSafeZone: false, pos: [x, 0.5, z], rot: [random(), random(), random()], scale: 1.5 + random()*3.5 })
        }
    }
    return arr
  }, [])

  return (
    <group>
      <RigidBody type="fixed" friction={1.5}>
        <mesh receiveShadow position={[0, -0.05, 0]}><boxGeometry args={[130, 0.1, 130]} /><meshStandardMaterial color="#40aa3e" roughness={0.8} /></mesh>
        <mesh receiveShadow position={[0, -0.1, 0]}><boxGeometry args={[1000, 0.1, 1000]} /><meshStandardMaterial color="#1a1816" roughness={1} /></mesh>
      </RigidBody>

      <MathGate />

      <RigidBody type="fixed">
        {/* Muro Trasero (Reducido a 128 para encajar entre laterales de 2m) */}
        <mesh castShadow receiveShadow position={[0, 4, -65]}><boxGeometry args={[128, 8, 2]} /><meshStandardMaterial color="#e3dbd1" roughness={0.7} /></mesh>
        
        {/* Muros Frontales (Separado para el hueco de 50m) */}
        <mesh castShadow receiveShadow position={[-45.5, 4, 65]}><boxGeometry args={[39, 8, 2]} /><meshStandardMaterial color="#e3dbd1" roughness={0.7} /></mesh>
        <mesh castShadow receiveShadow position={[45.5, 4, 65]}><boxGeometry args={[39, 8, 2]} /><meshStandardMaterial color="#e3dbd1" roughness={0.7} /></mesh>
        
        {/* Muros Laterales (Largo total 132 para tapar esquinas) */}
        <mesh castShadow receiveShadow position={[-65, 4, 0]}><boxGeometry args={[2, 8, 132]} /><meshStandardMaterial color="#e3dbd1" roughness={0.7} /></mesh>
        <mesh castShadow receiveShadow position={[65, 4, 0]}><boxGeometry args={[2, 8, 132]} /><meshStandardMaterial color="#e3dbd1" roughness={0.7} /></mesh>
        
        {/* Pilares protectores (Ajustados para no solapar los muros frontales) */}
        <mesh castShadow receiveShadow position={[-25.5, 4, 65]}><boxGeometry args={[1, 8, 2.2]} /><meshStandardMaterial color="#b3aba0" /></mesh>
        <mesh castShadow receiveShadow position={[25.5, 4, 65]}><boxGeometry args={[1, 8, 2.2]} /><meshStandardMaterial color="#b3aba0" /></mesh>
      </RigidBody>

      {elements.map(el => {
        if (el.type === 'livingTree') return <LivingTree key={el.id} position={el.pos} rotation={el.rot} scale={el.scale} />
        if (el.type === 'deadTree') return <DeadTree key={el.id} position={el.pos} rotation={el.rot} scale={el.scale} />
        if (el.type === 'rock') return <Rock key={el.id} position={el.pos} rotation={el.rot} scale={el.scale} isSafeZone={el.isSafeZone} />
        if (el.type === 'ruin') return <RuinedHouse key={el.id} position={el.pos} rotation={el.rot} color={el.color} hasSurvivor={el.hasSurvivor} />
        return null
      })}
    </group>
  )
}
