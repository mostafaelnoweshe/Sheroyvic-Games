import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './FuturePlans.css'

const directions = [
  {
    number: '01',
    label: 'MAKE & PUBLISH',
    title: 'More games. More worlds.',
    description:
      'Create new games of our own, keep improving the ones already here, and explore bringing selected games from other creators to players.',
    tags: ['Original games', 'New releases', 'A growing library'],
    icon: '▣',
  },
  {
    number: '02',
    label: 'COVER THE SCENE',
    title: 'Gaming, beyond the screen.',
    description:
      'Grow this site into a place for gaming news, notable releases, industry updates, and stories from the games people are playing around the world.',
    tags: ['Gaming news', 'Industry stories', 'Global releases'],
    icon: '◉',
  },
  {
    number: '03',
    label: 'BRING PEOPLE TOGETHER',
    title: 'A home for the gaming community.',
    description:
      'Make room for players, creators, and studios to discover each other through community features, collaborations, and carefully chosen promotions.',
    tags: ['Players & creators', 'Partnerships', 'Relevant ads'],
    icon: '⌘',
  },
]

const FuturePlans = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="roadmap-page">
      <Navbar />
      <main>
        <section className="roadmap-hero" aria-labelledby="roadmap-title">
          <div className="roadmap-hero-grid" aria-hidden="true" />
          <div className="roadmap-hero-orbit roadmap-hero-orbit-one" aria-hidden="true" />
          <div className="roadmap-hero-orbit roadmap-hero-orbit-two" aria-hidden="true" />
          <div className="roadmap-hero-content">
            <p className="roadmap-eyebrow">
              <span className="roadmap-live-dot" aria-hidden="true" />
              SHERYOVIC // WHAT'S NEXT
            </p>
            <h1 id="roadmap-title">
              The next level
              <span> is bigger than games.</span>
            </h1>
            <p className="roadmap-intro">
              We started by making games you can play. Now we’re exploring what
              comes next: more worlds to discover, more stories to follow, and
              one place for everything we love about gaming.
            </p>
            <div className="roadmap-hero-actions">
              <Link className="roadmap-button roadmap-button-primary" to="/main#games">
                Play what’s here <span aria-hidden="true">↗</span>
              </Link>
              <a className="roadmap-text-link" href="#our-direction">
                See where we’re headed <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="roadmap-hero-footnote">
              <span>THE VISION</span>
              <span aria-hidden="true">/</span>
              <span>BUILT ONE STEP AT A TIME</span>
            </div>
          </div>
          <div className="roadmap-side-label" aria-hidden="true">FUTURE BUILD // 001</div>
        </section>

        <section className="roadmap-directions" id="our-direction" aria-labelledby="directions-title">
          <div className="roadmap-section-heading">
            <div>
              <p className="roadmap-section-kicker">OUR DIRECTION</p>
              <h2 id="directions-title">A bigger playground.</h2>
            </div>
            <p>
              Not just a library of games—a growing destination for the people,
              ideas, and worlds around them.
            </p>
          </div>

          <div className="roadmap-cards">
            {directions.map((direction) => (
              <article
                className="roadmap-card"
                key={direction.number}
              >
                <div className="roadmap-card-top">
                  <span className="roadmap-card-number">{direction.number}</span>
                  <span className="roadmap-card-icon" aria-hidden="true">{direction.icon}</span>
                </div>
                <p className="roadmap-card-label">{direction.label}</p>
                <h3>{direction.title}</h3>
                <p className="roadmap-card-description">{direction.description}</p>
                <ul className="roadmap-card-tags" aria-label={`${direction.label} focus areas`}>
                  {direction.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="roadmap-note" aria-label="A note about our plans">
          <span className="roadmap-note-mark" aria-hidden="true">✳</span>
          <p>
            These are the directions we’re exploring—not a list of launch dates.
            We’ll build thoughtfully, share progress, and let the project grow
            one good release at a time.
          </p>
          <span className="roadmap-note-status">VISION IN PROGRESS</span>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default FuturePlans
