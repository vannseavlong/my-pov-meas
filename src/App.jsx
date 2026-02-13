import React, { useState, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense } from 'react'
import styled from 'styled-components'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollControls, Scroll, useScroll } from '@react-three/drei'
import GiftBox from './components/GiftBox'
import PhotoGallery from './components/PhotoGallery'
import CarouselGallery from './components/CarouselGallery'
import HeartGallery from './components/HeartGallery'
import SpiralGallery from './components/SpiralGallery'
import MasonryGallery from './components/MasonryGallery'
import SphereGallery from './components/SphereGallery'
import TunnelGallery from './components/TunnelGallery'
import FloatingGridGallery from './components/FloatingGridGallery'
import KaleidoscopeGallery from './components/KaleidoscopeGallery'
import ConeGallery from './components/ConeGallery'
import FilmStripGallery from './components/FilmStripGallery'
import BackgroundEffects from './components/BackgroundEffects'
import LoadingScreen from './components/LoadingScreen'
import ScrollHandler from './components/ScrollHandler'

const ScrollSection = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;  /* Align to top */
  padding-top: 10vh;           /* Give some space from top */
  pointer-events: none;        /* Allow clicks to pass through to 3D scene */
`

function Scene({ giftOpened, setGiftOpened }) {
  const scroll = useScroll()
  
  useFrame((state) => {
    // Determine scroll offset (0 to 1)
    const offset = scroll.offset
    
    // Move camera based on scroll
    // 1(Gift) + 11(Galleries) = 12 Slides.
    // Positions: 0, -20, ... -220
    state.camera.position.y = -offset * 220
  })

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff6b6b" />

      {/* Page 1: Gift Box */}
      <group position={[0, 0, 0]}>
        <GiftBox onOpen={() => setGiftOpened(true)} opened={giftOpened} />
      </group>

      {/* Content only visible after unboxing */}
      {giftOpened && (
        <group>
          {/* Page 2: Floating Gallery */}
          <group position={[0, -20, 0]}>
            <PhotoGallery />
          </group>

          {/* Page 3: Masonry Gallery */}
          <group position={[0, -40, 0]}>
            <MasonryGallery />
          </group>

          {/* Page 4: Carousel Gallery */}
          <group position={[0, -60, 0]}>
            <CarouselGallery />
          </group>

          {/* Page 5: Sphere Gallery */}
          <group position={[0, -80, 0]}>
            <SphereGallery />
          </group>

          {/* Page 6: Heart Shape Gallery */}
          <group position={[0, -100, 0]}>
            <HeartGallery />
          </group>

          {/* Page 7: Spiral Gallery */}
          <group position={[0, -120, 0]}>
            <SpiralGallery />
          </group>

          {/* Page 8: Tunnel Gallery */}
          <group position={[0, -140, 0]}>
            <TunnelGallery />
          </group>

           {/* Page 9: Floating Grid Gallery */}
          <group position={[0, -160, 0]}>
            <FloatingGridGallery />
          </group>

          {/* Page 10: Kaleidoscope Gallery */}
          <group position={[0, -180, 0]}>
            <KaleidoscopeGallery />
          </group>

          {/* Page 11: Cone Gallery */}
          <group position={[0, -200, 0]}>
            <ConeGallery />
          </group>
          
           {/* Page 12: Film Strip Gallery */}
          <group position={[0, -220, 0]}>
            <FilmStripGallery />
          </group>
        </group>
      )}
    </>
  )
}

function App() {
  const [giftOpened, setGiftOpened] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'linear-gradient(135deg, #d31027 0%, #ea384d 100%)' }}>
      <BackgroundEffects />
      
      <Canvas
        camera={{ position: [0, 0, 14], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ScrollControls pages={12} damping={0.3}>
          <ScrollHandler giftOpened={giftOpened} />
          <Suspense fallback={null}>
            <Scene 
              giftOpened={giftOpened} 
              setGiftOpened={setGiftOpened} 
            />
          </Suspense>
          
          <Scroll html style={{ width: '100%' }}>
            {/* Section 1: Gift */}
            <ScrollSection>
              {!giftOpened && (
                <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.5 } }}
                style={{ textAlign: 'center', pointerEvents: 'none' }}
              >
                  <h1 className="main-title" style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'white' }}>
                    For My Beautiful PovMeas
                  </h1>
                  <p className="subtitle" style={{color: 'white' }}>
                    Unbox lern lern mk O XD! ✨
                  </p>
                </motion.div>
              )}
            </ScrollSection>

            {/* Content visible only after gift is opened */}
            {giftOpened && (
              <>
                {/* Section 2: Floating Gallery */}
                <ScrollSection>
                  <motion.div 
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   transition={{ duration: 1 }}
                   style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffa8e4' }}>
                      Tos Save our Memories Here
                    </h2>
                  </motion.div>
                </ScrollSection>

                {/* Section 3: Masonry Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffb74d' }}>
                      Kom tn chue kbal hah O
                    </h2>
                  </div>
                </ScrollSection>

                {/* Section 4: Carousel Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffd700' }}>
                      Every Picture Tells a Story
                    </h2>
                  </div>
                </ScrollSection>

                {/* Section 5: Sphere Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                     <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffeb3b' }}>
                      This is when I miss you
                    </h2>
                  </div>
                </ScrollSection>

                {/* Section 6: Heart Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ff6b6b' }}>
                      You Are My Heart
                    </h2>
                  </div>
                </ScrollSection>

                {/* Section 7: Spiral Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffffff' }}>
                      Be happy, be you
                    </h2>
                  </div>
                </ScrollSection>

                 {/* Section 8: Tunnel Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffffff' }}>
                      Love you ❤️
                    </h2>
                  </div>
                </ScrollSection>

                 {/* Section 9: Grid Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffa8e4' }}>
                      Every Moment Counts
                    </h2>
                  </div>
                </ScrollSection>

                {/* Section 10: Kaleidoscope Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffeb3b' }}>
                      Let spend our time explore
                    </h2>
                  </div>
                </ScrollSection>

                 {/* Section 11: Cone Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#f6ad55' }}>
                      Growing Love
                    </h2>
                  </div>
                </ScrollSection>

                 {/* Section 12: Film Strip Gallery */}
                <ScrollSection>
                  <div
                    style={{ textAlign: 'center', pointerEvents: 'none' }}
                  >
                    <h2 className="cursive" style={{ fontSize: '3rem', color: '#ffa8e4' }}>
                      Os hx
                    </h2>
                  </div>
                </ScrollSection>
              </>
            )}
          </Scroll>
        </ScrollControls>
        <ambientLight intensity={1} />
      </Canvas>
    </div>
  )
}

export default App