import React, { useState } from 'react'
import styled from 'styled-components'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Send, Star, Sparkles } from 'lucide-react'

const MessageContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
`

const GlassCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 3rem;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
`

const Title = styled.h2`
  font-family: 'Dancing Script', cursive;
  font-size: 3rem;
  background: linear-gradient(45deg, #ff6b6b, #ffa8e4, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
`

const InputGroup = styled(motion.div)`
  margin-bottom: 2rem;
  width: 100%;
  position: relative;
`

const Label = styled.label`
  display: block;
  font-size: 1.1rem;
  margin-bottom: 0.8rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
`

const Input = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  font-size: 1.1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  color: white;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }

  &:focus {
    outline: none;
    border-color: #ffa8e4;
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 20px rgba(255, 168, 228, 0.3);
    transform: scale(1.02);
  }
`

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  color: white;
  backdrop-filter: blur(10px);
  min-height: 150px;
  resize: vertical;
  font-family: 'Poppins', sans-serif;
  line-height: 1.6;
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }

  &:focus {
    outline: none;
    border-color: #ffa8e4;
    background: rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 20px rgba(255, 168, 228, 0.3);
    transform: scale(1.02);
  }
`

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  flex-wrap: wrap;
`

const Button = styled(motion.button)`
  background: linear-gradient(45deg, #ff6b6b, #ffa8e4);
  border: none;
  padding: 15px 30px;
  border-radius: 50px;
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 8px 30px rgba(255, 182, 193, 0.4);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(255, 182, 193, 0.6);
  }

  &:active {
    transform: translateY(-1px);
  }
`

const PreviewCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  border-radius: 20px;
  padding: 2rem;
  margin-top: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
  overflow: hidden;
`

const PreviewText = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: white;
  text-align: center;
  margin-bottom: 1rem;
`

const PreviewName = styled.h3`
  font-family: 'Dancing Script', cursive;
  font-size: 2rem;
  color: #ffa8e4;
  text-align: center;
  margin-bottom: 1rem;
`

const FloatingElement = styled(motion.div)`
  position: absolute;
  color: rgba(255, 255, 255, 0.3);
  pointer-events: none;
  font-size: 1.5rem;
`

function MessageBox({ message, setMessage, girlfriendName, setGirlfriendName }) {
  const [showPreview, setShowPreview] = useState(false)

  const handleSaveMessage = () => {
    if (message.trim() || girlfriendName.trim()) {
      setShowPreview(true)
      // Here you could save to localStorage or send to a backend
      localStorage.setItem('valentineMessage', message)
      localStorage.setItem('valentineName', girlfriendName)
    }
  }

  const handleClearAll = () => {
    setMessage('')
    setGirlfriendName('')
    setShowPreview(false)
    localStorage.removeItem('valentineMessage')
    localStorage.removeItem('valentineName')
  }

  const romanticSuggestions = [
    "Every moment with you feels like magic ✨",
    "You light up my world like no one else can 🌟",
    "In your eyes, I found my home 💕",
    "You make every day feel like Valentine's Day 💖",
    "My heart beats only for you, my love 💓"
  ]

  const fillSuggestion = (suggestion) => {
    setMessage(suggestion)
  }

  return (
    <MessageContainer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Floating decorative elements */}
      {[...Array(6)].map((_, i) => (
        <FloatingElement
          key={i}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          {i % 3 === 0 ? '💕' : i % 3 === 1 ? '✨' : '💖'}
        </FloatingElement>
      ))}

      <GlassCard
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Title>
          <motion.span
            animate={{ 
              textShadow: [
                '0 0 20px rgba(255, 107, 107, 0.5)',
                '0 0 30px rgba(255, 168, 228, 0.7)',
                '0 0 20px rgba(255, 107, 107, 0.5)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Write Your Heart 💝
          </motion.span>
        </Title>

        <InputGroup
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Label>Her Beautiful Name</Label>
          <Input
            type="text"
            placeholder="Enter her name..."
            value={girlfriendName}
            onChange={(e) => setGirlfriendName(e.target.value)}
          />
        </InputGroup>

        <InputGroup
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Label>Your Message of Love</Label>
          <TextArea
            placeholder="Write your heartfelt message here... Tell her how special she is ✨"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </InputGroup>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Label style={{ marginBottom: '1rem' }}>Need inspiration? Try these:</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            {romanticSuggestions.map((suggestion, index) => (
              <motion.button
                key={index}
                onClick={() => fillSuggestion(suggestion)}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '20px',
                  padding: '8px 15px',
                  color: 'white',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                whileHover={{ 
                  scale: 1.05,
                  background: 'rgba(255, 168, 228, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                {suggestion}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <ButtonGroup>
          <Button
            onClick={handleSaveMessage}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <Heart size={20} />
            Save Message
          </Button>

          <Button
            onClick={handleClearAll}
            style={{
              background: 'linear-gradient(45deg, #6c757d, #495057)'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <Sparkles size={20} />
            Clear All
          </Button>
        </ButtonGroup>

        <AnimatePresence>
          {showPreview && (message.trim() || girlfriendName.trim()) && (
            <PreviewCard
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(255, 168, 228, 0.3)',
                    '0 0 40px rgba(255, 168, 228, 0.6)',
                    '0 0 20px rgba(255, 168, 228, 0.3)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <h4 style={{ 
                  textAlign: 'center', 
                  marginBottom: '1rem',
                  color: '#ffa8e4',
                  fontSize: '1.3rem'
                }}>
                  Preview ✨
                </h4>
                {girlfriendName && (
                  <PreviewName>
                    For {girlfriendName} 💕
                  </PreviewName>
                )}
                {message && (
                  <PreviewText>
                    "{message}"
                  </PreviewText>
                )}
                <p style={{ 
                  textAlign: 'center', 
                  fontStyle: 'italic',
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '0.9rem'
                }}>
                  - From someone who loves you deeply 💖
                </p>
              </motion.div>
            </PreviewCard>
          )}
        </AnimatePresence>
      </GlassCard>
    </MessageContainer>
  )
}

export default MessageBox