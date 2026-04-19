import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function DustParticles({ count = 200 }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Generar posiciones aleatorias para el polvo en toda la biblioteca
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40 // Ancho de la sala
      const y = Math.random() * 10        // Todo el piso hasta el techo
      const z = (Math.random() - 0.5) * 40
      const speed = 0.2 + Math.random() * 0.8
      temp.push({ x, y, z, speed, offset: Math.random() * 100 })
    }
    return temp
  }, [count])

  // Animar las partículas en cada frame
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    particles.forEach((particle, i) => {
      // Movimiento flotante sutil matemático
      const py = particle.y + Math.sin(time * particle.speed + particle.offset) * 0.5
      const px = particle.x + Math.cos(time * particle.speed * 0.5 + particle.offset) * 0.2
      dummy.position.set(px, py, particle.z)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      {/* Esferas muy pequeñas brillantes que simulan polvo iluminado */}
      <sphereGeometry args={[0.04, 8, 8]} />
      <meshStandardMaterial color="#fffbe6" emissive="#ffc266" emissiveIntensity={1} transparent opacity={0.6} />
    </instancedMesh>
  )
}
