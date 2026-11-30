import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './PixelCarousel.css'

const slides = [
  {
    image: '/pixel-jeff-mario.gif',
    alt: 'Animated pixel-art arcade scene with familiar platform-game characters',
    title: 'PIXEL ARCADE',
    description: 'A little nostalgia, one animated pixel at a time.',
    world: 'WORLD 01',
  },
  {
    image: '/175a9849602a75a572500f5bb49672ec.gif',
    alt: 'Animated pixel-art character exploring a futuristic computer room',
    title: 'AFTER HOURS',
    description: 'A quiet moment inside a world that never stands still.',
    world: 'WORLD 02',
  },
  {
    image: '/0d6710e678aed18029201c49851bd334.gif',
    alt: 'Animated pixel-art astronaut resting in a mysterious night landscape',
    title: 'LOST SIGNAL',
    description: 'Somewhere between the stars and the next adventure.',
    world: 'WORLD 03',
  },
]

const PixelCarousel = () => {
  const stageRef = useRef(null)
  const preloadedImagesRef = useRef(new Map())
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const activeSlide = slides[activeIndex]

  useEffect(() => {
    const nextSlide = slides[(activeIndex + 1) % slides.length]
    if (preloadedImagesRef.current.has(nextSlide.image)) return

    const image = new window.Image()
    image.decoding = 'async'
    image.fetchPriority = 'low'
    image.src = nextSlide.image
    preloadedImagesRef.current.set(nextSlide.image, image)
  }, [activeIndex])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      timeline
        .fromTo(
          '.pixel-carousel-image',
          {
            clipPath: 'inset(0 100% 0 0)',
            scale: 1.12,
            filter: 'brightness(1.7)',
          },
          {
            clipPath: 'inset(0 0% 0 0)',
            scale: 1,
            filter: 'brightness(1)',
            duration: 0.85,
            ease: 'steps(8)',
          },
        )
        .fromTo(
          '.pixel-carousel-world',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35 },
          '-=0.3',
        )
        .from(
          '.pixel-carousel-title-letter',
          {
            y: 42,
            rotateX: -90,
            opacity: 0,
            duration: 0.55,
            stagger: { each: 0.045, from: 'center' },
            transformOrigin: '50% 100%',
          },
          '-=0.12',
        )
        .fromTo(
          '.pixel-carousel-description',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4 },
          '-=0.2',
        )
        .fromTo(
          '.pixel-carousel-scanline',
          { yPercent: -100, opacity: 0.8 },
          { yPercent: 450, opacity: 0, duration: 0.9, ease: 'none' },
          '-=0.7',
        )
        .fromTo(
          '.pixel-carousel-controls',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35 },
          '-=0.6',
        )
    }, stage)

    return () => context.revert()
  }, [activeIndex])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePlaybackPreference = (event) => setIsPlaying(!event.matches)

    motionPreference.addEventListener('change', updatePlaybackPreference)
    return () => motionPreference.removeEventListener('change', updatePlaybackPreference)
  }, [])

  useEffect(() => {
    if (!isPlaying) return undefined

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length)
    }, 6500)

    return () => window.clearInterval(intervalId)
  }, [isPlaying])

  const showSlide = (direction) => {
    setActiveIndex((index) => (index + direction + slides.length) % slides.length)
  }

  const moveImageWithPointer = (event) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5

    gsap.to(event.currentTarget.querySelector('.pixel-carousel-image'), {
      x: -offsetX * 12,
      y: -offsetY * 8,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const resetImagePosition = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.to(event.currentTarget.querySelector('.pixel-carousel-image'), {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  return (
    <section className="pixel-carousel-section" aria-label="Animated pixel worlds">
      <div className="pixel-carousel-heading">
        <p className="pixel-carousel-kicker">
          <span aria-hidden="true" />
          A little pixel motion
        </p>
        <h2>Worlds in motion</h2>
      </div>

      <div className="pixel-carousel">
        <div
          className="pixel-carousel-stage"
          ref={stageRef}
          onPointerMove={moveImageWithPointer}
          onPointerLeave={resetImagePosition}
        >
          <img
            key={activeSlide.image}
            className="pixel-carousel-image"
            src={activeSlide.image}
            alt={activeSlide.alt}
            loading="eager"
            decoding="async"
          />
          <div className="pixel-carousel-shade" aria-hidden="true" />
          <span className="pixel-carousel-scanline" aria-hidden="true" />

          <div className="pixel-carousel-copy" key={activeSlide.title}>
            <p className="pixel-carousel-world">{activeSlide.world}</p>
            <h3 aria-label={activeSlide.title}>
              {Array.from(activeSlide.title).map((letter, index) => (
                <span
                  className="pixel-carousel-title-letter"
                  key={`${letter}-${index}`}
                  aria-hidden="true"
                >
                  {letter === ' ' ? '\u00a0' : letter}
                </span>
              ))}
            </h3>
            <p className="pixel-carousel-description">{activeSlide.description}</p>
          </div>

          <div className="pixel-carousel-controls" aria-label="Carousel controls">
            <button
              type="button"
              onClick={() => showSlide(-1)}
              aria-label="Previous world"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((playing) => !playing)}
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
            </button>
            <button
              type="button"
              onClick={() => showSlide(1)}
              aria-label="Next world"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="pixel-carousel-footer">
          <span>{activeSlide.world}</span>
          <div className="pixel-carousel-indicators" aria-label="Choose a world">
            {slides.map((slide, index) => (
              <button
                key={slide.world}
                type="button"
                className={index === activeIndex ? 'is-active' : ''}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${slide.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
          <span>{String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  )
}

export default PixelCarousel
