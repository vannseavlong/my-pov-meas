import React from 'react'
import styled, { keyframes } from 'styled-components'
import { motion } from 'framer-motion'

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
`

const shimmer = keyframes`
  0% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.2); }
  100% { opacity: 0.3; transform: scale(1); }
`

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
`

const ParticleLayer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
`

const Particle = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
`

const Heart = styled(motion.div)`
  position: absolute;
  font-size: ${props => props.size || '20px'};
  user-select: none;
  pointer-events: none;
  opacity: 0.6;
  animation: ${float} ${props => props.duration || '6s'} ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
`

const Star = styled(motion.div)`
  position: absolute;
  width: ${props => props.size || '4px'};
  height: ${props => props.size || '4px'};
  background: radial-gradient(circle, #ffffff 0%, transparent 70%);
  border-radius: 50%;
  animation: ${shimmer} ${props => props.duration || '3s'} ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};
`

const LightBeam = styled.div`
  position: absolute;
  width: 200px;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 215, 0, 0.4) 50%, transparent 100%);
  transform-origin: left;
  animation: sweep 8s ease-in-out infinite;

  @keyframes sweep {
    0% { transform: rotate(0deg) translateX(-100px); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: rotate(360deg) translateX(-100px); opacity: 0; }
  }
`

function BackgroundEffects() {
  // Generate random positions and properties for particles
  const generateParticles = (count, type) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: type === 'heart' ? 
        `${Math.random() * 15 + 10}px` : 
        `${Math.random() * 6 + 2}px`,
      duration: `${Math.random() * 4 + 3}s`,
      delay: `${Math.random() * 5}s`,
      color: type === 'heart' ? 
        ['💕', '💖', '💝', '🌟', '✨'][Math.floor(Math.random() * 5)] :
        `rgba(255, 255, 255, ${Math.random() * 0.8 + 0.2})`
    }))
  }

  const hearts = generateParticles(15, 'heart')
  const stars = generateParticles(30, 'star')

  return (
    <BackgroundContainer>
      {/* Floating Hearts */}
      <ParticleLayer>
        {hearts.map((heart) => (
          <Heart
            key={`heart-${heart.id}`}
            style={{
              left: `${heart.left}%`,
              top: `${heart.top}%`,
            }}
            size={heart.size}
            duration={heart.duration}
            delay={heart.delay}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              y: [-100, 100]
            }}
            transition={{
              duration: parseFloat(heart.duration),
              repeat: Infinity,
              delay: parseFloat(heart.delay),
              ease: "easeInOut"
            }}
          >
            {heart.color}
          </Heart>
        ))}
      </ParticleLayer>

      {/* Twinkling Stars */}
      <ParticleLayer>
        {stars.map((star) => (
          <Star
            key={`star-${star.id}`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              background: star.color,
            }}
            size={star.size}
            duration={star.duration}
            delay={star.delay}
          />
        ))}
      </ParticleLayer>

      {/* Cosmic Light Beams */}
      <ParticleLayer>
        {Array.from({ length: 5 }, (_, i) => (
          <LightBeam
            key={`beam-${i}`}
            style={{
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
              animationDelay: `${i * 2}s`
            }}
          />
        ))}
      </ParticleLayer>

      {/* Gradient Overlays for Depth */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(255, 107, 107, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(255, 168, 228, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 10%, rgba(135, 206, 235, 0.1) 0%, transparent 50%)
          `,
          opacity: 0.7
        }}
      />

      {/* Animated Gradient Blobs */}
      <motion.div
        style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(255, 107, 107, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          top: '10%',
          left: '10%'
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(255, 168, 228, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(30px)',
          top: '60%',
          right: '10%'
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, -60, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(135, 206, 235, 0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(35px)',
          bottom: '20%',
          left: '50%',
          transform: 'translateX(-50%)'
        }}
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </BackgroundContainer>
  )
}

export default BackgroundEffects