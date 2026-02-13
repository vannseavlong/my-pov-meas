import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'

function KaleidoPhoto({ position, rotation, imagePath, index }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)

  const { scale } = useSpring({
    scale: hovered ? 1.3 : 1,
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
        scale={[1.5, 1.5]} // Square
        transparent
        opacity={0.9}
      />
    </animated.group>
  )
}

export default function KaleidoscopeGallery() {
  const outerRingRef = useRef()
  const innerRingRef = useRef()

  // Kaleidoscope: images 66-71 (6 images)
  const baseImages = Array.from({ length: 6 }, (_, i) => `/images/photo${i + 66}.webp`)
  const outerImages = [...baseImages, ...baseImages] // 12 spots
  const innerImages = baseImages // 6 spots

  useFrame((state, delta) => {
    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.05
    if (innerRingRef.current) innerRingRef.current.rotation.z -= delta * 0.08
  })

  return (
    <group>
      {/* Outer Ring */}
      <group ref={outerRingRef}>
        {outerImages.map((img, i) => {
            const angle = (i / outerImages.length) * Math.PI * 2
            const radius = 6
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            return (
                <KaleidoPhoto
                    key={`outer-${i}`}
                    index={i}
                    imagePath={img}
                    position={[x, y, 0]}
                    rotation={[0, 0, angle]}
                />
            )
        })}
      </group>

       {/* Inner Ring */}
       <group ref={innerRingRef}>
        {innerImages.map((img, i) => {
            const angle = (i / innerImages.length) * Math.PI * 2
            const radius = 3.5
            const x = Math.cos(angle) * radius
            const y = Math.sin(angle) * radius
            return (
                <KaleidoPhoto
                    key={`inner-${i}`}
                    index={i}
                    imagePath={img}
                    position={[x, y, 0]}
                    rotation={[0, 0, angle]}
                />
            )
        })}
      </group>

      <Text
        position={[0, 0, 0]}
        fontSize={0.6}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
      >
        Let fill our missing pieces for each other
      </Text>
    </group>
  )
}