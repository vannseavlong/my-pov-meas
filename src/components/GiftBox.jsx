import React, { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Box, Sphere, RoundedBox, Torus } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

function GiftBox({ onOpen, opened }) {
  const giftRef = useRef()
  const lidRef = useRef()
  const heartsGroupRef = useRef()
  const { camera } = useThree()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Animation springs
  const baseSpring = useSpring({
    scale: clicked ? 1.2 : 1,
    posY: clicked ? -0.5 : 0,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  const lidSpring = useSpring({
    posY: opened ? 3 : 1,
    rotX: opened ? Math.PI * 0.3 : 0,
    rotZ: opened ? Math.PI * 0.1 : 0,
    config: { mass: 1, tension: 200, friction: 40 }
  })

  // Disappear animation to hide box after opening
  const { groupScale } = useSpring({
    groupScale: opened ? 0 : 1,
    delay: opened ? 1500 : 0,
    config: { duration: 1000 }
  })

  // Floating animation
  useFrame((state) => {
    if (giftRef.current && !clicked) {
      giftRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1
      giftRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    console.log('Gift box clicked!')
    if (!clicked) {
      setClicked(true)
      onOpen()
    }
  }

  // Sparkles around the gift
  const Sparkles = () => {
    const sparkles = []
    for (let i = 0; i < 20; i++) {
      const position = [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      ]
      sparkles.push(
        <Sphere
          key={i}
          position={position}
          args={[0.02, 8, 8]}
        >
          <meshBasicMaterial color="#ffeb3b" opacity={Math.random()} transparent />
        </Sphere>
      )
    }
    return sparkles
  }

  return (
    <animated.group ref={giftRef} position={[0, 0, 0]} scale={groupScale}>
      {/* Invisible larger clickable area */}
      <mesh
        onClick={handleClick}
        onPointerEnter={(e) => {
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerLeave={(e) => {
          setHovered(false)
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={[3, 4, 3]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Sparkles effect */}
      {!opened && <Sparkles />}
      
      {/* Gift Box Base */}
      <animated.group
        scale={baseSpring.scale}
        position-y={baseSpring.posY}
        onClick={handleClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <RoundedBox
          args={[2, 2, 2]}
          radius={0.05}
          smoothness={4}
          position={[0, 0, 0]}
        >
          <meshStandardMaterial 
            color="#e53935" 
            roughness={0.4}
            metalness={0.1}
          />
        </RoundedBox>

        {/* Ribbon - Vertical Band (Z-axis wrap) */}
        <Box args={[2.02, 2.02, 0.4]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.4} />
        </Box>
        
        {/* Ribbon - Vertical Band (X-axis wrap) */}
         <Box args={[0.4, 2.02, 2.02]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.4} />
        </Box>
      </animated.group>

      {/* Gift Box Lid */}
      <animated.group
        ref={lidRef}
        position-y={lidSpring.posY}
        rotation-x={lidSpring.rotX}
        rotation-z={lidSpring.rotZ}
        onClick={handleClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <RoundedBox
          args={[2.2, 0.4, 2.2]}
          radius={0.05}
          smoothness={4}
          position={[0, 0, 0]}
        >
           <meshStandardMaterial color="#ef5350" roughness={0.4} metalness={0.1} />
        </RoundedBox>

        {/* Ribbon on Lid - Cross */}
        <Box args={[2.22, 0.42, 0.4]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.4} />
        </Box>
        <Box args={[0.4, 0.42, 2.22]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.4} />
        </Box>

        {/* Bow on top */}
        <group position={[0, 0.2, 0]}>
         {/* Left Loop */}
          <group position={[-0.3, 0.3, 0]} rotation={[0, 0, Math.PI / 4]}>
            <Torus args={[0.25, 0.08, 16, 32]} rotation={[Math.PI / 2, 0, 0]}>
               <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.4} />
            </Torus>
          </group>
          {/* Right Loop */}
          <group position={[0.3, 0.3, 0]} rotation={[0, 0, -Math.PI / 4]}>
             <Torus args={[0.25, 0.08, 16, 32]} rotation={[Math.PI / 2, 0, 0]}>
               <meshStandardMaterial color="#ffd700" roughness={0.3} metalness={0.4} />
            </Torus>
          </group>
          {/* Center Knot */}
          <Box args={[0.2, 0.2, 0.2]} position={[0, 0.1, 0]}>
            <meshStandardMaterial color="#ffb000" roughness={0.3} />
          </Box>
        </group>
      </animated.group>

      {/* Hearts floating out when opened */}
      {opened && (
        <group ref={heartsGroupRef}>
          {[...Array(10)].map((_, i) => (
            <FloatingHeart key={i} index={i} />
          ))}
        </group>
      )}

      {/* Light beam effect when opened */}
      {opened && (
        <pointLight
          position={[0, 2, 0]}
          intensity={2}
          color="#ffeb3b"
          distance={10}
          decay={2}
        />
      )}
    </animated.group>
  )
}

// Floating heart component for when gift opens
function FloatingHeart({ index }) {
  const ref = useRef()
  const offsetX = (Math.random() - 0.5) * 6
  const offsetZ = (Math.random() - 0.5) * 6
  const maxY = 5 + Math.random() * 3
  const speed = 3 + Math.random() * 2

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime
      const progress = (time * 0.3) % 1
      ref.current.position.y = 1 + progress * maxY
      ref.current.position.x = Math.sin(progress * Math.PI) * offsetX
      ref.current.position.z = Math.cos(progress * Math.PI) * offsetZ
      ref.current.rotation.y = time + index
      ref.current.scale.setScalar(1 - progress * 0.5)
      ref.current.visible = ref.current.scale.x > 0.1
    }
  })

  return (
    <Box ref={ref} args={[0.1, 0.1, 0.1]} position={[0, 1, 0]}>
      <meshBasicMaterial color="#ff6b6b" />
    </Box>
  )
}

export default GiftBox