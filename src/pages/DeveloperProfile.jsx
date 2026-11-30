import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import developerPortrait from '../assets/WhatsApp_Image_2026-11-30_at_3.22.48_PM-removebg-preview.png'
import { games } from '../data/games'
import './DeveloperProfile.css'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/mostafaelnoweshe', icon: 'fa-github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/', icon: 'fa-linkedin-in' },
  { label: 'Instagram', href: 'https://www.instagram.com/soy_sheryo/', icon: 'fa-instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/MG.SHEYO', icon: 'fa-facebook-f' },
  { label: 'X', href: 'https://x.com/mostafagenede', icon: 'fa-twitter' },
]

const featuredGames = games.filter(({ slug }) =>
  ['neon-space-shooter', 'neon-chess', 'neon-snake'].includes(slug),
)
const genreCount = new Set(games.map(({ genre }) => genre)).size

const DeveloperProfile = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="developer-page">
      <Navbar />
      <main>
        <section className="developer-hero" aria-labelledby="developer-title">
          <div className="developer-hero-grid" aria-hidden="true" />
          <div className="developer-hero-inner">
            <div className="developer-intro">
              <p className="developer-eyebrow">
                <span className="developer-status-dot" aria-hidden="true" />
                MOSTAFA EL NOWISHI // Front-End Developer
              </p>
              <h1 id="developer-title">
                I build games
                <span>and the worlds around them.</span>
              </h1>
              <p className="developer-summary">
                I’m a developer creating playful browser games and interactive
                web experiences. Sheryovic is where I bring together game
                development, web design, and a love for retro-inspired worlds.
              </p>
              <div className="developer-hero-actions">
                <Link className="developer-button" to="/main#games">
                  Explore my games <span aria-hidden="true">↗</span>
                </Link>
                <a
                  className="developer-contact-link"
                  href="https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
              <nav className="developer-social-links" aria-label="Social media profiles">
                {socialLinks.map(({ label, href, icon }) => (
                  <a
                    key={label}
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
              <div className="developer-stats" aria-label="Project statistics">
                <p><strong>{games.length}</strong><span>PLAYABLE GAMES</span></p>
                <p><strong>{genreCount}</strong><span>GAME GENRES</span></p>
              </div>
            </div>
            <div className="developer-portrait-wrap">
              <div className="developer-portrait-frame">
                <div className="developer-portrait-grid" aria-hidden="true" />
                <img
                  className="developer-portrait"
                  src={developerPortrait}
                  alt="Pixel art portrait of Mostafa El Nowishi"
                  fetchPriority="high"
                />
                <span className="developer-portrait-corner developer-portrait-corner-top" aria-hidden="true" />
                <span className="developer-portrait-corner developer-portrait-corner-bottom" aria-hidden="true" />
              </div>
              <p className="developer-portrait-caption">
                <span className="developer-status-dot" aria-hidden="true" />
                BUILDING SHERYOVIC // GAME &amp; WEB
              </p>
            </div>
          </div>
        </section>

        <section className="developer-about" aria-labelledby="developer-about-title">
          <div className="developer-section-heading">
            <p className="developer-section-kicker">A LITTLE ABOUT MY WORK</p>
            <h2 id="developer-about-title">Small details. Playable ideas.</h2>
            <p>
              I enjoy turning simple ideas into experiences you can jump into:
              games with clear goals, responsive controls, and a visual style
              that makes every screen feel like part of the same world.
            </p>
          </div>
          <div className="developer-focus-grid">
            <article className="developer-focus-card">
              <span className="developer-focus-index">01 / PLAY</span>
              <span className="developer-focus-icon" aria-hidden="true">▣</span>
              <h3>Browser games</h3>
              <p>Arcade, puzzle, and strategy games built to be easy to start and fun to replay.</p>
            </article>
            <article className="developer-focus-card">
              <span className="developer-focus-index">02 / DESIGN</span>
              <span className="developer-focus-icon" aria-hidden="true">◈</span>
              <h3>Interactive web</h3>
              <p>Responsive interfaces that connect the games, the visuals, and the player experience.</p>
            </article>
            <article className="developer-focus-card">
              <span className="developer-focus-index">03 / MOTION</span>
              <span className="developer-focus-icon" aria-hidden="true">⌁</span>
              <h3>Motion &amp; atmosphere</h3>
              <p>Pixel-inspired details and purposeful animation that give each page its own energy.</p>
            </article>
          </div>
        </section>

        <section className="developer-toolkit" aria-labelledby="developer-toolkit-title">
          <div>
            <p className="developer-section-kicker">THE CURRENT TOOLKIT</p>
            <h2 id="developer-toolkit-title">Tools behind this project.</h2>
          </div>
          <ul className="developer-tool-list" aria-label="Technologies used on this website">
            {['React', 'JavaScript', 'CSS', 'GSAP', 'Framer Motion'].map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>

        <section className="developer-projects" aria-labelledby="developer-projects-title">
          <div className="developer-projects-heading">
            <div>
              <p className="developer-section-kicker">MADE TO BE PLAYED</p>
              <h2 id="developer-projects-title">A few worlds I’ve built.</h2>
            </div>
            <Link to="/main#games" className="developer-all-projects">
              View all games <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="developer-project-grid">
            {featuredGames.map((game, index) => (
              <Link className="developer-project-card" to={`/games/${game.slug}`} key={game.slug}>
                <div className="developer-project-image">
                  <img src={game.image} alt={game.imageAlt} loading="lazy" />
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="developer-project-copy">
                  <p>{game.genre}</p>
                  <h3>{game.title}</h3>
                  <span aria-hidden="true">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="developer-contact" aria-labelledby="developer-contact-title">
          <p className="developer-section-kicker">HAVE AN IDEA?</p>
          <h2 id="developer-contact-title">Let’s make something people love to play.</h2>
          <a
            href="https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/"
            target="_blank"
            rel="noreferrer"
          >
            Let’s connect <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default DeveloperProfile
