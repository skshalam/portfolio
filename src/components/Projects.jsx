'use client'
import { useEffect, useRef } from 'react'
import { Tag, Badge } from 'antd'
import { ArrowUpOutlined } from '@ant-design/icons'
import { projects } from '@/data/portfolio'

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.08 })
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} style={{ padding: '60px 48px 100px' }}>
      <div className="reveal" style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        marginBottom: 52,
      }}>
        <div>
          <div className="section-label">Selected Work</div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(34px,4vw,52px)', letterSpacing: '-1.5px',
          }}>Projects</h2>
        </div>
        <span style={{ fontSize: 12, color: 'var(--muted)', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
          06 featured works
        </span>
      </div>

      <div className="reveal" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 2,
        transitionDelay: '0.1s',
      }}>
        {projects.map((p, i) => (
          <div key={p.id} style={{
            gridColumn: i === 0 ? 'span 2' : 'span 1',
            background: 'var(--card)', border: '1px solid var(--border)',
            padding: 32, display: 'flex', flexDirection: 'column', gap: 14,
            position: 'relative', overflow: 'hidden', transition: 'border-color 0.3s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(16,185,129,0.3)'
            const bar = e.currentTarget.querySelector('.p-bar-fill')
            if (bar) bar.style.width = '100%'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            const bar = e.currentTarget.querySelector('.p-bar-fill')
            if (bar) bar.style.width = '0%'
          }}
          >
            <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>{p.id}</div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: i === 0 ? 24 : 19, letterSpacing: '-0.4px', lineHeight: 1.2,
            }}>{p.title}</h3>
            <p style={{ fontSize: 12, lineHeight: 1.8, color: 'var(--muted)', flex: 1 }}>{p.desc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {p.tags.map(tag => (
                <Tag key={tag} style={{
                  background: 'transparent', border: '1px solid',
                  borderColor: p.accentTags.includes(tag) ? 'rgba(16,185,129,0.35)' : 'var(--border)',
                  color: p.accentTags.includes(tag) ? 'var(--accent)' : 'var(--muted)',
                  borderRadius: 0, fontSize: 10, letterSpacing: '0.06em',
                  textTransform: 'uppercase', padding: '2px 8px',
                }}>{tag}</Tag>
              ))}
            </div>
            <div style={{ height: 1, background: 'var(--border)', position: 'relative', overflow: 'hidden', marginTop: 4 }}>
              <div className="p-bar-fill" style={{
                position: 'absolute', inset: 0, width: '0%',
                background: 'linear-gradient(90deg,var(--accent),var(--accent2))',
                transition: 'width 0.55s cubic-bezier(.16,1,.3,1)',
              }} />
            </div>
            <a href={p.link} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase',
              color: 'var(--accent)', textDecoration: 'none',
            }}>
              View Project <ArrowUpOutlined style={{ fontSize: 10, transform: 'rotate(45deg)' }} />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
