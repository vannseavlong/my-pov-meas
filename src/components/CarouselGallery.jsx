import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

function CarouselCard({ imagePath, angle, radius = 5, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Calculate position on the circle
  const x = Math.sin(angle) * radius
  const z = Math.cos(angle) * radius

  useFrame((state) => {
    if (ref.current) {
      // Look at center
      ref.current.lookAt(0, 0, 0)
      
      // Add some subtle floating
      ref.current.position.y = Math.sin(state.clock.elapsedTime + index) * 0.2
    }
  })

  const springProps = useSpring({
    scale: clicked ? 1.5 : hovered ? 1.2 : 1,
    y: clicked ? 1 : 0,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  return (
    <animated.group
      ref={ref}
      position={[x, 0, z]}
      scale={springProps.scale}
      onClick={() => setClicked(!clicked)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Image
        url={imagePath}
        scale={[3, 4]}
        transparent
        opacity={1}
      />
      {hovered && (
        <Text
          position={[0, -2.5, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="top"
        >
          Click to expand
        </Text>
      )}
    </animated.group>
  )
}

export default function CarouselGallery({ images = [] }) {
  const groupRef = useRef()

  // Auto rotate the whole carousel
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1
    }
  })

  // Carousel: 8 images (18-25)
  const displayImages = images.length > 0 ? images : Array.from({ length: 8 }, (_, i) => `/images/photo${i + 18}.webp`)

  return (
    <group ref={groupRef}>
      {displayImages.map((img, i) => (
        <CarouselCard 
          key={i} 
          index={i}
          imagePath={typeof img === 'string' ? img : img.path} 
          angle={(i / displayImages.length) * Math.PI * 2} 
        />
      ))}
    </group>
  )
}