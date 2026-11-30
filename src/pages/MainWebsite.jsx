import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import PixelCarousel from '../components/PixelCarousel'
import CharacterBrandMarquee from '../components/CharacterBrandMarquee'
import NeonMarquee from '../components/NeonMarquee'
import Games from '../components/Games'
import Footer from '../components/Footer'
import SocialMenu from '../components/SocialMenu'
import './MainWebsite.css'

const MainWebsite = () => {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return

    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return

    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [hash])

  return (
    <div className="main-website">
      <SocialMenu />
      <Navbar />
      <main>
        <Hero />
        <PixelCarousel />
        <CharacterBrandMarquee />
        <Games />
        <NeonMarquee />
      </main>
      <Footer />
    </div>
  )
}

export default MainWebsite
