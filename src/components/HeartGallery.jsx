import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

function HeartPhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (ref.current) {
      // Gentle floating
      ref.current.position.z = position[2] + Math.sin(state.clock.elapsedTime + index) * 0.2
      
      // Face the camera roughly or look at center? 
      // Let's keep fixed rotation but add hover effect
      if (hovered) {
        ref.current.scale.setScalar(1.2)
      } else {
        ref.current.scale.setScalar(1)
      }
    }
  })

  // Spring animation for smooth interaction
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
        scale={[1.5, 2]}
        transparent
        opacity={0.9}
      />
    </animated.group>
  )
}

export default function HeartGallery({ images = [] }) {
  const groupRef = useRef()

  // Heart curve formula
  // x = 16sin^3(t)
  // y = 13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)
  
  // Heart: 8 images (34-41) repeated to form heart shape (12 spots)
  const baseImages = Array.from({ length: 8 }, (_, i) => `/images/photo${i + 34}.webp`)
  const displayImages = images.length > 0 ? images : [...baseImages, ...baseImages.slice(0, 4)]

  const points = []
  const numPoints = displayImages.length
  
  for (let i = 0; i < numPoints; i++) {
    const t = (i / numPoints) * Math.PI * 2
    // Standard Heart Curve normalized
    const x = Math.pow(Math.sin(t), 3)
    const y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16
    
    // Scale up coordinates
    points.push({
      position: [x * 4, y * 4, 0],
      rotation: [0, 0, 0] 
    })
  }

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Slowly rotate the entire heart formation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {displayImages.map((img, i) => (
        <HeartPhoto 
          key={i} 
          index={i}
          imagePath={typeof img === 'string' ? img : img.path}
          position={points[i].position}
          rotation={points[i].rotation}
        />
      ))}
      
      {/* Center Text */}
      <Text
        position={[0, 0, -2]}
        fontSize={1}
        color="#ff6b6b"
        anchorX="center"
        anchorY="center"
      >
        I Love You
      </Text>
    </group>
  )
}