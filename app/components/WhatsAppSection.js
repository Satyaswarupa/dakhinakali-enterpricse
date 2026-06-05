'use client'
const WA_SVG = (size = 40) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const quickActions = [
  { icon: '📋', label: 'Get Price List' },
  { icon: '📦', label: 'Check Availability' },
  { icon: '🚚', label: 'Track Order' },
  { icon: '🔧', label: 'Book Service' },
]

const storeInfo = [
  { icon: '📍', label: 'Our Store', value: 'Sarapur, Anandabazar\nBhadrak, Odisha' },
  { icon: '🕐', label: 'Store Hours', value: 'Mon–Sat: 9AM – 8PM\nSun: 10AM – 6PM' },
]

export default function WhatsAppSection() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-blob" style={{ width: 400, height: 400, background: 'radial-gradient(circle,rgba(37,211,102,.1),transparent)', top: '-100px', left: '-100px' }} />
      <div className="cta-blob" style={{ width: 500, height: 500, background: 'radial-gradient(circle,rgba(212,175,55,.08),transparent)', bottom: '-150px', right: '-100px', animationDelay: '-4s' }} />

      <div className="cta-inner">
        <div className="cta-wa-icon">
          {WA_SVG(44)}
        </div>

        <div className="section-label" style={{ textAlign: 'center' }}>Get In Touch</div>
        <h2 className="section-title" style={{ textAlign: 'center' }}>
          <span style={{ color: '#fff' }}>Chat With Us on </span>
          <span className="gradient-text">WhatsApp</span>
        </h2>
        <div className="divider-gold" style={{ margin: '20px auto' }} />

        <p style={{ color: '#888', fontSize: 16, lineHeight: 1.7, marginBottom: 8 }}>
          Have questions about any product? Want to know the price?<br />
          We&apos;re just one message away — available every day!
        </p>

        <div className="cta-number gradient-text-anim">
          +91 98533 22220
        </div>
        <p style={{ color: '#555', fontSize: 13, marginBottom: 8 }}>Available Mon–Sun, 9 AM – 9 PM</p>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 8 }}>
          <a
            href="https://wa.me/919853322220"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa-big"
          >
            {WA_SVG(22)} Start Chat on WhatsApp
          </a>

          <div className="cta-quick-links">
            {quickActions.map(q => (
              <a
                key={q.label}
                href={`https://wa.me/919853322220?text=${encodeURIComponent(q.label)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-quick-btn"
              >
                {q.icon} {q.label}
              </a>
            ))}
          </div>
        </div>

        {/* Location & hours */}
        <div className="cta-info-grid">
          {storeInfo.map(info => (
            <div key={info.label} className="cta-info-card">
              <div style={{ fontSize: 24, marginBottom: 8 }}>{info.icon}</div>
              <div style={{ fontSize: 12, color: '#D4AF37', fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>{info.label}</div>
              <div style={{ fontSize: 14, color: '#aaa', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{info.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
