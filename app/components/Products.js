'use client'
import { useState } from 'react'

const products = [
  // Furniture
  { id: 1,  name: 'Premium Leather Sofa',          cat: 'furniture',   icon: '🛋️', bg: 'linear-gradient(135deg,#3D1F00,#7A3B00)', badge: 'Bestseller', badgeColor: '#D4AF37', badgeBg: 'rgba(212,175,55,.2)' },
  { id: 2,  name: 'Teak Dining Table Set (6 Seater)', cat: 'furniture', icon: '🪑', bg: 'linear-gradient(135deg,#1A1200,#3D2A00)', badge: 'New',        badgeColor: '#60A5FA', badgeBg: 'rgba(96,165,250,.2)' },
  { id: 3,  name: 'King Size Bed with Storage',     cat: 'furniture',   icon: '🛏️', bg: 'linear-gradient(135deg,#0F0F1A,#1A1A3D)', badge: 'Popular',    badgeColor: '#F87171', badgeBg: 'rgba(248,113,113,.2)' },
  { id: 4,  name: 'Wooden 3-Door Wardrobe',         cat: 'furniture',   icon: '🪵', bg: 'linear-gradient(135deg,#1A0F00,#3D2100)', badge: null },
  { id: 5,  name: 'Glass-Top Coffee Table',         cat: 'furniture',   icon: '☕', bg: 'linear-gradient(135deg,#101010,#222222)', badge: null },
  { id: 6,  name: 'Ergonomic Recliner Chair',       cat: 'furniture',   icon: '💺', bg: 'linear-gradient(135deg,#1A0000,#3D0000)', badge: 'Popular',    badgeColor: '#A78BFA', badgeBg: 'rgba(167,139,250,.2)' },
  // Electronics
  { id: 7,  name: '1.5 Ton 5-Star Split AC',        cat: 'electronics', icon: '❄️', bg: 'linear-gradient(135deg,#001530,#00265A)', badge: 'Bestseller', badgeColor: '#D4AF37', badgeBg: 'rgba(212,175,55,.2)' },
  { id: 8,  name: 'Double Door 500L Fridge',        cat: 'electronics', icon: '🧊', bg: 'linear-gradient(135deg,#001020,#002040)', badge: 'New',        badgeColor: '#60A5FA', badgeBg: 'rgba(96,165,250,.2)' },
  { id: 9,  name: '55" 4K Android Smart TV',        cat: 'electronics', icon: '📺', bg: 'linear-gradient(135deg,#150030,#2A0060)', badge: 'New',        badgeColor: '#60A5FA', badgeBg: 'rgba(96,165,250,.2)' },
  { id: 10, name: '8kg Front Load Washer',           cat: 'electronics', icon: '🫧', bg: 'linear-gradient(135deg,#001A1A,#003D3D)', badge: null },
  { id: 11, name: '28L Solo Microwave Oven',         cat: 'electronics', icon: '🔥', bg: 'linear-gradient(135deg,#1A0A00,#3D1500)', badge: null },
  { id: 12, name: 'HEPA Air Purifier',               cat: 'electronics', icon: '💨', bg: 'linear-gradient(135deg,#001A0A,#003D15)', badge: 'Popular',    badgeColor: '#A78BFA', badgeBg: 'rgba(167,139,250,.2)' },
]

const WA_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

function waMsg(name) {
  return encodeURIComponent(`Hi! I'm interested in "${name}". Can you share the price and availability?`)
}

export default function Products() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter)

  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="products-header">
          <div>
            <div className="section-label">Our Collection</div>
            <h2 className="section-title">
              <span style={{ color: '#fff' }}>Featured </span>
              <span className="gradient-text">Products</span>
            </h2>
            <div className="divider-gold" />
          </div>
          <div className="filter-tabs">
            {[['all', 'All Products'], ['furniture', '🛋️ Furniture'], ['electronics', '⚡ Electronics']].map(([val, label]) => (
              <button
                key={val}
                className={`filter-tab${filter === val ? ' active' : ''}`}
                onClick={() => setFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="product-card"
              style={{ animation: `card-appear .5s ${i * 0.07}s ease both` }}
            >
              {/* Product visual */}
              <div className="product-img" style={{ background: p.bg }}>
                {p.badge && (
                  <span
                    className="product-badge"
                    style={{ color: p.badgeColor, background: p.badgeBg, border: `1px solid ${p.badgeColor}40` }}
                  >
                    {p.badge}
                  </span>
                )}
                <span className="product-emoji">{p.icon}</span>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,.05), rgba(255,255,255,0))',
                  pointerEvents: 'none',
                }} />
              </div>

              {/* Info */}
              <div className="product-info">
                <div className="product-cat">{p.cat === 'furniture' ? '🛋️ Furniture' : '⚡ Electronics'}</div>
                <div className="product-name">{p.name}</div>
                <div className="product-enquire-note">WhatsApp us for best price &amp; offers</div>
                <div className="product-actions">
                  <a
                    href={`https://wa.me/919853322220?text=${waMsg(p.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-enquire"
                  >
                    {WA_ICON} Get Price
                  </a>
                  <button className="btn-wish" title="Save">♡</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: 56 }}>
          <p style={{ color: '#666', marginBottom: 20, fontSize: 15 }}>
            Can&apos;t find what you&apos;re looking for? Contact us directly!
          </p>
          <a
            href="https://wa.me/919853322220"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa-nav"
            style={{ display: 'inline-flex', padding: '14px 32px', fontSize: 15, borderRadius: 50 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            View All Products on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
