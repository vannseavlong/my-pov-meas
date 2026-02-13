import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'

function ConePhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)

  // Gentle float
  useFrame((state) => {
      if(ref.current) {
          ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1
      }
  })

  const { scale } = useSpring({
    scale: hovered ? 1.4 : 1,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  return (
    <animated.group
      ref={ref}
      position={position}
      rotation={rotation}
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Image
        url={imagePath}
        scale={[2, 2]}
        transparent
        opacity={1}
      />
    </animated.group>
  )
}

export default function ConeGallery() {
  const groupRef = useRef()

  // Cone: images 72-77 (6 images)
  const baseImages = Array.from({ length: 6 }, (_, i) => `/images/photo${i + 72}.webp`)
  // 12 spots
  const images = [...baseImages, ...baseImages]

  useFrame((state, delta) => {
    if (groupRef.current) {
        groupRef.current.rotation.y += delta * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      {images.map((img, i) => {
        // Arrange in tiers
        // Tier 1 (Bottom): 6 images
        // Tier 2 (Middle): 4 images
        // Tier 3 (Top): 2 images
        
        let radius, y, itemsInTier, tierIndex
        if (i < 6) {
           radius = 5
           y = -2
           itemsInTier = 6
           tierIndex = i
        } else if (i < 10) {
           radius = 3
           y = 1
           itemsInTier = 4
           tierIndex = i - 6
        } else {
           radius = 1.5
           y = 3.5
           itemsInTier = 2
           tierIndex = i - 10
        }
        
        const angle = (tierIndex / itemsInTier) * Math.PI * 2
        const x = Math.sin(angle) * radius
        const z = Math.cos(angle) * radius

        return (
          <ConePhoto
            key={i}
            index={i}
            imagePath={img}
            position={[x, y, z]}
            rotation={[0, angle, 0]}
          />
        )
      })}
       <Text
        position={[0, -4, 0]}
        fontSize={1}
        color="#f6ad55"
        anchorX="center"
        anchorY="middle"
      >
        Growing Love
      </Text>
    </group>
  )
}