import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'

function GridPhoto({ position, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  
  // Store initial position
  const initialPos = useRef(position)

  useFrame((state) => {
    if (ref.current) {
        // Wave effect
        const t = state.clock.elapsedTime
        const zOff = Math.sin(t * 1.5 + position[0] * 0.5 + position[1] * 0.5) * 0.5
        ref.current.position.z = initialPos.current[2] + zOff
    }
  })

  const { scale } = useSpring({
    scale: hovered ? 1.2 : 1,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  return (
    <animated.group
      ref={ref}
      position={position}
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Image
        url={imagePath}
        scale={[2.5, 3.5]} // Portrait
        transparent
        opacity={1}
      />
    </animated.group>
  )
}

export default function FloatingGridGallery() {
  const groupRef = useRef()

  // Floating Grid: 8 images (58-65) repeating for 15 spots
  const baseImages = Array.from({ length: 8 }, (_, i) => `/images/photo${i + 58}.webp`)
  const images = [...baseImages, ...baseImages].slice(0, 15)

  return (
    <group ref={groupRef}>
      {images.map((img, i) => {
        const col = i % 5
        const row = Math.floor(i / 5)
        
        const spacingX = 3
        const spacingY = 4
        
        const x = (col - 2) * spacingX
        const y = (1 - row) * spacingY
        const z = 0

        return (
          <GridPhoto
            key={i}
            index={i}
            imagePath={img}
            position={[x, y, z]}
          />
        )
      })}
      <Text
        position={[0, 5, 0]}
        fontSize={1}
        color="#ffa8e4"
        anchorX="center"
        anchorY="middle"
      >
        Every Moment Counts
      </Text>
    </group>
  )
}