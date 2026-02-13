import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

function SpiralPhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (ref.current) {
      // Bob up and down slightly relative to its position
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index * 0.5) * 0.2
    }
  })

  // Spring animation
  const { scale } = useSpring({
    scale: clicked ? 1.5 : hovered ? 1.2 : 1,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  return (
    <animated.group
      ref={ref}
      position={[position[0], position[1], position[2]]}
      rotation={rotation}
      scale={scale}
      onClick={() => setClicked(!clicked)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Image
        url={imagePath}
        scale={[3, 2]} // Landscape orientation
        transparent
        opacity={0.9}
        side={THREE.DoubleSide}
      />
    </animated.group>
  )
}

export default function SpiralGallery({ images = [] }) {
  const groupRef = useRef()

  // Spiral: 8 images (42-49), repeating for 10 spots
  const baseImages = Array.from({ length: 8 }, (_, i) => `/images/photo${i + 42}.webp`)
  const displayImages = images.length > 0 ? images : [...baseImages, ...baseImages.slice(0, 2)]

  const radius = 6
  const verticalSpacing = 1.5
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Rotate the entire spiral slowly
      groupRef.current.rotation.y -= delta * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {displayImages.map((img, i) => {
        const angle = (i / displayImages.length) * Math.PI * 4 // 2 full turns
        const x = Math.sin(angle) * radius
        const z = Math.cos(angle) * radius
        const y = (i - displayImages.length / 2) * verticalSpacing

        // Calculate rotation to face outwards
        const rotY = angle

        return (
          <SpiralPhoto 
            key={i} 
            index={i}
            imagePath={typeof img === 'string' ? img : img.path}
            position={[x, y, z]}
            rotation={[0, rotY, 0]}
          />
        )
      })}
      
      {/* Center Text Column */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 15, 32]} />
        <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={0.5} />
      </mesh>
      
       <Text
        position={[0, 8, 0]}
        fontSize={1.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Smiles...!
      </Text>
    </group>
  )
}