'use client'

import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import styles from './page.module.css'

const appsData = [
  {
    id: 1,
    name: 'Chunkly',
    icon: '/apps/app-1/icon.png',
    phone: '/apps/app-1/phone-frame.png',
    about: 'Chunkly breaks learning material into daily quizzes. Upload a document (PDF), and it generates questions from the content. Answer a set number each day to build knowledge over time. It tracks your streaks to keep you consistent. The goal is to make large documents manageable by learning in small, regular chunks.'
  },
  {
    id: 2,
    name: 'Leafy',
    icon: '/apps/app-2/icon.png',
    phone: '/apps/app-2/phone-frame.png',
    about: 'Leafy is a plant wellness tracker app that lets you scan plants using your phone\'s camera, identifies them with AI, and shows you the authentic health benefits of each plant based on its natural phytochemicals and nutrients. It tracks your daily wellness progress as you discover and log beneficial plants throughout your day.'
  },
  {
    id: 3,
    name: 'BreakChain',
    icon: '/apps/app-3/icon.png',
    phone: '/apps/app-3/phone-frame.png',
    about: 'BreakChain is a Christian-focused app designed to help users overcome pornography addiction. It guides users through their recovery journey by combining faith-based support with practical tools—offering breathing exercises, biblical reflections, motivational scriptures, and a panic button for moments of temptation. The app tracks abstinence streaks to visualize progress and provides encouragement rooted in Christian teachings, prayer, and scripture to help users find freedom and healing.'
  },
  {
    id: 4,
    name: 'BreakChain',
    icon: '/apps/app-4/icon.png',
    phone: '/apps/app-4/phone-frame.png',
    about: 'BreakChain is a Christian-focused app designed to help users overcome pornography addiction. It guides users through their recovery journey by combining faith-based support with practical tools—offering breathing exercises, biblical reflections, motivational scriptures, and a panic button for moments of temptation. The app tracks abstinence streaks to provide encouragement rooted in Christian teachings, prayer, and scripture to help users find freedom and healing.'
  }
]

export default function Home() {
  const [currentSection, setCurrentSection] = useState(0)
  const mainRef = useRef(null)

  const handleScroll = () => {
    if (!mainRef.current) return
    const sectionHeight = window.innerHeight
    const scrollPosition = mainRef.current.scrollTop
    const current = Math.round(scrollPosition / sectionHeight)
    setCurrentSection(current)
  }

  useEffect(() => {
    const mainElement = mainRef.current
    if (mainElement) {
      mainElement.addEventListener('scroll', handleScroll)
      return () => mainElement.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToNext = () => {
    if (!mainRef.current) return
    const nextSection = currentSection + 1
    
    // Check if we are at the last app section (index 3)
    if (nextSection < appsData.length) {
      mainRef.current.scrollTo({
        top: nextSection * window.innerHeight,
        behavior: 'smooth'
      })
    } else {
      // If at the end, scroll back to top
      mainRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }

  return (
    <main ref={mainRef} className={styles.main}>
      <div className={styles.container}>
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
                  <p className={styles.appDescription}>{app.about}</p>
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
        className={`${styles.downButton} ${currentSection === appsData.length - 1 ? styles.rotateButton : ''}`}
        onClick={scrollToNext}
        aria-label={currentSection === appsData.length - 1 ? "Scroll to top" : "Scroll down"}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
        </svg>
      </button>

      <footer className={styles.footer}>
        <p>These phone mockup assets were created with MockUPhone.</p>
      </footer>
    </main>
  )
}
