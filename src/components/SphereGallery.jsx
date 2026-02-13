import React, { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

function SpherePhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  // Make images always face center? Or face camera?
  // Let's make them face OUTWARDS from center.
  // The 'rotation' prop passed in should handle this if calculated correctly.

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
        scale={[2, 1.5]}
        transparent
        opacity={0.9}
      />
    </animated.group>
  )
}

export default function SphereGallery({ images = [] }) {
  const groupRef = useRef()

  // Sphere: 8 images (26-33) repeated to fill sphere (16 spots)
  const baseImages = Array.from({ length: 8 }, (_, i) => `/images/photo${i + 26}.webp`)
  const displayImages = images.length > 0 ? images : [...baseImages, ...baseImages]

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Auto rotate sphere
      groupRef.current.rotation.y += delta * 0.1
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2
    }
  })

  const layout = useMemo(() => {
    const points = []
    const count = displayImages.length
    const radius = 6
    const phi = Math.PI * (3 - Math.sqrt(5)) // Golden angle

    for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2 // y goes from 1 to -1
        const radiusAtY = Math.sqrt(1 - y * y) // radius at y
        
        const theta = phi * i 
        
        const x = Math.cos(theta) * radiusAtY 
        const z = Math.sin(theta) * radiusAtY

        const pos = new THREE.Vector3(x * radius, y * radius, z * radius)
        
        // Calculate rotation to face OUTWARDS
        // Object at 'pos' should look at 'pos + normal' (if normal is pos normalized)
        // Or simpler: look at center then rotate 180 deg?
        // Let's construct a dummy object to get rotation
        const dummy = new THREE.Object3D()
        dummy.position.copy(pos)
        dummy.lookAt(0, 0, 0) // Look AT center
        
        points.push({
            position: [pos.x, pos.y, pos.z],
            rotation: [dummy.rotation.x, dummy.rotation.y, dummy.rotation.z]
        })
    }
    return points
  }, [displayImages.length])

  return (
    <group ref={groupRef}>
      {displayImages.map((img, i) => (
        <SpherePhoto 
          key={i}
          index={i}
          imagePath={typeof img === 'string' ? img : img.path}
          position={layout[i].position}
          rotation={layout[i].rotation}
        />
      ))}
      <Text
        position={[0, 0, 0]}
        fontSize={1}
        color="#ffeb3b"
        anchorX="center"
        anchorY="middle"
      >
        My Brain:
      </Text>
    </group>
  )
}