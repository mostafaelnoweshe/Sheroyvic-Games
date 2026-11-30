import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './SocialMenu.css'

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/MG.SHEYO', icon: 'fa-facebook-f' },
  { label: 'X', href: 'https://x.com/mostafagenede', icon: 'fa-twitter' },
  { label: 'Instagram', href: 'https://www.instagram.com/soy_sheryo/', icon: 'fa-instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/', icon: 'fa-linkedin-in' },
  { label: 'GitHub', href: 'https://github.com/mostafaelnoweshe', icon: 'fa-github' },
]

const SocialMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const isScrolledRef = useRef(false)
  const airplaneSoundRef = useRef(null)
  const scrollTweenRef = useRef(null)

  useEffect(() => {
    const airplaneSound = new Audio('/Sound/kakaist-airplane-sfx-326783.mp3')
    airplaneSound.preload = 'auto'
    airplaneSound.load()
    airplaneSoundRef.current = airplaneSound

    return () => {
      scrollTweenRef.current?.kill()
      scrollTweenRef.current = null
      airplaneSound.pause()
      airplaneSoundRef.current = null
    }
  }, [])

  useEffect(() => {
    const updateScrollState = () => {
      const scrolled = window.scrollY > 240
      if (scrolled === isScrolledRef.current) return

      isScrolledRef.current = scrolled
      setIsScrolled(scrolled)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const handleBackToTop = () => {
    const startY = window.scrollY
    if (startY === 0) return

    const startScroll = () => {
      scrollTweenRef.current?.kill()
      const progress = { value: 0 }
      const soundDuration = airplaneSoundRef.current?.duration
      const duration = Number.isFinite(soundDuration) && soundDuration > 0
        ? soundDuration
        : 1.5

      scrollTweenRef.current = gsap.to(progress, {
        value: 1,
        duration,
        ease: 'sine.inOut',
        onUpdate: () => window.scrollTo(0, startY * (1 - progress.value)),
        onComplete: () => {
          window.scrollTo(0, 0)
          scrollTweenRef.current = null
        },
      })
    }

    const airplaneSound = airplaneSoundRef.current
    if (!airplaneSound) {
      startScroll()
      return
    }

    airplaneSound.currentTime = 0
    const playback = airplaneSound.play()
    if (playback) {
      playback.then(startScroll).catch((error) => {
        console.error('Airplane sound play failed:', error)
        startScroll()
      })
    } else {
      startScroll()
    }
  }

  return (
    <div className="social-menu">
      <nav
        id="social-menu-panel"
        className="social-menu-panel"
        aria-label="Social media links"
        hidden={!isOpen}
      >
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            className="social-menu-link"
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
          >
            <i className={`fab ${icon}`} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <button
        className="social-menu-toggle"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close social media menu' : 'Open social media menu'}
        aria-expanded={isOpen}
        aria-controls="social-menu-panel"
      >
        <i className={`fas ${isOpen ? 'fa-xmark' : 'fa-share-nodes'}`} aria-hidden="true" />
      </button>
      {isScrolled && (
        <button
          className="social-menu-top"
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          <i className="fas fa-arrow-up" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default SocialMenu
