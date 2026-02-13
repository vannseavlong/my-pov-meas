import React from 'react'
import styled, { keyframes } from 'styled-components'
import { motion } from 'framer-motion'

const heartBeat = keyframes`
  0% { transform: scale(1); }
  14% { transform: scale(1.3); }
  28% { transform: scale(1); }
  42% { transform: scale(1.3); }
  70% { transform: scale(1); }
`

const LoadingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #d31027 0%, #ea384d 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`

const Heart = styled.div`
  font-size: 4rem;
  color: #ffd700;
  animation: ${heartBeat} 1.5s infinite;
  margin-bottom: 2rem;
  filter: drop-shadow(0 0 20px rgba(255, 107, 107, 0.5));
`

const LoadingText = styled(motion.h2)`
  font-family: 'Dancing Script', cursive;
  font-size: 2.5rem;
  color: white;
  text-align: center;
  margin-bottom: 1rem;
`

const SubText = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  text-align: center;
  max-width: 400px;
  line-height: 1.6;
`

function LoadingScreen() {
  return (
    <LoadingContainer>
      <Heart>💕</Heart>
      <LoadingText
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Preparing something special...
      </LoadingText>
      <SubText>
        Everything here are for you O ✨
      </SubText>
    </LoadingContainer>
  )
}

export default LoadingScreen