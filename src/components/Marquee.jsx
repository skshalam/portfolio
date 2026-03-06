import { techStack } from '@/data/portfolio'

export default function Marquee() {
  const items = [...techStack, ...techStack]
  return (
    <div style={{
      borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
      padding: '16px 0', overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', animation: 'marquee 20s linear infinite', whiteSpace: 'nowrap' }}>
        {items.map((item, i) => (
          <span key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 16,
            padding: '0 36px', fontFamily: 'var(--font-display)',
            fontWeight: 700, fontSize: 12, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: 'var(--muted)',
          }}>
            {item}
            <span style={{ color: 'var(--accent)', fontSize: 16 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
