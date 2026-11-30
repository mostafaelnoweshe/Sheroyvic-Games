import './NeonMarquee.css'

const MarqueeGroup = () => (
  <div className="neon-marquee-group ">
    <span className="neon-marquee-word">ONLY THE BEST</span>
    <span className="neon-marquee-divider">✦</span>
    <span className="neon-marquee-tagline">PLAY BEYOND LIMITS</span>
    <span className="neon-marquee-divider">✦</span>
  </div>
)

const NeonMarquee = () => (
  <section className="neon-marquee-section " aria-labelledby="neon-marquee-title">
    <h2 className="neon-marquee-sr-only" id="neon-marquee-title">
      Only the best — play beyond limits
    </h2>
    <div className="neon-marquee-topline" aria-hidden="true">
      <span>SHERYOVIC STUDIO</span>
      <span>PIXEL POWERED · 8-BIT</span>
    </div>
    <div className="neon-marquee-window" aria-hidden="true">
      <div className="neon-marquee-track">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </div>
  </section>
)

export default NeonMarquee
