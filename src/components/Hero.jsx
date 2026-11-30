import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import './Hero.css'

const Hero = () => {
  const heroRef = useRef(null)

  useEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const intro = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })

      intro
        .from('.hero-portal', {
          scale: 0.7,
          opacity: 0,
          duration: 0.9,
          ease: 'back.out(1.7)',
        })
        .from('.hero-kicker', { y: 16, opacity: 0, duration: 0.45 }, '-=0.4')
        .from('.hero-title-intro', { y: 18, opacity: 0, duration: 0.5 }, '-=0.2')
        .from(
          '.hero-title-letter',
          {
            y: 72,
            rotateX: -90,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            transformOrigin: '50% 100%',
          },
          '-=0.2',
        )
        .from(
          ['.hero-description', '.hero-buttons', '.hero-tags'],
          { y: 18, opacity: 0, duration: 0.55, stagger: 0.14 },
          '-=0.15',
        )
        .from('.hero-edge-label', { opacity: 0, duration: 0.5 }, '-=0.2')

      const pixelLoop = gsap.to('.hero-title-letter', {
        paused: true,
        y: -8,
        scale: 1.08,
        rotateZ: 2,
        duration: 0.65,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.12, from: 'center' },
      })

      intro.call(() => pixelLoop.play(), null, '+=0.15')

      gsap.to('.hero-orbit-outer', {
        rotation: 360,
        duration: 28,
        ease: 'none',
        repeat: -1,
      })

      gsap.to('.hero-orbit-inner', {
        rotation: -360,
        duration: 20,
        ease: 'none',
        repeat: -1,
      })

      gsap.to('.hero-pixel', {
        x: () => gsap.utils.random(-10, 10),
        y: () => gsap.utils.random(-12, 12),
        duration: 1.8,
        ease: 'sine.inOut',
        repeat: -1,
        repeatRefresh: true,
        yoyo: true,
        stagger: 0.16,
      })

      gsap.to('.hero-portal-core', {
        scale: 1.12,
        rotate: 45,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to('.hero-portal-scan', {
        yPercent: 170,
        duration: 2.8,
        ease: 'none',
        repeat: -1,
        repeatDelay: 0.8,
      })
    }, heroRef)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-portal" aria-hidden="true">
          <div className="hero-orbit hero-orbit-outer" />
          <div className="hero-orbit hero-orbit-inner" />
          <div className="hero-portal-core">
            <span>✦</span>
          </div>
          <span className="hero-pixel hero-pixel-one" />
          <span className="hero-pixel hero-pixel-two" />
          <span className="hero-pixel hero-pixel-three" />
          <span className="hero-portal-scan" />
          <span className="hero-portal-label hero-portal-label-left">LVL. 01</span>
          <span className="hero-portal-label hero-portal-label-right">WORLD SELECT</span>
        </div>

        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-status-dot" aria-hidden="true" />
            Independent game creator
          </p>

          <h3 className="hero-title home-title  " id="hero-title" aria-label="Enter my pixel">
            <p className="hero-title-intro " aria-hidden="true">Retro & 8-Bit Style</p>
            <span className="hero-title-word " aria-hidden="true">
              {Array.from('Games').map((letter, index) => (
                <span className="hero-title-letter " key={`${letter}-${index}`}>
                  {letter}
                </span>
              ))}
            </span>
          </h3>

          <p className="hero-description">
            A little corner of the internet for games, experiments, and
            digital worlds. Built one pixel at a time.
          </p>

          <div className="hero-buttons">
            <Link className="hero-button hero-button-primary" to="/main#games">
              <span>Explore the games</span>
              <span className="hero-button-arrow" aria-hidden="true">→</span>
            </Link>
            <a
              className="hero-button hero-button-secondary"
              href="https://github.com/mostafaelnoweshe"
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub
              <span className="hero-button-arrow" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-tags" role="list" aria-label="Interests">
            <span role="listitem">Pixel art</span>
            <span role="listitem">Games</span>
            <span role="listitem">Creative code</span>
          </div>
        </div>
      </div>

      <div className="hero-edge-label">
        <span className="hero-edge-brand">SHERYOVIC STUDIO</span>
      </div>
    </section>
  )
}

export default Hero
