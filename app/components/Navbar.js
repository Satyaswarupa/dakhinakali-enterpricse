'use client'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#home',       label: 'Home' },
  { href: '#categories', label: 'Categories' },
  { href: '#products',   label: 'Products' },
  { href: '#features',   label: 'Why Us' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [navHeight, setNavHeight] = useState(70)

  useEffect(() => {
    const nav = document.querySelector('.navbar')
    if (nav) setNavHeight(nav.offsetHeight)
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      if (nav) setNavHeight(nav.offsetHeight)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-inner">

          {/* Logo */}
          <a href="#home" className="nav-logo-wrap" onClick={close}>
            <div className="nav-logo-icon">🏠</div>
            <div>
              <div className="nav-logo-name gradient-text">DAKHINAKALI</div>
              <div className="nav-logo-sub">Furnitures &amp; Electronics</div>
            </div>
          </a>

          {/* Desktop nav links — hidden on mobile via CSS */}
          <ul className="nav-links">
            {navLinks.map(l => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>

          {/* Hamburger — shown on mobile via CSS */}
          <button
            className="hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(o => !o)}
          >
            <span style={{
              transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none',
              transition: 'transform .3s',
            }} />
            <span style={{
              opacity:   menuOpen ? 0 : 1,
              transform: menuOpen ? 'scaleX(0)' : 'scaleX(1)',
              transition: 'opacity .3s, transform .3s',
            }} />
            <span style={{
              transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
              transition: 'transform .3s',
            }} />
          </button>

        </div>
      </nav>

      {/* Mobile dropdown — only rendered when open */}
      {menuOpen && (
        <>
          {/* Overlay to close on outside tap */}
          <div
            onClick={close}
            style={{
              position: 'fixed', inset: 0,
              zIndex: 997,
              background: 'rgba(0,0,0,.4)',
            }}
          />
          <div
            style={{
              position: 'fixed',
              top: navHeight,
              left: 0, right: 0,
              zIndex: 998,
              background: 'rgba(8,8,8,.97)',
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              borderBottom: '1px solid rgba(212,175,55,.18)',
              padding: '24px 20px 28px',
            }}
          >
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 20 }}>
              {navLinks.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={close}
                    style={{
                      color: '#cccccc', textDecoration: 'none',
                      fontSize: 18, fontWeight: 600,
                      transition: 'color .2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#D4AF37' }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#cccccc' }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </>
  )
}
