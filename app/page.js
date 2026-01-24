'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import styles from './page.module.css'

const appsData = [
  {
    id: 1,
    name: 'Chunkly',
    tagline: 'Learn in bite-sized chunks',
    icon: '/apps/app-1/icon.png',
    phone: '/apps/app-1/phone-frame.png',
    about: 'Chunkly breaks learning material into daily quizzes. Upload a document (PDF), and it generates questions from the content. Answer a set number each day to build knowledge over time. It tracks your streaks to keep you consistent. The goal is to make large documents manageable by learning in small, regular chunks.'
  },
  {
    id: 2,
    name: 'Leafy',
    tagline: 'Discover nature\'s wellness',
    icon: '/apps/app-2/icon.png',
    phone: '/apps/app-2/phone-frame.png',
    about: 'Leafy is a plant wellness tracker app that lets you scan plants using your phone\'s camera, identifies them with AI, and shows you the authentic health benefits of each plant based on its natural phytochemicals and nutrients. It tracks your daily wellness progress as you discover and log beneficial plants throughout your day.'
  },
  {
    id: 3,
    name: 'BreakChain',
    tagline: 'Freedom through faith',
    icon: '/apps/app-3/icon.png',
    phone: '/apps/app-3/phone-frame.png',
    about: 'BreakChain is a Christian-focused app designed to help users overcome pornography addiction. It guides users through their recovery journey by combining faith-based support with practical tools—offering breathing exercises, biblical reflections, motivational scriptures, and a panic button for moments of temptation. The app tracks abstinence streaks to visualize progress and provides encouragement rooted in Christian teachings, prayer, and scripture to help users find freedom and healing.'
  },
  {
    id: 4,
    name: 'SkinClue',
    tagline: 'Smart skincare analysis',
    icon: '/apps/app-4/icon.png',
    phone: '/apps/app-4/phone-frame.png',
    about: 'SkinClue is a mobile app that analyzes skincare products for your skin. You take photos of your skin and the product labels (front, back, and ingredients list). The app uses AI to compare the product\'s ingredients to your skin profile (type, concerns, goals, allergies) and gives a personalized match score from 0–100. It explains why the product is a good or poor match and flags risky ingredients. The goal is to help you choose products that match your skin and avoid those that could cause irritation or won\'t address your concerns.'
  }
]

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0)
  const mainRef = useRef(null)
  const isProgrammaticScroll = useRef(false)
  const scrollTimeoutRef = useRef(null)
  const wheelTimeoutRef = useRef(null)
  const lastScrollTime = useRef(0)

  // Only for button clicks and ensuring snap
  const scrollToSection = (targetSection) => {
    if (!mainRef.current) return
    
    const sectionHeight = window.innerHeight
    const clampedTarget = Math.max(0, Math.min(targetSection, appsData.length))
    const targetScroll = clampedTarget * sectionHeight
    
    isProgrammaticScroll.current = true
    setCurrentSection(clampedTarget)
    
    mainRef.current.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    })
    
    // Reset flag after scroll completes
    setTimeout(() => {
      isProgrammaticScroll.current = false
    }, 800)
  }

  // Check if device is mobile
  const isMobile = () => {
    return window.innerWidth <= 768 || 'ontouchstart' in window
  }

  // Track scroll position for button state
  const handleScroll = () => {
    if (!mainRef.current || isProgrammaticScroll.current) return
    
    // Throttle scroll events
    const now = Date.now()
    if (now - lastScrollTime.current < 100) return
    lastScrollTime.current = now
    
    const sectionHeight = window.innerHeight
    const scrollPosition = mainRef.current.scrollTop
    const scrollHeight = mainRef.current.scrollHeight
    const clientHeight = mainRef.current.clientHeight
    
    // On mobile, check if we're actually at the bottom
    if (isMobile()) {
      const isAtBottom = scrollHeight - scrollPosition - clientHeight < 100
      const lastSectionIndex = appsData.length // Section 4 (last app)
      const current = isAtBottom ? lastSectionIndex : Math.round(scrollPosition / sectionHeight)
      const clampedCurrent = Math.max(0, Math.min(current, appsData.length))
      
      if (clampedCurrent !== currentSection) {
        setCurrentSection(clampedCurrent)
      }
      return
    }
    
    // Desktop: use section-based calculation
    const current = Math.round(scrollPosition / sectionHeight)
    // Total sections: 1 hero (0) + appsData.length apps (1-4) = 5 sections (0-4)
    // Allow scrolling beyond for footer
    const clampedCurrent = Math.max(0, Math.min(current, appsData.length))
    
    // Update state if section changed
    if (clampedCurrent !== currentSection) {
      setCurrentSection(clampedCurrent)
    }

    // Clear existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current)
    }

     // After scroll ends, ensure we're snapped to the nearest section (desktop only)
     scrollTimeoutRef.current = setTimeout(() => {
       if (!mainRef.current || isProgrammaticScroll.current || isMobile()) return
       
       const currentScroll = mainRef.current.scrollTop
       const nearestSection = Math.round(currentScroll / sectionHeight)
       const clampedNearest = Math.max(0, Math.min(nearestSection, appsData.length))
       const targetScroll = clampedNearest * sectionHeight
       
       // Only snap if we're significantly off from a snap point
       const offset = Math.abs(currentScroll - targetScroll)
       if (offset > 50) {
         isProgrammaticScroll.current = true
         mainRef.current.scrollTo({
           top: targetScroll,
           behavior: 'smooth'
         })
         setCurrentSection(clampedNearest)
         
         setTimeout(() => {
           isProgrammaticScroll.current = false
         }, 500)
       }
     }, 200)
  }

  // Handle wheel events - limit to one section per scroll (desktop only)
  const handleWheel = (e) => {
    if (!mainRef.current || isProgrammaticScroll.current || isMobile()) return
    
    // Clear existing wheel timeout
    if (wheelTimeoutRef.current) {
      clearTimeout(wheelTimeoutRef.current)
    }
    
    const sectionHeight = window.innerHeight
    const currentScroll = mainRef.current.scrollTop
    const current = Math.round(currentScroll / sectionHeight)
    const deltaY = e.deltaY
    
    // Only handle significant scroll movements
    if (Math.abs(deltaY) > 30) {
      let targetSection = current
      
      // Total sections: hero (0) + apps (1-4) = 5 sections (0-4)
      if (deltaY > 0 && current < appsData.length) {
        targetSection = current + 1
      } else if (deltaY < 0 && current > 0) {
        targetSection = current - 1
      }
      
      // Only prevent and snap if moving to a different section
      if (targetSection !== current) {
        e.preventDefault()
        
        // Debounce wheel events
        wheelTimeoutRef.current = setTimeout(() => {
          scrollToSection(targetSection)
        }, 50)
      }
    }
  }

  // Touch handlers for mobile (no snapping - just track position)
  const touchStateRef = useRef({ startY: 0, startTime: 0 })
  
  const handleTouchStart = (e) => {
    // Only used for tracking, no snapping on mobile
  }

  const handleTouchEnd = (e) => {
    // No snapping on mobile - allow natural scroll
  }

  useEffect(() => {
    const mainElement = mainRef.current
    if (mainElement) {
      mainElement.addEventListener('scroll', handleScroll, { passive: true })
      mainElement.addEventListener('wheel', handleWheel, { passive: false })
      mainElement.addEventListener('touchstart', handleTouchStart, { passive: true })
      mainElement.addEventListener('touchend', handleTouchEnd, { passive: true })
      
      return () => {
        mainElement.removeEventListener('scroll', handleScroll)
        mainElement.removeEventListener('wheel', handleWheel)
        mainElement.removeEventListener('touchstart', handleTouchStart)
        mainElement.removeEventListener('touchend', handleTouchEnd)
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }
        if (wheelTimeoutRef.current) {
          clearTimeout(wheelTimeoutRef.current)
        }
      }
    }
  }, [currentSection])

  const scrollToNext = () => {
    // Total sections: hero (0) + apps (1-4) = 5 sections (0-4)
    // Section 4 (appsData.length) is the last app section
    if (currentSection >= appsData.length) {
      // At last section, scroll back to hero
      scrollToSection(0)
    } else {
      // Move to next section
      const nextSection = currentSection + 1
      scrollToSection(nextSection)
    }
  }

  return (
    <main ref={mainRef} className={styles.main}>
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={`${styles.appSection} ${styles.heroSection}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Mobile App Portfolio</h1>
            <p className={styles.heroSubtitle}>Innovative mobile applications designed to solve real-world problems</p>
            <div className={styles.contactInfo}>
              <a href="mailto:awokunlevictor18@gmail.com" className={styles.contactLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                awokunlevictor18@gmail.com
              </a>
              <a href="https://www.github.com/v1ctorrr" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                github.com/v1ctorrr
              </a>
            </div>
            <div className={styles.scrollIndicator}>
              <span>Scroll to explore</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12l-7 7-7-7M5 12l7-7 7 7"/>
              </svg>
            </div>
          </div>
        </section>

        {appsData.map((app) => (
          <section key={app.id} className={styles.appSection}>
            <div className={styles.contentWrapper}>
              <div className={styles.leftColumn}>
                <div className={styles.appIconContainer}>
                  <Image
                    src={app.icon}
                    alt={`${app.name} icon`}
                    width={180}
                    height={180}
                    className={styles.appIcon}
                  />
                </div>
                <div className={styles.aboutSection}>
                  <h2 className={styles.appName}>{app.name}</h2>
                  {app.tagline && (
                    <p className={styles.appTagline}>{app.tagline}</p>
                  )}
                  <p className={styles.appDescription}>{app.about}</p>
                  {app.id === appsData.length && (
                    <p className={styles.attribution}>These phone mockup assets were created with MockUPhone.</p>
                  )}
                </div>
              </div>
              <div className={styles.rightColumn}>
                <div className={styles.phoneWrapper}>
                  <Image
                    src={app.phone}
                    alt={`${app.name} phone screenshot`}
                    fill
                    className={styles.phoneFrameImage}
                    priority={app.id === 1}
                  />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      
      <button 
        className={`${styles.downButton} ${currentSection === appsData.length ? styles.rotateButton : ''}`}
        onClick={scrollToNext}
        aria-label={currentSection === appsData.length ? "Scroll to top" : "Scroll down"}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
        </svg>
      </button>
    </main>
  )
}
