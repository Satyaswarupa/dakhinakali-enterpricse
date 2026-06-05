'use client'
import { useState, useEffect, useRef } from 'react'

const WORDS = ['Furniture', 'Electronics', 'Home Decor', 'Appliances', 'Comfort']

const heroCards = [
  { icon: '🛋️', name: 'Premium Sofas',   sub: 'Leather & Fabric', bg: 'linear-gradient(135deg,#3D1F00,#7A3B00)', badge: 'New' },
  { icon: '❄️', name: '1.5 Ton Split AC', sub: '5-Star Rated',     bg: 'linear-gradient(135deg,#001F3D,#003D7A)', badge: 'Hot' },
  { icon: '📺', name: '55" 4K Smart TV',  sub: 'Android TV',       bg: 'linear-gradient(135deg,#1A003D,#3D0070)', badge: 'Popular' },
  { icon: '🛏️', name: 'King Size Bed',    sub: 'Teak Wood',        bg: 'linear-gradient(135deg,#1A1A00,#3D3D00)' },
]

const WA_SVG = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = WORDS[wordIdx]
    if (!deleting && displayed.length < word.length) {
      const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80)
      return () => clearTimeout(t)
    }
    if (!deleting && displayed.length === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800)
      return () => clearTimeout(t)
    }
    if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
      return () => clearTimeout(t)
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false)
      setWordIdx(i => (i + 1) % WORDS.length)
    }
  }, [displayed, deleting, wordIdx])

  return (
    <section className="hero" id="home">
      {/* Background */}
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="blob1" />
      <div className="blob2" />
      <div className="blob3" />

      {/* Particles */}
      <Particles />

      <div className="hero-inner">
        {/* Left */}
        <div>
          <div className="hero-badge">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#25D366', display: 'inline-block', animation: 'pulse-ring 2s infinite' }} />
            Premium Home Solutions
          </div>

          <h1 className="hero-h1">
            <span style={{ display: 'block', color: '#fff' }}>Your Dream</span>
            <span className="gradient-text-anim" style={{ display: 'block' }}>
              {displayed}
              <span style={{ animation: 'blink-cursor 1s step-end infinite', borderRight: '3px solid #D4AF37', marginLeft: 2 }}>&nbsp;</span>
            </span>
            <span style={{ display: 'block', color: '#fff' }}>Starts Here</span>
          </h1>

          <p className="hero-sub">
            Discover 500+ premium furniture &amp; electronics from top brands.<br />
            Best prices in town — delivered to your door.
          </p>

          <div className="hero-btns">
            <a href="#products" className="btn-primary">
              🛍️ Shop Now
            </a>
            <a
              href="https://wa.me/919853322220"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              {WA_SVG} WhatsApp Us
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-num gradient-text">500+</div>
              <div className="hero-stat-label">Products</div>
            </div>
            <div className="hero-stat-divider" />
            <div>
              <div className="hero-stat-num gradient-text">50+</div>
              <div className="hero-stat-label">Brands</div>
            </div>
            <div className="hero-stat-divider" />
            <div>
              <div className="hero-stat-num gradient-text">10K+</div>
              <div className="hero-stat-label">Customers</div>
            </div>
            <div className="hero-stat-divider" />
            <div>
              <div className="hero-stat-num gradient-text">10+</div>
              <div className="hero-stat-label">Years</div>
            </div>
          </div>
        </div>

        {/* Right - product showcase */}
        <div className="hero-right">
          {/* Decorative rings */}
          <div className="floating-ring" style={{ width: 340, height: 340, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', animationDelay: '0s' }} />
          <div className="floating-ring" style={{ width: 480, height: 480, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', animationDelay: '-3s', opacity: .5 }} />

          <div className="hero-showcase">
            {heroCards.map((card, i) => (
              <div
                key={card.name}
                className="hero-card"
                style={{
                  background: card.bg,
                  animationDelay: `${i * 0.12}s`,
                  animation: `card-appear .6s ${i * 0.12}s ease both`,
                }}
              >
                {card.badge && (
                  <span className="hero-card-badge">{card.badge}</span>
                )}
                <span className="hero-card-icon" style={{ animation: `float ${4 + i}s ease-in-out infinite` }}>
                  {card.icon}
                </span>
                <div className="hero-card-name">{card.name}</div>
                <div className="hero-card-sub">{card.sub}</div>
                <div className="hero-card-enquire">WhatsApp for price →</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Particles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 8,
    duration: Math.random() * 10 + 8,
    opacity: Math.random() * 0.4 + 0.1,
    color: i % 3 === 0 ? '#D4AF37' : i % 3 === 1 ? '#FF6B35' : '#25D366',
  }))

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            bottom: '-10px',
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.color,
            opacity: p.opacity,
            animation: `hero-particle-float ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}
    </div>
  )
}
