import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'

function FilmStripPhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)

  const { scale } = useSpring({
    scale: hovered ? 1.2 : 1,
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
        scale={[3, 2]} // Landscape 
        transparent
        opacity={1}
      />
    </animated.group>
  )
}

export default function FilmStripGallery() {
  const groupRef = useRef()

  // Film Strip: images 78-83 (6 images)
  const baseImages = Array.from({ length: 6 }, (_, i) => `/images/photo${i + 78}.webp`)
  // 12 spots
  const images = [...baseImages, ...baseImages]

  useFrame((state, delta) => {
    // Determine scroll-like movement if we wanted, 
    // but here we just have it swaying gently
    if (groupRef.current) {
        groupRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 2
    }
  })

  return (
    <group ref={groupRef}>
      {images.map((img, i) => {
        // Snake shape / Sine wave wall
        const xOffset = i * 3.5 - (images.length * 3.5) / 2
        
        // Sine wave Z position
        const z = Math.sin(i * 0.8) * 3
        
        // Rotation to follow the curve approx
        const rotY = Math.cos(i * 0.8) * Math.PI * 0.2

        return (
          <FilmStripPhoto
            key={i}
            index={i}
            imagePath={img}
            position={[xOffset, 0, z]}
            rotation={[0, -rotY, 0]}
          />
        )
      })}
       <Text
        position={[0, 3, 0]}
        fontSize={1}
        color="#b794f4"
        anchorX="center"
        anchorY="middle"
      >
        Happy Valentine's Day my pov meas!
      </Text>
    </group>
  )
}