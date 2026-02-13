// ScrollHandler.jsx
import React, { useEffect } from 'react'
import { useScroll } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export default function ScrollHandler({ giftOpened }) {
  const scroll = useScroll()
  
  // Lock scroll if gift not opened
  useEffect(() => {
    if (scroll.el) {
      if (!giftOpened) {
        scroll.el.style.overflow = 'hidden'
        scroll.el.scrollTop = 0
      } else {
        scroll.el.style.overflow = 'auto'
      }
    }
  }, [giftOpened, scroll.el])

  // Auto-scroll when gift opens
  useFrame((state, delta) => {
    // Aggressively lock scroll if not opened
    if (!giftOpened && scroll.offset > 0.01) {
       scroll.el.scrollTop = 0
       if (scroll.scroll.current) scroll.scroll.current = 0
    }

    if (giftOpened && scroll.el.scrollTop < window.innerHeight) {
      // Smoothly scroll down to the next page
      // Adjust speed as necessary
      scroll.el.scrollTop += delta * 500 // Scroll speed pixel/sec
      
      // Stop exactly at 100vh if we want to snap, but user can assume control
      if (scroll.el.scrollTop > window.innerHeight) {
        // scroll.el.scrollTop = window.innerHeight
      }
    }
  })

  return null
}