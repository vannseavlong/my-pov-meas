import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Image, Text, Box } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

// Heart particle component
function HeartParticle({ delay }) {
  const ref = useRef()
  const offsetX = (Math.random() - 0.5) * 2
  const offsetZ = (Math.random() - 0.5) * 2

  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime + delay
      ref.current.position.y = Math.sin(time * 0.5) * 1.5
      ref.current.position.x = Math.sin(time * 0.3) * offsetX
      ref.current.position.z = Math.cos(time * 0.3) * offsetZ
      ref.current.scale.setScalar(1 - Math.sin(time * 0.5) * 0.5)
    }
  })

  return (
    <Text
      ref={ref}
      position={[0, 0, 0]}
      fontSize={0.2}
      color="#ff6b6b"
      anchorX="center"
      anchorY="center"
    >
      ♥
    </Text>
  )
}

// PhotoCard component for individual floating cards
function PhotoCard({ position, rotation, imagePath, caption, index }) {
  const cardRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  useFrame((state) => {
    if (cardRef.current) {
      // Floating animation
      cardRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.3
      cardRef.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.1
      
      // Interactive hover rotation
      if (hovered) {
        cardRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3) * 0.05
      }
    }
  })

  const handleClick = () => {
    setClicked(!clicked)
  }

  const springProps = useSpring({
    scale: clicked ? 1.5 : 1,
    positionZ: clicked ? 2 : 0,
    config: { mass: 1, tension: 280, friction: 60 }
  })

  return (
    <animated.group
      ref={cardRef}
      position={position}
      rotation={rotation}
      scale={springProps.scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={handleClick}
    >
      {/* Card Frame */}
      <Box
        args={[2.2, 2.8, 0.1]}
        position={[0, 0, -0.05]}
      >
        <meshPhongMaterial 
          color={hovered ? "#ffffff" : "#f8f8f8"}
          shininess={100}
        />
      </Box>

      {/* Photo or Placeholder */}
      {!imageError ? (
        <>
          <Image
            url={imagePath}
            scale={[1.8, 2.4, 1]}
            position={[0, 0.2, 0.06]}
            transparent
            onLoad={() => {
              console.log('Image loaded:', imagePath)
              setImageLoaded(true)
            }}
            onError={(e) => {
              console.log('Image failed to load:', imagePath, e)
              setImageError(true)
            }}
          />
          {/* Show colorful placeholder behind image while loading */}
          {!imageLoaded && (
            <mesh position={[0, 0.2, 0.05]}>
              <planeGeometry args={[1.8, 2.4]} />
              <meshStandardMaterial 
                color={`hsl(${340 + (index * 20) % 60}, 80%, 70%)`}
                emissive={`hsl(${340 + (index * 20) % 60}, 80%, 50%)`}
                emissiveIntensity={0.3}
              />
            </mesh>
          )}
        </>
      ) : (
        /* Beautiful gradient placeholder if image fails */
        <mesh position={[0, 0.2, 0.06]}>
          <planeGeometry args={[1.8, 2.4]} />
          <meshStandardMaterial 
            color={`hsl(${340 + (index * 20) % 60}, 80%, 70%)`}
            emissive={`hsl(${340 + (index * 20) % 60}, 80%, 50%)`}
            emissiveIntensity={0.5}
          />
        </mesh>
      )}

      {/* Photo icon - REMOVED per user request */}
      
      {/* Caption */}
      <Text
        position={[0, -1, 0.06]}
        fontSize={0.15}
        color="#333"
        anchorX="center"
        anchorY="center"
        maxWidth={1.8}
        textAlign="center"
      >
        {caption}
      </Text>

      {/* Glow effect when hovered */}
      {hovered && (
        <pointLight
          position={[0, 0, 0.5]}
          intensity={0.5}
          color="#ffd700"
          distance={3}
          decay={2}
        />
      )}

      {/* Heart particles when clicked */}
      {clicked && (
        <group>
          {[...Array(6)].map((_, i) => {
            const delay = i * 0.1
            return (
              <HeartParticle key={i} delay={delay} />
            )
          })}
        </group>
      )}
    </animated.group>
  )
}

function PhotoGallery({ girlfriendName }) {
  // Sample photo data - replace with actual paths
  const photos = [
    {
      path: "/images/photo1.webp",
      caption: "Our adventure together at TOTO haha",
      position: [-3, 2, -2],
      rotation: [0, 0.3, 0.1]
    },
    {
      path: "/images/photo2.webp",
      caption: "That beautiful style ✨",
      position: [3, 1, -1],
      rotation: [0, -0.3, -0.1]
    },
    {
      path: "/images/photo3.webp",
      caption: "Making memories tam plv",
      position: [-2, -1, 1],
      rotation: [0, 0.5, 0.2]
    },
    {
      path: "/images/photo4.webp",
      caption: "Perfect moment, perfect day",
      position: [2, -2, 0],
      rotation: [0, -0.4, -0.2]
    },
    {
      path: "/images/photo5.webp",
      caption: "Forever my favorite smile",
      position: [0, 2.5, -3],
      rotation: [0, 0, 0.1]
    },
    {
      path: "/images/photo6.webp",
      caption: "😆",
      position: [-1, -2.5, -1],
      rotation: [0, 0.2, 0.3]
    },
    {
      path: "/images/photo7.webp",
      caption: "Noboday, but us",
      position: [1, 0, 2],
      rotation: [0, -0.2, -0.1]
    },
    {
      path: "/images/photo8.webp",
      caption: "Every day is better with you",
      position: [-3.5, 0, 0],
      rotation: [0, 0.6, 0.2]
    }
  ]

  return (
    <group>
      {/* Ambient lighting for the gallery */}
      <ambientLight intensity={0.4} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#ffa8e4"
      />
      
      {/* Render photo cards */}
      {photos.map((photo, index) => (
        <PhotoCard
          key={index}
          index={index}
          position={photo.position}
          rotation={photo.rotation}
          imagePath={photo.path}
          caption={photo.caption}
        />
      ))}

      {/* Floating text in the center */}
      <FloatingText girlfriendName={girlfriendName} />

      {/* Particle system for romantic atmosphere */}
      {[...Array(50)].map((_, i) => (
        <FloatingHeart
          key={i}
          initialPosition={[
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 15
          ]}
          speed={5 + Math.random() * 5}
          delay={Math.random() * 5}
        />
      ))}
    </group>
  )
}

// Floating text component
function FloatingText({ girlfriendName }) {
  const ref = useRef()

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  // Only render if there is a name, to avoid clutter
  if (!girlfriendName) return null

  return (
    <group ref={ref} position={[0, 0, 0]}>
      <Text
        position={[0, 0, 0]}
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        anchorY="center"
      >
        {girlfriendName}
      </Text>
    </group>
  )
}

// Floating heart particle
function FloatingHeart({ initialPosition, speed, delay }) {
  const ref = useRef()
  const [startPos] = useState(initialPosition)

  useFrame((state) => {
    if (ref.current) {
      const time = (state.clock.elapsedTime + delay) * 0.2
      ref.current.position.y = startPos[1] + Math.sin(time * speed * 0.1) * 10
      ref.current.position.x = startPos[0] + Math.sin(time * speed * 0.15) * 5
      ref.current.position.z = startPos[2] + Math.cos(time * speed * 0.15) * 5
    }
  })

  return (
    <Text
      ref={ref}
      position={startPos}
      fontSize={0.1}
      color="#ff6b6b"
      anchorX="center"
      anchorY="center"
    >
      ♥
    </Text>
  )
}

export default PhotoGallery