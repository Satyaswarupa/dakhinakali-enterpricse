'use client'
const furnitureTags = ['Sofas', 'Beds', 'Dining Sets', 'Wardrobes', 'Chairs', 'Coffee Tables', 'Recliners', 'Bookshelves']
const electronicsTags = ['Split ACs', 'Refrigerators', 'Smart TVs', 'Washing Machines', 'Microwaves', 'Air Purifiers', 'Water Heaters', 'Geysers']

export default function Categories() {
  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 0 }}>
          <div className="section-label">What We Offer</div>
          <h2 className="section-title">
            <span style={{ color: '#fff' }}>Shop by </span>
            <span className="gradient-text">Category</span>
          </h2>
          <div className="divider-gold" style={{ margin: '20px auto 0' }} />
        </div>

        <div className="cat-grid">
          {/* Furniture */}
          <div className="cat-card reveal">
            <div
              className="cat-card-bg"
              style={{
                background: 'linear-gradient(135deg, #2D1500 0%, #6B3000 50%, #A05000 100%)',
              }}
            />
            <div className="cat-card-overlay" />
            <div className="cat-card-content">
              <span className="cat-card-icon">🛋️</span>
              <div className="cat-card-title">Furniture</div>
              <p className="cat-card-sub">
                Transform your living spaces with our premium collection of handcrafted furniture — from classic teak to modern minimalist designs.
              </p>
              <div className="cat-items">
                {furnitureTags.map(tag => (
                  <span key={tag} className="cat-item-tag">{tag}</span>
                ))}
              </div>
              <a href="#products" className="cat-arrow" style={{ display: 'inline-flex', color: '#fff', textDecoration: 'none' }}>
                →
              </a>
            </div>
          </div>

          {/* Electronics */}
          <div className="cat-card reveal d2">
            <div
              className="cat-card-bg"
              style={{
                background: 'linear-gradient(135deg, #001030 0%, #001A60 50%, #002DA0 100%)',
              }}
            />
            <div className="cat-card-overlay" />
            <div className="cat-card-content">
              <span className="cat-card-icon" style={{ animationDelay: '1s' }}>⚡</span>
              <div className="cat-card-title">Electronics</div>
              <p className="cat-card-sub">
                Top brands, best prices. From energy-efficient ACs to 4K smart TVs — equip your home with the latest technology.
              </p>
              <div className="cat-items">
                {electronicsTags.map(tag => (
                  <span key={tag} className="cat-item-tag">{tag}</span>
                ))}
              </div>
              <a href="#products" className="cat-arrow" style={{ display: 'inline-flex', color: '#fff', textDecoration: 'none' }}>
                →
              </a>
            </div>
          </div>
        </div>

        {/* Brand logos row */}
        <div style={{ marginTop: 64, textAlign: 'center' }}>
          <div style={{ fontSize: 12, letterSpacing: 3, color: '#555', textTransform: 'uppercase', marginBottom: 28 }}>
            Trusted Brands We Carry
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 32px' }}>
            {['Samsung', 'LG', 'Sony', 'Whirlpool', 'Haier', 'Panasonic', 'Godrej', 'Voltas', 'Daikin', 'Carrier', 'IFB', 'Bosch'].map(brand => (
              <span
                key={brand}
                style={{
                  fontSize: 15, fontWeight: 700, color: '#555',
                  letterSpacing: 1,
                  transition: 'color .2s',
                  cursor: 'default',
                  padding: '6px 12px',
                  borderRadius: 8,
                  border: '1px solid transparent',
                }}
                onMouseEnter={e => { e.target.style.color = '#D4AF37'; e.target.style.borderColor = 'rgba(212,175,55,.2)'; }}
                onMouseLeave={e => { e.target.style.color = '#555'; e.target.style.borderColor = 'transparent'; }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
