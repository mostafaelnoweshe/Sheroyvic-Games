import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { games } from '../data/games'
import { useLoaderStore } from '../store/loaderStore'
import './Games.css'

const INITIAL_VISIBLE_GAMES = 4
const GAMES_PER_LOAD = 3
const GENRE_ORDER = ['Arcade', 'Puzzle', 'Strategy']

const Games = () => {
  const sectionRef = useRef(null)
  const previousVisibleCount = useRef(INITIAL_VISIBLE_GAMES)
  const navigate = useNavigate()
  const startLoading = useLoaderStore((state) => state.startLoading)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_GAMES)
  const [selectedGenre, setSelectedGenre] = useState('All genres')
  const genres = GENRE_ORDER.filter((genre) =>
    games.some((game) => game.genre === genre),
  )
  const filteredGames = selectedGenre === 'All genres'
    ? games
    : games.filter((game) => game.genre === selectedGenre)
  const visibleGames = filteredGames.slice(0, visibleCount)

  useEffect(() => {
    games.forEach(({ image }) => {
      const cover = new window.Image()
      cover.decoding = 'async'
      cover.fetchPriority = 'low'
      cover.src = image
    })
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let observer
    let entranceTimeline
    const context = gsap.context(() => {
      const heading = section.querySelector('.games-heading')
      const cards = section.querySelectorAll('.game-card')

      gsap.set([heading, ...cards], { autoAlpha: 0, y: 28 })

      const revealGames = () => {
        entranceTimeline = gsap.timeline()
          .to(heading, {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
          })
          .to(cards, {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.14,
            ease: 'power3.out',
          }, '-=0.35')
      }

      if (!('IntersectionObserver' in window)) {
        revealGames()
        return
      }

      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        revealGames()
        observer.disconnect()
      }, { threshold: 0.15 })

      observer.observe(section)
    }, section)

    return () => {
      observer?.disconnect()
      entranceTimeline?.kill()
      context.revert()
    }
  }, [])

  useEffect(() => {
    if (
      visibleCount <= previousVisibleCount.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      previousVisibleCount.current = visibleCount
      return undefined
    }

    const section = sectionRef.current
    if (!section) return undefined

    const newCards = Array.from(section.querySelectorAll('.game-card')).slice(
      previousVisibleCount.current,
      visibleCount,
    )
    previousVisibleCount.current = visibleCount

    const animation = gsap.fromTo(
      newCards,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power3.out',
      },
    )

    return () => {
      animation.progress(1).kill()
    }
  }, [visibleCount])

  const openGame = (event, slug) => {
    event.preventDefault()
    startLoading()
    window.setTimeout(() => navigate(`/games/${slug}`), 3000)
  }

  return (
    <section
      ref={sectionRef}
      className="games-section"
      id="games"
      aria-labelledby="games-title"
    >
      <div className="games-backdrop" aria-hidden="true" />
      <div className="games-container">
        <header className="games-heading">
          <p className="games-eyebrow">
            <span className="games-status-dot" aria-hidden="true" />
            Choose your next level
          </p>
          <h2 className="games-title" id="games-title">Featured Games</h2>
          <p className="games-description">
            A collection of worlds, challenges, and pixel-powered adventures.
          </p>
        </header>

        <div className="games-filter">
          <label htmlFor="games-genre-filter">Filter by genre</label>
          <select
            id="games-genre-filter"
            value={selectedGenre}
            onChange={(event) => {
              setSelectedGenre(event.target.value)
              setVisibleCount(INITIAL_VISIBLE_GAMES)
              previousVisibleCount.current = INITIAL_VISIBLE_GAMES
            }}
          >
            <option value="All genres">All genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>

        <div className="games-grid" id="games-grid">
          {visibleGames.map((game, index) => (
            <article className="game-card" key={game.slug}>
              <Link
                className="game-card-link"
                to={`/games/${game.slug}`}
                aria-label={`Open ${game.title}`}
                onClick={(event) => openGame(event, game.slug)}
              >
                <div className="game-card-image">
                  <img
                    src={game.image}
                    alt={game.imageAlt}
                    loading="eager"
                    decoding="async"
                  />
                  <span className="game-card-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="game-card-content">
                  <p className="game-card-genre">{game.genre}</p>
                  <h3 className="game-card-title">{game.title}</h3>
                  <span className="game-card-prompt" aria-hidden="true">
                    <span>GAME FILE</span>
                    <span>8-BIT</span>
                  </span>
                </div>
              </Link>
              <div className="game-card-action">
                <button
                  type="button"
                  className="game-card-play"
                  aria-label={`Play ${game.title}`}
                  onClick={(event) => openGame(event, game.slug)}
                >
                  <span>Play now</span>
                  <span aria-hidden="true">▶</span>
                </button>
              </div>
            </article>
          ))}
        </div>
        {visibleCount < filteredGames.length && (
          <button
            className="games-show-more"
            type="button"
            aria-controls="games-grid"
            onClick={() => {
              setVisibleCount((count) => Math.min(count + GAMES_PER_LOAD, filteredGames.length))
            }}
          >
            <span>Show more</span>
            <span aria-hidden="true">↓</span>
          </button>
        )}
      </div>
    </section>
  )
}

export default Games
