import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Navbar.css'

const MotionLink = motion(Link)

const Navbar = () => {
  const { pathname } = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <MotionLink
          to="/"
          className="navbar-brand"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.35 }}
        >
          <span className="navbar-logo home-title">Sheryovic</span>
        </MotionLink>

        <button
          className={`navbar-menu-toggle${isMenuOpen ? ' navbar-menu-toggle-open' : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="navbar-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`navbar-actions${isMenuOpen ? ' navbar-actions-open' : ''}`}
          id="navbar-menu"
        >
          <div className="navbar-links">
            <MotionLink
              to="/"
              className="navbar-link"
              onClick={closeMenu}
              aria-current={pathname === '/' ? 'page' : undefined}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Home
            </MotionLink>
            <MotionLink
              to="/main"
              className="navbar-link"
              onClick={closeMenu}
              aria-current={pathname === '/main' ? 'page' : undefined}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3, delay: 0.18 }}
            >
              Main
            </MotionLink>
            <MotionLink
              to="/roadmap"
              className="navbar-link"
              onClick={closeMenu}
              aria-current={pathname === '/roadmap' ? 'page' : undefined}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3, delay: 0.24 }}
            >
              Roadmap
            </MotionLink>
            <MotionLink
              to="/developer"
              className="navbar-link"
              onClick={closeMenu}
              aria-current={pathname === '/developer' ? 'page' : undefined}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              Developer
            </MotionLink>
          </div>

          <motion.a
            className="navbar-cta"
            href="https://github.com/mostafaelnoweshe"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.35, delay: 0.2 }}
          >
            <span>GitHub</span>
            <span className="navbar-cta-arrow" aria-hidden="true">↗</span>
          </motion.a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
