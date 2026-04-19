import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RigidBody, CapsuleCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { useGameStore } from '../store'

export default function Librarian() {
  const { cameraDistance, cameraHeight, cameraLookAtY, cameraMode } = useGameStore()
  const rigidBody = useRef()
  const characterMesh = useRef()
  
  const torsoRef = useRef()
  const headRef = useRef()
  const leftArmRef = useRef()
  const rightArmRef = useRef()
  const leftLegRef = useRef()
  const rightLegRef = useRef()
  const mouthRef = useRef()

  const { camera } = useThree()
  
  const keys = useRef({ 
    w: false, a: false, s: false, d: false, 
    jump: false, shift: false, 
    e1: false, e2: false, e3: false 
  })
  
  const jumpCooldown = useRef(0)
  const emote = useRef({ type: 'none', timer: 0 })
  const currentCameraOffset = useRef(new THREE.Vector3(0, 4.5, 8))
  const smoothedCameraTarget = useRef(new THREE.Vector3(0, 0, 0))
  const smoothedCameraPos = useRef(new THREE.Vector3(0, 0, 0))

  useEffect(() => {
    const handleKeyDown = (e) => {
      let key = e.key.toLowerCase()
      if (key === 'arrowup') key = 'w'
      if (key === 'arrowdown') key = 's'
      if (key === 'arrowleft') key = 'a'
      if (key === 'arrowright') key = 'd'
      if (key === ' ') key = 'jump'
      if (key === '1') key = 'e1'
      if (key === '2') key = 'e2'
      if (key === '3') key = 'e3'
      if (keys.current.hasOwnProperty(key)) keys.current[key] = true
    }
    const handleKeyUp = (e) => {
      let key = e.key.toLowerCase()
      if (key === 'arrowup') key = 'w'
      if (key === 'arrowdown') key = 's'
      if (key === 'arrowleft') key = 'a'
      if (key === 'arrowright') key = 'd'
      if (key === ' ') key = 'jump'
      if (keys.current.hasOwnProperty(key)) keys.current[key] = false
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  useFrame((state) => {
    if (!rigidBody.current || !characterMesh.current) return
    const time = state.clock.getElapsedTime()

    if (keys.current.jump && time > jumpCooldown.current) {
      rigidBody.current.applyImpulse({ x: 0, y: 7, z: 0 }, true)
      jumpCooldown.current = time + 1.25
    }

    const currentSpeed = keys.current.shift ? 28 : 18
    const { w, a, s, d } = keys.current
    const forward = new THREE.Vector3()
    camera.getWorldDirection(forward)
    forward.y = 0
    forward.normalize()
    const right = new THREE.Vector3()
    right.crossVectors(forward, camera.up).normalize()

    const direction = new THREE.Vector3()
    if (w) direction.add(forward)
    if (s) direction.sub(forward)
    if (a) direction.sub(right)
    if (d) direction.add(right)
    direction.normalize().multiplyScalar(currentSpeed)

    const linvel = rigidBody.current.linvel()
    const currentVelocity = new THREE.Vector3(linvel.x, 0, linvel.z)
    currentVelocity.lerp(direction, 0.15)
    rigidBody.current.setLinvel({ x: currentVelocity.x, y: linvel.y, z: currentVelocity.z }, true)

    const isMoving = direction.lengthSq() > 0.1

    if (isMoving) {
      const targetAngle = Math.atan2(direction.x, direction.z)
      const currentAngle = characterMesh.current.rotation.y
      const diff = targetAngle - currentAngle
      const smoothTurn = Math.atan2(Math.sin(diff), Math.cos(diff)) * 0.15
      characterMesh.current.rotation.y += smoothTurn
    }

    if (keys.current.e1) emote.current = { type: 'wave', timer: time + 3 }
    if (keys.current.e2) emote.current = { type: 'celebrate', timer: time + 3 }
    if (keys.current.e3) emote.current = { type: 'alarm', timer: time + 3 }
    const isEmoting = time < emote.current.timer

    if (leftArmRef.current && rightArmRef.current && leftLegRef.current && rightLegRef.current && torsoRef.current && headRef.current && mouthRef.current) {
      const isAirborne = Math.abs(linvel.y) > 4.0

      if (isAirborne) {
        emote.current.timer = 0
        if (linvel.y > 0) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 2.8, 0.2)
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 2.8, 0.2)
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.4, 0.2)
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.4, 0.2)
          leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0.8, 0.2)
          rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -0.1, 0.2)
        } else {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.2, 0.2)
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.2, 0.2)
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.9, 0.2)
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.9, 0.2)
          leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, -0.2, 0.2)
          rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, -0.2, 0.2)
        }
        torsoRef.current.position.y = THREE.MathUtils.lerp(torsoRef.current.position.y, 0.8, 0.2)
        mouthRef.current.scale.set(0.8, 2.5, 1)

      } else if (isMoving) {
        emote.current.timer = 0
        const walkCycleSpeed = keys.current.shift ? 35 : 25
        const swing = Math.sin(time * walkCycleSpeed) * (keys.current.shift ? 1 : 0.6)
        const bounce = Math.abs(Math.sin(time * walkCycleSpeed)) * (keys.current.shift ? 0.08 : 0.04)
        leftArmRef.current.rotation.x = swing
        rightArmRef.current.rotation.x = -swing
        leftArmRef.current.rotation.z = 0
        rightArmRef.current.rotation.z = 0
        leftLegRef.current.rotation.x = -swing
        rightLegRef.current.rotation.x = swing
        torsoRef.current.position.y = 0.8 + bounce
        headRef.current.rotation.y = 0
        mouthRef.current.scale.set(1, 1, 1)

      } else if (isEmoting) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.1)
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.1)
        if (emote.current.type === 'wave') {
          rightArmRef.current.rotation.x = Math.PI - 0.5
          rightArmRef.current.rotation.z = Math.sin(time * 15) * 0.4 - 0.2
          leftArmRef.current.rotation.x = 0
          leftArmRef.current.rotation.z = 0
          mouthRef.current.scale.set(1.5, 2.5, 1)
          headRef.current.rotation.y = Math.sin(time) * 0.2
        } else if (emote.current.type === 'celebrate') {
          rightArmRef.current.rotation.x = Math.PI - 0.2
          leftArmRef.current.rotation.x = Math.PI - 0.2
          rightArmRef.current.rotation.z = 0.5
          leftArmRef.current.rotation.z = -0.5
          torsoRef.current.position.y = 0.8 + Math.abs(Math.sin(time * 20)) * 0.15
          mouthRef.current.scale.set(2, 3, 1)
        } else if (emote.current.type === 'alarm') {
          rightArmRef.current.rotation.x = 0.5
          leftArmRef.current.rotation.x = 0.5
          rightArmRef.current.rotation.z = -0.3
          leftArmRef.current.rotation.z = 0.3
          headRef.current.rotation.y = Math.sin(time * 25) * 0.6
          mouthRef.current.scale.set(0.5, 3.5, 1)
          torsoRef.current.position.y = 0.75
        }

      } else {
        // REPOSO
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.1)
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.1)
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.25, 0.1)
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.25, 0.1)
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.1)
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.1)
        torsoRef.current.position.y = 0.8 + Math.sin(time * 2.5) * 0.015

        const idleCycle = Math.sin(time * 0.3)
        if (idleCycle > 0.985) {
          mouthRef.current.scale.set(1.5, 1.5, 1)
          headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, Math.sin(time * 1.5) * 0.4, 0.05)
        } else {
          mouthRef.current.scale.set(1, 1, 1)
          headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, 0.05)
        }
      }
    }

    // CÁMARA ORBITAL ORIGINAL
    if (isMoving) {
      const normDir = direction.clone().normalize()
      const targetCamAngle = Math.atan2(-normDir.x, -normDir.z)
      const currentCamAngle = Math.atan2(currentCameraOffset.current.x, currentCameraOffset.current.z)
      const diffCam = targetCamAngle - currentCamAngle
      const smoothCamTurn = Math.atan2(Math.sin(diffCam), Math.cos(diffCam)) * (cameraMode === 'first' ? 0.4 : 0.1)
      const newAngle = currentCamAngle + smoothCamTurn
      currentCameraOffset.current.set(
        Math.sin(newAngle) * cameraDistance,
        cameraHeight,
        Math.cos(newAngle) * cameraDistance
      )
    }

    const currentPos = rigidBody.current.translation()
    const targetFollow = new THREE.Vector3(currentPos.x, currentPos.y + cameraLookAtY, currentPos.z)
    smoothedCameraTarget.current.lerp(targetFollow, 0.1)
    const finalCamPos = targetFollow.clone().add(currentCameraOffset.current)
    smoothedCameraPos.current.lerp(finalCamPos, 0.1)
    state.camera.position.copy(smoothedCameraPos.current)
    state.camera.lookAt(smoothedCameraTarget.current)
  })

  return (
    <RigidBody ref={rigidBody} colliders={false} mass={1} type="dynamic" position={[0, 5, 5]} enabledRotations={[false, false, false]}>
      <CapsuleCollider args={[0.7, 0.3]} position={[0, 1.2, 0]} />
      <group ref={characterMesh}>

        <group ref={torsoRef} position={[0, 0.8, 0]}>

          {/* ── PIERNAS primero para anclar la base ── */}
          {/* Se declaran aquí para que el ref funcione, pero se renderizan a Y bajo */}

          {/* ── CUELLO ── */}
          <mesh castShadow position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.18, 12]} />
            <meshStandardMaterial color="#d2b48c" />
          </mesh>

          {/* ── CABEZA ── */}
          <group ref={headRef} position={[0, 0.96, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.26, 32, 32]} />
              <meshStandardMaterial color="#d2b48c" />
            </mesh>
            {/* Boca */}
            <mesh ref={mouthRef} position={[0, -0.09, 0.24]}>
              <boxGeometry args={[0.09, 0.025, 0.02]} />
              <meshStandardMaterial color="#4a1010" />
            </mesh>
            {/* ── SOMBRERO (ala muy ancha, copa media) ── */}
            <group position={[0, 0.23, 0]}>
              {/* Ala */}
              <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.46, 0.46, 0.045, 36]} />
                <meshStandardMaterial color="#5d3a1a" />
              </mesh>
              {/* Copa */}
              <mesh position={[0, 0.19, 0]}>
                <cylinderGeometry args={[0.23, 0.27, 0.38, 32]} />
                <meshStandardMaterial color="#5d3a1a" />
              </mesh>
              {/* Cinta decorativa */}
              <mesh position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.272, 0.272, 0.06, 32]} />
                <meshStandardMaterial color="#2c1a0a" />
              </mesh>
            </group>
          </group>

          {/* ── TORSO (camisa blanca, delgado) ── */}
          <mesh castShadow position={[0, 0.32, 0]}>
            <boxGeometry args={[0.52, 0.68, 0.25]} />
            <meshStandardMaterial color="#f5f5f5" />
          </mesh>

          {/* ── LIBRO sostenido al pecho ── */}
          <mesh castShadow position={[0.04, 0.37, 0.19]}>
            <boxGeometry args={[0.34, 0.44, 0.065]} />
            <meshStandardMaterial color="#6d4c2a" roughness={0.85} />
          </mesh>
          {/* Páginas del libro */}
          <mesh position={[0.04, 0.37, 0.225]}>
            <boxGeometry args={[0.28, 0.38, 0.01]} />
            <meshStandardMaterial color="#f8f5e8" />
          </mesh>

          {/* ── BRAZO IZQUIERDO ── */}
          <group ref={leftArmRef} position={[-0.31, 0.52, 0]}>
            <mesh castShadow position={[0, -0.22, 0]}>
              <boxGeometry args={[0.16, 0.44, 0.16]} />
              <meshStandardMaterial color="#f5f5f5" />
            </mesh>
            {/* Mano izquierda */}
            <mesh castShadow position={[0, -0.48, 0]}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial color="#d2b48c" />
            </mesh>
          </group>

          {/* ── BRAZO DERECHO ── */}
          <group ref={rightArmRef} position={[0.31, 0.52, 0]}>
            <mesh castShadow position={[0, -0.22, 0]}>
              <boxGeometry args={[0.16, 0.44, 0.16]} />
              <meshStandardMaterial color="#f5f5f5" />
            </mesh>
            {/* Mano derecha */}
            <mesh castShadow position={[0, -0.48, 0]}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial color="#d2b48c" />
            </mesh>
          </group>

        </group>

        {/* ── PANTALONES (azul marino, largos) ── */}
        <mesh ref={leftLegRef} castShadow position={[-0.13, 0.38, 0]}>
          <boxGeometry args={[0.2, 0.82, 0.2]} />
          <meshStandardMaterial color="#1a237e" />
        </mesh>
        <mesh ref={rightLegRef} castShadow position={[0.13, 0.38, 0]}>
          <boxGeometry args={[0.2, 0.82, 0.2]} />
          <meshStandardMaterial color="#1a237e" />
        </mesh>

      </group>
    </RigidBody>
  )
}
