import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'

function MasonryPhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (ref.current) {
        // Subtle breathing effect
        const t = state.clock.elapsedTime + index * 100
        ref.current.position.z = position[2] + Math.sin(t * 0.5) * 0.1
    }
  })

  const { scale } = useSpring({
    scale: clicked ? 1.2 : hovered ? 1.05 : 1,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  return (
    <animated.group
      ref={ref}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={() => setClicked(!clicked)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Image
        url={imagePath}
        scale={[3, 2]}
        transparent
        opacity={1}
      />
    </animated.group>
  )
}

export default function MasonryGallery({ images = [] }) {
  const groupRef = useRef()

  const displayImages = images.length > 0 ? images : Array.from({ length: 9 }, (_, i) => `/images/photo${i + 9}.webp`)

  useFrame((state, delta) => {
    if (groupRef.current) {
       // Slow panoramic sweep
       groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {displayImages.map((img, i) => {
        // Grid layout: 3 columns wide
        const col = i % 3
        const row = Math.floor(i / 3)
        
        // Curve parameters
        const radius = 8
        const angleStep = 0.4 // Angle between columns
        const rowHeight = 2.5
        
        // Calculate angle centering the middle column
        const angle = (col - 1) * angleStep 
        
        const x = Math.sin(angle) * radius
        const z = Math.cos(angle) * radius - radius // Pull back so center is at z=0 roughly
        const y = (1.5 - row) * rowHeight // Center rows vertically

        return (
          <MasonryPhoto 
            key={i} 
            index={i}
            imagePath={typeof img === 'string' ? img : img.path}
            position={[x, y, z]}
            rotation={[0, angle, 0]}
          />
        )
      })}
       <Text
        position={[0, 4.5, -2]}
        fontSize={1}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Building Our Life
      </Text>
    </group>
  )
}