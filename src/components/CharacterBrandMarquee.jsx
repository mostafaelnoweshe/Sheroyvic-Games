import dragon from '../assets/eba3ccee47154ea09d9ae645f1957b56.gif'
import gameBuddy from '../assets/cd6d4d9bc747cbf4ea72aeb06b1f2eb8.gif'
import pixelProfessor from '../assets/c612c7cf194c00fdc250cebf0a625bb6.gif'
import arcadeRanger from '../assets/a9d978063d58cd8aea689e8dbb884bf8.gif'
import greenRunner from '../assets/494717317adbf7ce15dd09223f31a9dc.gif'
import sonic from '../assets/e632b6072cae132e310e76f9811d9922.gif'
import desertScout from '../assets/2b20bbb6f6f384d6a1e970d988b60047.gif'
import pixelZombie from '../assets/10d01a7b55b7d75fbea163645bed8a2d.gif'
import darkKnight from '../assets/0b961f88452fa7d27ce72c4eccd8c51b.gif'
import './CharacterBrandMarquee.css'

const characters = [
  {
    image: dragon,
    alt: 'Animated pixel-art dragon',
  },
  {
    image: gameBuddy,
    alt: 'Animated pixel-art handheld game character',
  },
  {
    image: pixelProfessor,
    alt: 'Animated pixel-art professor',
  },
  {
    image: arcadeRanger,
    alt: 'Animated pixel-art soldier',
  },
  {
    image: greenRunner,
    alt: 'Animated pixel-art adventurer',
  },
  {
    image: sonic,
    alt: 'Animated pixel-art blue hedgehog',
  },
  {
    image: desertScout,
    alt: 'Animated pixel-art cowboy',
  },
  {
    image: pixelZombie,
    alt: 'Animated pixel-art zombie',
  },
  {
    image: darkKnight,
    alt: 'Animated pixel-art armored warrior',
  },
]

const gameBrands = [
  { name: 'Nintendo', image: '/game-logos/nintendo.svg' },
  { name: 'Xbox', image: '/game-logos/xbox.svg' },
  { name: 'Capcom', image: '/game-logos/capcom.svg' },
  { name: 'PlayStation', image: '/game-logos/playstation.svg' },
  { name: 'Sega', image: '/game-logos/sega.svg' },
  { name: 'Atari', image: '/game-logos/atari.svg' },
  { name: 'Steam', image: '/game-logos/steam.svg' },
  { name: 'Konami', image: '/game-logos/konami.svg' },
]

const CharacterGroup = ({ decorative = false }) => (
  <div
    className="character-brand-marquee-group"
    aria-hidden={decorative ? 'true' : undefined}
  >
    {characters.map((character) => (
      <img
        className="character-brand-marquee-sprite"
        key={character.image}
        src={character.image}
        alt={decorative ? '' : character.alt}
        loading={decorative ? 'lazy' : 'eager'}
      />
    ))}
  </div>
)

const BrandGroup = ({ decorative = false }) => (
  <div
    className="character-brand-marquee-group character-brand-marquee-brand-group"
    aria-hidden={decorative ? 'true' : undefined}
  >
    {gameBrands.map((brand) => (
      <span className="character-brand-marquee-brand-card" key={brand.image}>
        <img
          className="character-brand-marquee-brand"
          src={brand.image}
          alt={decorative ? '' : `${brand.name} logo`}
          loading={decorative ? 'lazy' : 'eager'}
        />
      </span>
    ))}
  </div>
)

const CharacterBrandMarquee = () => (
  <section
    className="character-brand-marquee"
    aria-labelledby="character-brand-marquee-title"
  >
    <h2 className="character-brand-marquee-sr-only" id="character-brand-marquee-title">
      Animated pixel characters and game companies
    </h2>

    <div className="character-brand-marquee-heading" aria-hidden="true">
      <span>01 / PIXEL CHARACTERS</span>
      <span>ANIMATED WORLDS</span>
    </div>
    <div className="character-brand-marquee-window" aria-hidden="true">
      <div className="character-brand-marquee-track">
        <CharacterGroup />
        <CharacterGroup decorative />
      </div>
    </div>

    <div className="character-brand-marquee-heading" aria-hidden="true">
      <span>02 / GAME LEGENDS</span>
      <span>STUDIOS &amp; PLATFORMS</span>
    </div>
    <div
      className="character-brand-marquee-window character-brand-marquee-brand-window"
      aria-hidden="true"
    >
      <div className="character-brand-marquee-track character-brand-marquee-track-reverse">
        <BrandGroup />
        <BrandGroup decorative />
      </div>
    </div>
  </section>
)

export default CharacterBrandMarquee
