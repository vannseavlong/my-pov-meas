import React from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { Gift, Heart, MessageSquare, Home } from 'lucide-react'

const NavContainer = styled(motion.nav)`
  position: fixed;
  top: 2rem;
  right: 2rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 768px) {
    top: 1rem;
    right: 1rem;
    flex-direction: row;
    gap: 0.5rem;
  }
`

const NavButton = styled(motion.button)`
  background: ${props => props.active ? 
    'linear-gradient(45deg, #ff6b6b, #ffa8e4)' : 
    'rgba(255, 255, 255, 0.1)'};
  backdrop-filter: blur(10px);
  border: 1px solid ${props => props.active ? 
    'rgba(255, 255, 255, 0.4)' : 
    'rgba(255, 255, 255, 0.2)'};
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.3s ease;
  opacity: ${props => props.disabled ? 0.3 : 1};
  position: relative;

  &:hover {
    ${props => !props.disabled && `
      transform: scale(1.1);
      background: linear-gradient(45deg, #ff6b6b, #ffa8e4);
      box-shadow: 0 8px 30px rgba(255, 107, 107, 0.4);
    `}
  }

  svg {
    color: white;
    width: 24px;
    height: 24px;
  }

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    
    svg {
      width: 20px;
      height: 20px;
    }
  }
`

const NavTooltip = styled(motion.div)`
  position: absolute;
  right: 75px;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.9rem;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  z-index: 1001;

  @media (max-width: 768px) {
    right: auto;
    left: 50%;
    top: -45px;
    transform: translateX(-50%);
  }
`

const PulseEffect = styled(motion.div)`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 15px;
  height: 15px;
  background: #ff6b6b;
  border-radius: 50%;
  opacity: 0.8;
`

function Navigation({ currentSection, onNavigate, disabled }) {
  const navItems = [
    {
      id: 'gift',
      icon: Gift,
      label: 'Gift Box',
      tooltip: 'Open the special gift'
    },
    {
      id: 'gallery',
      icon: Heart,
      label: 'Gallery',
      tooltip: 'View photo memories'
    },
    {
      id: 'message',
      icon: MessageSquare,
      label: 'Message',
      tooltip: 'Write your love message'
    }
  ]

  const handleNavClick = (sectionId) => {
    if (!disabled && sectionId !== currentSection) {
      onNavigate(sectionId)
    }
  }

  return (
    <NavContainer
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      {navItems.map((item, index) => {
        const Icon = item.icon
        const isActive = currentSection === item.id
        const isDisabled = disabled && item.id !== 'gift'
        const showPulse = item.id === 'gallery' && currentSection === 'gift' && !disabled

        return (
          <motion.div
            key={item.id}
            style={{ position: 'relative' }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
          >
            <NavButton
              active={isActive}
              disabled={isDisabled}
              onClick={() => handleNavClick(item.id)}
              whileTap={!isDisabled ? { scale: 0.95 } : {}}
              onHoverStart={(e) => {
                if (!isDisabled) {
                  const tooltip = e.currentTarget.querySelector('[data-tooltip]')
                  if (tooltip) tooltip.style.opacity = 1
                }
              }}
              onHoverEnd={(e) => {
                const tooltip = e.currentTarget.querySelector('[data-tooltip]')
                if (tooltip) tooltip.style.opacity = 0
              }}
            >
              <Icon />
              
              {showPulse && (
                <PulseEffect
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.8, 0.2, 0.8]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}

              <NavTooltip data-tooltip>
                {item.tooltip}
              </NavTooltip>
            </NavButton>
          </motion.div>
        )
      })}

      {/* Decorative elements */}
      <motion.div
        style={{
          position: 'absolute',
          top: -20,
          right: -20,
          fontSize: '1.2rem',
          opacity: 0.6
        }}
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ✨
      </motion.div>

      <motion.div
        style={{
          position: 'absolute',
          bottom: -15,
          left: -15,
          fontSize: '1rem',
          opacity: 0.5
        }}
        animate={{
          y: [-5, 5, -5],
          rotate: [-10, 10, -10]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        💕
      </motion.div>
    </NavContainer>
  )
}

export default Navigation