import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'

function TunnelPhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  const { scale } = useSpring({
    scale: clicked ? 1.5 : hovered ? 1.2 : 1,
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
        opacity={0.8}
      />
    </animated.group>
  )
}

export default function TunnelGallery() {
  const groupRef = useRef()

  // Tunnel: 8 images (50-57), repeating for 16 spots
  const baseImages = Array.from({ length: 8 }, (_, i) => `/images/photo${i + 50}.webp`)
  const images = [...baseImages, ...baseImages]

  useFrame((state, delta) => {
    if (groupRef.current) {
        // Rotate tunnel
        groupRef.current.rotation.z += delta * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {images.map((img, i) => {
        const ringIndex = Math.floor(i / 4)
        const inRingIndex = i % 4
        
        const radius = 4
        const zSpacing = 4
        
        const angle = (inRingIndex / 4) * Math.PI * 2
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        const z = -ringIndex * zSpacing + 6 // Start closer and go deeper

        return (
          <TunnelPhoto
            key={i}
            index={i}
            imagePath={img}
            position={[x, y, z]}
            rotation={[0, 0, angle - Math.PI / 2]}
          />
        )
      })}
       <Text
        position={[0, 0, 2]}
        fontSize={0.8}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Hehe
      </Text>
    </group>
  )
}