'use client'
import { useEffect, useRef } from 'react'
import { Progress, Tooltip } from 'antd'
import { skills } from '@/data/portfolio'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      })
    }, { threshold: 0.12 })
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} style={{
      padding: '120px 48px', display: 'grid',
      gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start',
    }}>
      <div className="reveal">
        <div className="section-label">About Me</div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(34px,3.5vw,50px)', lineHeight: 1.05,
          letterSpacing: '-1.5px', marginBottom: 28,
        }}>
          Passionate about{' '}
          <em style={{fontFamily:'var(--font-serif)',fontStyle:'italic',fontWeight:400,color:'var(--accent2)'}}>clean</em>{' '}
          code &amp;<br />great UX
        </h2>
        <p style={{fontSize:13,lineHeight:1.9,color:'var(--muted)',marginBottom:18}}>
          With <strong style={{color:'var(--text)',fontWeight:500}}>8 years of hands-on experience</strong>, I've honed
          my craft across the full spectrum of frontend — from pixel-perfect UI to large-scale application architecture.
        </p>
        <p style={{fontSize:13,lineHeight:1.9,color:'var(--muted)',marginBottom:18}}>
          I thrive at the intersection of <strong style={{color:'var(--text)',fontWeight:500}}>engineering and design</strong>,
          turning complex requirements into elegant, intuitive experiences. Equally comfortable
          diving into a Figma system or optimizing Core Web Vitals.
        </p>
        <p style={{fontSize:13,lineHeight:1.9,color:'var(--muted)'}}>
          Currently focused on <strong style={{color:'var(--text)',fontWeight:500}}>Next.js performance patterns</strong>,
          micro-frontends, and building design systems that scale.
        </p>
      </div>

      <div className="reveal" style={{ transitionDelay: '0.15s' }}>
        <div className="section-label">Tech Stack</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {skills.map(skill => (
            <div key={skill.name} style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14,
              transition: 'border-color 0.25s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(16,185,129,0.35)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{skill.icon}</span>
              <span style={{ fontSize: 12, color: 'var(--text)', minWidth: 100 }}>{skill.name}</span>
              <div style={{ flex: 1 }}>
                <Progress
                  percent={skill.level}
                  showInfo={false}
                  strokeColor={{ '0%': 'var(--accent)', '100%': 'var(--accent2)' }}
                  trailColor="var(--border)"
                  size={['100%', 3]}
                  style={{ margin: 0 }}
                />
              </div>
              <span style={{ fontSize: 10, color: 'var(--muted)', minWidth: 32, textAlign: 'right' }}>
                {skill.level}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
