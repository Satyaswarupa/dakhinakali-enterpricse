const items = [
  '🛋️ Premium Sofas', '❄️ Split ACs', '📺 Smart TVs', '🛏️ King Size Beds',
  '🧊 Double Door Fridges', '🪑 Dining Sets', '🫧 Washing Machines',
  '🪵 Wooden Wardrobes', '💺 Recliners', '🔥 Microwaves', '💨 Air Purifiers',
  '🛋️ Premium Sofas', '❄️ Split ACs', '📺 Smart TVs', '🛏️ King Size Beds',
  '🧊 Double Door Fridges', '🪑 Dining Sets', '🫧 Washing Machines',
  '🪵 Wooden Wardrobes', '💺 Recliners', '🔥 Microwaves', '💨 Air Purifiers',
]

export default function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {items.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}
            <span style={{ color: '#D4AF37', fontSize: 10, margin: '0 4px' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
