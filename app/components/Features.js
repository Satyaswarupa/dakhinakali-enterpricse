const features = [
  {
    icon: '🚚',
    color: '#D4AF37',
    bg: 'rgba(212,175,55,.1)',
    title: 'Free Home Delivery',
    desc: 'We deliver right to your doorstep — free of charge on all orders within city limits. Careful handling guaranteed.',
  },
  {
    icon: '💳',
    color: '#60A5FA',
    bg: 'rgba(96,165,250,.1)',
    title: 'Easy EMI Options',
    desc: 'No-cost EMI available on all major credit & debit cards. 0% interest for up to 24 months on select products.',
  },
  {
    icon: '🛡️',
    color: '#34D399',
    bg: 'rgba(52,211,153,.1)',
    title: '5-Year Warranty',
    desc: 'All products come with manufacturer warranty. Extended service plans available for complete peace of mind.',
  },
  {
    icon: '🏷️',
    color: '#F87171',
    bg: 'rgba(248,113,113,.1)',
    title: 'Best Price Guarantee',
    desc: "Found it cheaper elsewhere? We'll match the price. No questions asked — lowest prices in town, always.",
  },
  {
    icon: '⭐',
    color: '#A78BFA',
    bg: 'rgba(167,139,250,.1)',
    title: 'Premium Brands',
    desc: 'Official dealer for Samsung, LG, Sony, Whirlpool, Godrej & 40+ more trusted brands.',
  },
  {
    icon: '🔧',
    color: '#FBBF24',
    bg: 'rgba(251,191,36,.1)',
    title: 'Free Installation',
    desc: 'Professional installation included free of cost for ACs, washing machines, and large appliances.',
  },
  {
    icon: '💬',
    color: '#25D366',
    bg: 'rgba(37,211,102,.1)',
    title: '24/7 WhatsApp Support',
    desc: 'Got a question? Just WhatsApp us anytime. Quick responses and expert advice always available.',
  },
  {
    icon: '🔄',
    color: '#38BDF8',
    bg: 'rgba(56,189,248,.1)',
    title: 'Easy Exchange',
    desc: 'Trade in your old furniture or electronics for a great deal on your new purchase. Hassle-free exchange program.',
  },
]

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="section-label">Why Choose Us</div>
          <h2 className="section-title">
            <span style={{ color: '#fff' }}>We Go the </span>
            <span className="gradient-text">Extra Mile</span>
          </h2>
          <div className="divider-gold" style={{ margin: '20px auto 0' }} />
          <p style={{ color: '#777', maxWidth: 560, margin: '16px auto 0', fontSize: 15, lineHeight: 1.7 }}>
            Your satisfaction is our priority. Every purchase comes with our commitment to quality, service, and value.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="feature-card reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div
                className="feature-icon"
                style={{ background: f.bg, border: `1px solid ${f.color}30` }}
              >
                {f.icon}
              </div>
              <div className="feature-title">{f.title}</div>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
