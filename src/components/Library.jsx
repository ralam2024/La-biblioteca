import React from 'react'
import { RigidBody } from '@react-three/rapier'
import ExteriorWorld from './ExteriorWorld'

export default function Library() {
  const wallMaterial = <meshStandardMaterial color="#c05c30" roughness={0.9} /> 
  const woodMaterial = <meshStandardMaterial color="#362215" roughness={0.9} /> 
  const tableMaterial = <meshStandardMaterial color="#42291c" roughness={0.7} />
  const floorMaterial = <meshStandardMaterial color="#2d221c" roughness={0.8} />
  const roofMaterial = <meshStandardMaterial color="#0f1115" roughness={0.9} /> 

  // Generador procedural de libros (SIN FÍSICAS, PURAMENTE VISUAL)
  const renderBooks = (count) => {
    const bookColors = ["#6b2218", "#122a45", "#2b4a2b", "#8c721f", "#331608"]
    return [...Array(count)].map((_, j) => {
      const height = 0.5 + Math.sin(j * 99) * 0.15
      return (
        <mesh 
          key={j} castShadow 
          position={[j * 0.15, height/2, 0]} 
          rotation={[0, 0, Math.sin(j*32) > 0.85 ? -0.15 : 0]}
        >
          <boxGeometry args={[0.12, height, 0.35]} />
          <meshStandardMaterial color={bookColors[j % 5]} />
        </mesh>
      )
    })
  }

  return (
    <group>
      {/* 1. MUNDO EXTERIOR GENERATIVO (Ruinas, Sobrevivientes, Safe Zone) */}
      <ExteriorWorld />

      {/* 2. SUPERFICIE PLANTA BAJA Y ACCESOS FÁCILES */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow castShadow position={[0, 0.25, 0]}><boxGeometry args={[40, 0.5, 40]} />{floorMaterial}</mesh>
        {/* Escalones escalonados de Entrada L0 orgánicos - SEPARADOS físicamente */}
        <mesh receiveShadow castShadow position={[0, 0.1, 20.6]}><boxGeometry args={[10, 0.2, 1.2]} />{tableMaterial}</mesh>
        <mesh receiveShadow castShadow position={[0, 0.3, 19.8]}><boxGeometry args={[10, 0.2, 0.6]} />{tableMaterial}</mesh>
      </RigidBody>

      {/* 3. COLUMNAS Y MUROS DE CIERRE (Ajuste Vertical: Paredes de Y=0.51 a Y=19.99 para evitar solapar suelo/techo) */}
      <RigidBody type="fixed">
        {/* Muro Trasero */}
        <mesh castShadow receiveShadow position={[0, 10.25, -19.5]}><boxGeometry args={[38, 19.5, 1]} />{wallMaterial}</mesh>
        {/* Muros Laterales */}
        <mesh castShadow receiveShadow position={[-19.5, 10.25, 0]}><boxGeometry args={[1, 19.5, 40]} />{wallMaterial}</mesh>
        <mesh castShadow receiveShadow position={[19.5, 10.25, 0]}><boxGeometry args={[1, 19.5, 40]} />{wallMaterial}</mesh>
        
        {/* Muro Frontal (Entrada) - Extendido hacia el centro (x=±5) para evitar que pinturas floten */}
        <mesh castShadow receiveShadow position={[-12, 10.25, 19.5]}><boxGeometry args={[15, 19.5, 1]} />{wallMaterial}</mesh>
        <mesh castShadow receiveShadow position={[12, 10.25, 19.5]}><boxGeometry args={[15, 19.5, 1]} />{wallMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 15.25, 19.5]}><boxGeometry args={[10, 9.5, 1]} />{wallMaterial}</mesh>
      </RigidBody>

      {/* 4. TECHO ESTILO SKYLIGHT */}
      <RigidBody type="fixed">
        <mesh castShadow receiveShadow position={[-15, 20, 0]}><boxGeometry args={[10, 1, 40]} />{roofMaterial}</mesh>
        <mesh castShadow receiveShadow position={[15, 20, 0]}><boxGeometry args={[10, 1, 40]} />{roofMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 20, -15]}><boxGeometry args={[20, 1, 10]} />{roofMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 20, 15]}><boxGeometry args={[20, 1, 10]} />{roofMaterial}</mesh>
      </RigidBody>


      {/* ======================= PLANTA BAJA (L0) =========================*/}
      <RigidBody type="fixed">
        <mesh castShadow receiveShadow position={[0, 1.1, 16]}><boxGeometry args={[8, 1.2, 1.5]} />{tableMaterial}</mesh>
      </RigidBody>

      {[...Array(2)].map((_, r) => (
        [...Array(2)].map((_, c) => (
          <group key={`table-${r}-${c}`} position={[-5 + c * 10, 0, 12 + r * -5]}>
            <RigidBody type="fixed">
              <mesh castShadow receiveShadow position={[0, 1.3, 0]}><boxGeometry args={[5, 0.1, 1.5]} />{tableMaterial}</mesh>
              <mesh castShadow receiveShadow position={[-2.3, 0.65, 0.6]}><boxGeometry args={[0.15, 1.3, 0.15]} />{woodMaterial}</mesh>
              <mesh castShadow receiveShadow position={[2.3, 0.65, 0.6]}><boxGeometry args={[0.15, 1.3, 0.15]} />{woodMaterial}</mesh>
              <mesh castShadow receiveShadow position={[-2.3, 0.65, -0.6]}><boxGeometry args={[0.15, 1.3, 0.15]} />{woodMaterial}</mesh>
              <mesh castShadow receiveShadow position={[2.3, 0.65, -0.6]}><boxGeometry args={[0.15, 1.3, 0.15]} />{woodMaterial}</mesh>
            </RigidBody>
            <mesh castShadow receiveShadow position={[-1, 1.35, 0]} rotation={[0, 0.3, 0]}><boxGeometry args={[0.5, 0.1, 0.7]} /><meshStandardMaterial color="#dac3a8" /></mesh>
            <mesh castShadow position={[1.5, 1.45, -0.2]}><cylinderGeometry args={[0.06, 0.1, 0.3]} /><meshStandardMaterial color="#cca300" /></mesh>
            <mesh position={[1.5, 1.6, -0.2]}><sphereGeometry args={[0.08]} /><meshBasicMaterial color="#ffbb00" /></mesh>
          </group>
        ))
      ))}

      {[...Array(3)].map((_, i) => (
        <group key={`stack-lvl0-left-${i}`} position={[-15, 2.25, -4 - i * 5]}>
          <RigidBody type="fixed">
            <mesh castShadow receiveShadow position={[-3.9, 0, 0]}><boxGeometry args={[0.2, 3.5, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[3.9, 0, 0]}><boxGeometry args={[0.2, 3.5, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[0, -1.65, 0]}><boxGeometry args={[8, 0.1, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[0, -0.5, 0]}><boxGeometry args={[8, 0.1, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[0, 0.7, 0]}><boxGeometry args={[8, 0.1, 1.2]} />{woodMaterial}</mesh>
          </RigidBody>
          <group position={[-3, -1.6, 0.3]}>{renderBooks(18)}</group>
          <group position={[0.5, -0.45, -0.3]} rotation={[0, Math.PI, 0]}>{renderBooks(15)}</group>
          <group position={[-1.5, 0.75, 0.3]}>{renderBooks(22)}</group>
        </group>
      ))}
      {[...Array(3)].map((_, i) => (
        <group key={`stack-lvl0-right-${i}`} position={[15, 2.25, -4 - i * 5]}>
          <RigidBody type="fixed">
            <mesh castShadow receiveShadow position={[-3.9, 0, 0]}><boxGeometry args={[0.2, 3.5, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[3.9, 0, 0]}><boxGeometry args={[0.2, 3.5, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[0, -1.65, 0]}><boxGeometry args={[8, 0.1, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[0, -0.5, 0]}><boxGeometry args={[8, 0.1, 1.2]} />{woodMaterial}</mesh>
            <mesh castShadow receiveShadow position={[0, 0.7, 0]}><boxGeometry args={[8, 0.1, 1.2]} />{woodMaterial}</mesh>
          </RigidBody>
          <group position={[-2.5, -1.6, 0.3]}>{renderBooks(20)}</group>
          <group position={[0.1, -0.45, -0.3]} rotation={[0, Math.PI, 0]}>{renderBooks(18)}</group>
          <group position={[-3.5, 0.75, 0.3]}>{renderBooks(25)}</group>
        </group>
      ))}

      <RigidBody type="fixed" colliders="cuboid">
        <mesh castShadow receiveShadow position={[0, 0.75, -15]}><cylinderGeometry args={[4, 5, 0.5, 16]} /><meshStandardMaterial color="#4a423a" roughness={0.3} /></mesh>
        <mesh castShadow receiveShadow position={[-4, 2.25, -15]}><cylinderGeometry args={[0.3, 0.5, 3.5, 8]} />{wallMaterial}</mesh>
        <mesh castShadow receiveShadow position={[4, 2.25, -15]}><cylinderGeometry args={[0.3, 0.5, 3.5, 8]} />{wallMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 2.25, -18]}><cylinderGeometry args={[0.3, 0.5, 3.5, 8]} />{wallMaterial}</mesh>
      </RigidBody>


      {/* ================= STAIRS L0 A L1 =================*/}
      {/* Sube en línea geométrica hacia Muro Trasero. Cero giros locos, simplemente corre hacia el pasillo trasero */}
      <RigidBody type="fixed">
        {[...Array(20)].map((_, i) => (
          <group key={`stair1-${i}`}>
            <mesh receiveShadow castShadow position={[-8.5, 0.615 + i * 0.225, -0.25 - i * 0.5]}><boxGeometry args={[3, 0.225, 0.5]} />{tableMaterial}</mesh>
            <mesh receiveShadow castShadow position={[8.5, 0.615 + i * 0.225, -0.25 - i * 0.5]}><boxGeometry args={[3, 0.225, 0.5]} />{tableMaterial}</mesh>
          </group>
        ))}
      </RigidBody>


      {/* ======================= PLANTA 1 (L1) =====================*/}
      <RigidBody type="fixed">
        {/* Balcones Laterales Perimetrales (Ajustados a 9m x 38m para no perforar ninguna fachada) */}
        <mesh castShadow receiveShadow position={[-14.5, 4.75, 0]}><boxGeometry args={[9, 0.5, 38]} />{floorMaterial}</mesh>
        <mesh castShadow receiveShadow position={[14.5, 4.75, 0]}><boxGeometry args={[9, 0.5, 38]} />{floorMaterial}</mesh>
        {/* Balcón Trasero */}
        <mesh castShadow receiveShadow position={[0, 4.75, -14.5]}><boxGeometry args={[20, 0.5, 9]} />{floorMaterial}</mesh>
        
        {/* BARANDAS EXACTAS L1 ESTILO DOBLE SWITCHBACK (Retocadas a Z-length 29m para encapsularse en los muros sin salir hacia la calle) */}
        <mesh castShadow receiveShadow position={[-10.1, 5.25, 4.5]}><boxGeometry args={[0.2, 0.5, 29]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[10.1, 5.25, 4.5]}><boxGeometry args={[0.2, 0.5, 29]} />{woodMaterial}</mesh>

        {/* Baranda Trasera Atrio (Huecos Milimétricos. Escalera 1 entra por extremos, Escalera 2 sube por adentro) */}
        <mesh castShadow receiveShadow position={[-6.5, 5.25, -10.1]}><boxGeometry args={[1, 0.5, 0.2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 5.25, -10.1]}><boxGeometry args={[6, 0.5, 0.2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[6.5, 5.25, -10.1]}><boxGeometry args={[1, 0.5, 0.2]} />{woodMaterial}</mesh>
      </RigidBody>

      {/* Librerías L1 */}
      {[...Array(4)].map((_, i) => (
        <group key={`stack-lvl1-${i}`} position={[-18, 7.0, 16 - i * 10]}>
          <RigidBody type="fixed">
            <mesh position={[0, 0, -2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, -1.8, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, -0.4, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, 1.0, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
          </RigidBody>
          <group position={[0.75, -1.75, -2.5]} rotation={[0, -Math.PI/2, 0]}>{renderBooks(33)}</group>
          <group position={[0.75, -0.35, -2.5]} rotation={[0, -Math.PI/2, 0]}>{renderBooks(15)}</group>
          <group position={[0.75, 1.05, -2.5]} rotation={[0, -Math.PI/2, 0]}>{renderBooks(28)}</group>
        </group>
      ))}
      {[...Array(4)].map((_, i) => (
        <group key={`stack-lvl1-R-${i}`} position={[18, 7.0, 16 - i * 10]}>
          <RigidBody type="fixed">
            <mesh position={[0, 0, -2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, -1.8, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, -0.4, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, 1.0, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
          </RigidBody>
          <group position={[-0.75, -1.75, 2.5]} rotation={[0, Math.PI/2, 0]}>{renderBooks(29)}</group>
          <group position={[-0.75, -0.35, 2.5]} rotation={[0, Math.PI/2, 0]}>{renderBooks(21)}</group>
          <group position={[-0.75, 1.05, 2.5]} rotation={[0, Math.PI/2, 0]}>{renderBooks(14)}</group>
        </group>
      ))}


      {/* ================= STAIRS L1 A L2 =================*/}
      {/* Nacen desplazadas hacia adentro (X=±4.5) para no chocarse con Stair 1 (Haciendo el famoso Maniobra Switchback/Tijera) */}
      <RigidBody type="fixed">
        {[...Array(20)].map((_, i) => (
          <group key={`stair2-${i}`}>
            <mesh receiveShadow castShadow position={[-4.5, 5.125 + i * 0.25, i === 19 ? -3.1875 : -10.5 + i * 0.375]}><boxGeometry args={[3, 0.25, i === 19 ? 0.75 : 0.375]} />{tableMaterial}</mesh>
            <mesh receiveShadow castShadow position={[4.5, 5.125 + i * 0.25, i === 19 ? -3.1875 : -10.5 + i * 0.375]}><boxGeometry args={[3, 0.25, i === 19 ? 0.75 : 0.375]} />{tableMaterial}</mesh>
          </group>
        ))}
      </RigidBody>

      {/* ======================= PLANTA 2 (L2) ====================*/}
      <RigidBody type="fixed">
        <mesh castShadow receiveShadow position={[-14.5, 9.75, 0]}><boxGeometry args={[9, 0.5, 38]} />{floorMaterial}</mesh>
        <mesh castShadow receiveShadow position={[14.5, 9.75, 0]}><boxGeometry args={[9, 0.5, 38]} />{floorMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 9.75, -14.5]}><boxGeometry args={[20, 0.5, 9]} />{floorMaterial}</mesh>

        {/* PUENTE FLOTANTE CENTRAL (Estructura con Zonas Abiertas para escaleras) */}
        {/* Sección Frontal Sólida */}
        <mesh castShadow receiveShadow position={[0, 9.75, 1.0]}><boxGeometry args={[20, 0.5, 8]} />{floorMaterial}</mesh>
        {/* Pasillos Traseros (Izquierdo, Central, Derecho) Dejando 2 huecos para que emerjan las escaleras */}
        <mesh castShadow receiveShadow position={[-8.0, 9.75, -4.0]}><boxGeometry args={[4, 0.5, 2]} />{floorMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 9.75, -4.0]}><boxGeometry args={[6, 0.5, 2]} />{floorMaterial}</mesh>
        <mesh castShadow receiveShadow position={[8.0, 9.75, -4.0]}><boxGeometry args={[4, 0.5, 2]} />{floorMaterial}</mesh>

        {/* BARANDAS EXACTAS L2 */}
        {/* Laterales recortadas según las nuevas medidas del puente central (Y limitadas a Z=19.0 para no cruzar el muro exterior) */}
        <mesh castShadow receiveShadow position={[-10.1, 10.25, 12.0]}><boxGeometry args={[0.2, 0.5, 14]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[-10.1, 10.25, -7.5]}><boxGeometry args={[0.2, 0.5, 5]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[10.1, 10.25, 12.0]}><boxGeometry args={[0.2, 0.5, 14]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[10.1, 10.25, -7.5]}><boxGeometry args={[0.2, 0.5, 5]} />{woodMaterial}</mesh>

        {/* Borde Frontal Puente Z=5.1 */}
        <mesh castShadow receiveShadow position={[0, 10.25, 5.1]}><boxGeometry args={[20, 0.5, 0.2]} />{woodMaterial}</mesh>
        
        {/* Borde Trasero Puente Z=-5.1 (Protección esquivando exactamente a Stair 2 en sus X=±4.5) */}
        <mesh castShadow receiveShadow position={[-8.0, 10.25, -5.1]}><boxGeometry args={[4, 0.5, 0.2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 10.25, -5.1]}><boxGeometry args={[6, 0.5, 0.2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[8.0, 10.25, -5.1]}><boxGeometry args={[4, 0.5, 0.2]} />{woodMaterial}</mesh>
        
        {/* Muros laterales protectores de caída en la abertura interna de la escalera L2 */}
        <mesh castShadow receiveShadow position={[-6.1, 10.25, -4.0]}><boxGeometry args={[0.2, 0.5, 2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[-2.9, 10.25, -4.0]}><boxGeometry args={[0.2, 0.5, 2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[2.9, 10.25, -4.0]}><boxGeometry args={[0.2, 0.5, 2]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[6.1, 10.25, -4.0]}><boxGeometry args={[0.2, 0.5, 2]} />{woodMaterial}</mesh>
        
        {/* L2 Back Balcony Borde Cierre Total */}
        <mesh castShadow receiveShadow position={[0, 10.25, -10.1]}><boxGeometry args={[20, 0.5, 0.2]} />{woodMaterial}</mesh>
      </RigidBody>

      {/* Librerías L2 Rellenas */}
      {[...Array(4)].map((_, i) => (
        <group key={`stack-lvl2-${i}`} position={[-18, 12.0, 16 - i * 10]}>
          <RigidBody type="fixed">
            <mesh position={[0, 0, -2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, -1.8, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, -0.4, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, 1.0, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
          </RigidBody>
          <group position={[0.75, -1.75, -1.5]} rotation={[0, -Math.PI/2, 0]}>{renderBooks(20)}</group>
          <group position={[0.75, -0.35, -2.5]} rotation={[0, -Math.PI/2, 0]}>{renderBooks(30)}</group>
        </group>
      ))}
      {[...Array(4)].map((_, i) => (
        <group key={`stack-lvl2-R-${i}`} position={[18, 12.0, 16 - i * 10]}>
          <RigidBody type="fixed">
            <mesh position={[0, 0, -2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 2.9]}><boxGeometry args={[2, 4, 0.2]} />{woodMaterial}</mesh>
            <mesh position={[0, -1.8, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, -0.4, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
            <mesh position={[0, 1.0, 0]}><boxGeometry args={[2, 0.1, 6]} />{woodMaterial}</mesh>
          </RigidBody>
          <group position={[-0.75, -1.75, 2.5]} rotation={[0, Math.PI/2, 0]}>{renderBooks(32)}</group>
          <group position={[-0.75, 1.05, 2.5]} rotation={[0, Math.PI/2, 0]}>{renderBooks(11)}</group>
        </group>
      ))}

      {/* ======================= GALERÍA DE ARTE (PINTURAS) ======================= */}
      {/* Pared Trasera Gigante (L1) - Pintura Central Paisaje Apaisado */}
      <group position={[0, 7.5, -19.4]}>
        <mesh castShadow receiveShadow><boxGeometry args={[10, 3.5, 0.1]} />{woodMaterial}</mesh>
        <mesh castShadow receiveShadow position={[0, 0, 0.05]}><boxGeometry args={[9.5, 3.0, 0.05]} /><meshStandardMaterial color="#0c1821" roughness={0.9} /></mesh>
        <mesh castShadow receiveShadow position={[0, -0.5, 0.08]}><boxGeometry args={[9.5, 1.5, 0.02]} /><meshStandardMaterial color="#2d4a3e" roughness={0.8} /></mesh>
        <mesh position={[0, 0.2, 0.1]}><boxGeometry args={[4, 1.0, 0.01]} /><meshStandardMaterial color="#c99c33" roughness={0.4} /></mesh>
      </group>

      {/* Pared Trasera (L2) - Tríptico Abstracto Vertical */}
      {[-4.5, 0, 4.5].map((x, i) => (
        <group key={`triptych-${i}`} position={[x, 13.0, -19.4]}>
          <mesh castShadow receiveShadow><boxGeometry args={[3, 4.5, 0.1]} />{woodMaterial}</mesh>
          <mesh castShadow receiveShadow position={[0, 0, 0.05]}><boxGeometry args={[2.7, 4.2, 0.05]} /><meshStandardMaterial color="#1a1210" roughness={1} /></mesh>
          <mesh position={[0, i === 1 ? 0 : -0.5, 0.08]}><boxGeometry args={[1.5, 2.5, 0.02]} /><meshStandardMaterial color="#8a2721" roughness={0.5} /></mesh>
        </group>
      ))}

      {/* Pared Frontal Entrada (L0 y L1 mirando hacia el atrio) Retocadas a 18.95 para reposar 100% en el interior y no cruzar concreto */}
      {[3.0, 7.5].map((yHeight, floorIdx) => (
        <group key={`front-art-${floorIdx}`}>
          <group position={[-10, yHeight, 18.95]} rotation={[0, Math.PI, 0]}>
            <mesh castShadow receiveShadow><boxGeometry args={[4, 3, 0.1]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 0.05]}><boxGeometry args={[3.6, 2.6, 0.05]} /><meshStandardMaterial color="#293945" roughness={1} /></mesh>
            <mesh position={[0, 0, 0.08]}><sphereGeometry args={[1.0]} scale={[1, 1, 0.05]} /><meshStandardMaterial color="#e8cb90" roughness={0.3} /></mesh>
          </group>
          <group position={[10, yHeight, 18.95]} rotation={[0, Math.PI, 0]}>
            <mesh castShadow receiveShadow><boxGeometry args={[4, 3, 0.1]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 0.05]}><boxGeometry args={[3.6, 2.6, 0.05]} /><meshStandardMaterial color="#421a22" roughness={1} /></mesh>
            <mesh position={[0, 0, 0.08]}><boxGeometry args={[1.5, 1.5, 0.02]} rotation={[0, 0, Math.PI/4]} /><meshStandardMaterial color="#c0c0c0" roughness={0.3} /></mesh>
          </group>
        </group>
      ))}

      {/* Paredes Laterales Planta Baja (Retocadas a X=18.95 para no desangrar geometrías al exterior) */}
      {[6, 14].map((zPos, i) => (
        <group key={`side-art-${i}`}>
          {/* Izquierda L0 */}
          <group position={[-18.95, 2.8, zPos]} rotation={[0, Math.PI/2, 0]}>
            <mesh castShadow receiveShadow><boxGeometry args={[5, 2.5, 0.1]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 0.05]}><boxGeometry args={[4.6, 2.1, 0.05]} /><meshStandardMaterial color="#1f2c25" roughness={1} /></mesh>
            <mesh position={[0, 0, 0.08]}><boxGeometry args={[4.6, 0.1, 0.05]} /><meshStandardMaterial color="#d4af37" /></mesh>
          </group>
          {/* Derecha L0 */}
          <group position={[18.95, 2.8, zPos]} rotation={[0, -Math.PI/2, 0]}>
            <mesh castShadow receiveShadow><boxGeometry args={[5, 2.5, 0.1]} />{woodMaterial}</mesh>
            <mesh position={[0, 0, 0.05]}><boxGeometry args={[4.6, 2.1, 0.05]} /><meshStandardMaterial color="#2d221c" roughness={1} /></mesh>
            <mesh position={[0, 0, 0.08]}><boxGeometry args={[0.5, 2.1, 0.05]} /><meshStandardMaterial color="#d4af37" /></mesh>
          </group>
        </group>
      ))}

      {/* ================================================================= */}
      <hemisphereLight skyColor="#ffffff" groundColor="#16181c" intensity={1.2} />
      <directionalLight position={[0, 50, 0]} intensity={3.8} color="#fff5e6" castShadow shadow-mapSize={4096} shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} shadow-bias={-0.0001} />
      <directionalLight position={[-20, 20, -20]} intensity={1.5} color="#aaccff" />
    </group>
  )
}
