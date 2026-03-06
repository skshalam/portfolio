'use client'
import { useEffect, useRef } from 'react'
import { Timeline } from 'antd'
import { experiences } from '@/data/portfolio'

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const timelineItems = experiences.map(exp => ({
    dot: <div style={{
      width: 10, height: 10, borderRadius: '50%',
      background: 'var(--border)', border: '2px solid var(--border)',
      marginTop: 4,
    }} />,
    children: (
      <div style={{ paddingBottom: 40, paddingLeft: 8 }}>
        <div style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 }}>
          {exp.period}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 20, letterSpacing: '-0.4px', marginBottom: 4,
        }}>{exp.role}</div>
        <div style={{
          fontSize: 12, color: 'var(--accent)', marginBottom: 12,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{ color: 'var(--muted)' }}>//</span> {exp.company}
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.85, color: 'var(--muted)' }}>{exp.desc}</p>
      </div>
    ),
  }))

  return (
    <section id="experience" ref={ref} style={{ padding: '60px 48px 100px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 80 }}>
        <div className="reveal">
          <div className="section-label">Career</div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 800,
            fontSize: 'clamp(34px,3.5vw,50px)', letterSpacing: '-1.5px',
            position: 'sticky', top: 120,
          }}>
            Experi
            <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--accent2)' }}>ence</em>
          </h2>
        </div>

        <div className="reveal" style={{ transitionDelay: '0.15s', paddingTop: 8 }}>
          <Timeline
            items={timelineItems}
            style={{ color: 'var(--text)' }}
          />
        </div>
      </div>
    </section>
  )
}
