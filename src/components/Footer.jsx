import { Link } from 'react-router-dom'
import footerArtwork from '../assets/d6b142d04c2ff9cc43616cedcc785a62.jpg'
import developerPortrait from '../assets/WhatsApp_Image_2026-11-30_at_3.22.48_PM-removebg-preview.png'
import './Footer.css'

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/MG.SHEYO', icon: 'fa-facebook-f' },
  { label: 'X', href: 'https://x.com/mostafagenede', icon: 'fa-twitter' },
  { label: 'Instagram', href: 'https://www.instagram.com/soy_sheryo/', icon: 'fa-instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/', icon: 'fa-linkedin-in' },
  { label: 'GitHub', href: 'https://github.com/mostafaelnoweshe', icon: 'fa-github' },
]

const Footer = () => {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="site-footer-artwork" aria-hidden="true">
        <img src={footerArtwork} alt="" loading="lazy" />
      </div>
      <div className="site-footer-inner">
        <section className="site-footer-callout" aria-labelledby="footer-callout-title">
          <div>
            <p className="site-footer-eyebrow">
              <span className="site-footer-status-dot" aria-hidden="true" />
              Sheryovic // Arcade system
            </p>
            <h2 id="footer-callout-title">
              Ready for the <span>next level?</span>
            </h2>
          </div>
          <Link className="site-footer-cta" to="/main#games">
            Explore games <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <div className="site-footer-divider" aria-hidden="true" />

        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <Link className="site-footer-logo" to="/main" aria-label="Sheryovic Games home">
              <img className="site-footer-logo-icon" src={developerPortrait} alt="" />
              <span>SHERYOVIC<span className="site-footer-logo-sub">GAMES</span></span>
            </Link>
          </div>

          <nav className="site-footer-links" aria-label="Footer navigation">
            <h3>Explore</h3>
            <Link to="/main">Home base</Link>
            <Link to="/main#games">Game library</Link>
            <Link to="/developer">About the developer</Link>
            <Link to="/">Launch screen</Link>
          </nav>

          <div className="site-footer-community">
            <h3>Stay connected</h3>
            <div className="site-footer-socials">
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
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} Sheryovic Games.</p>
          <span className="site-footer-bottom-status">
            <span className="site-footer-status-dot" aria-hidden="true" />
            PRESS START TO PLAY
          </span>
          <button type="button" onClick={scrollToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
