'use client'
import { useEffect, useRef } from 'react'
import { GithubOutlined, LinkedinOutlined, TwitterOutlined, FilePdfOutlined } from '@ant-design/icons'

const links = [
  { icon: <GithubOutlined />, name: 'GitHub', handle: '@yourusername', href: '#' },
  { icon: <LinkedinOutlined />, name: 'LinkedIn', handle: 'linkedin.com/in/yourname', href: '#' },
  { icon: <TwitterOutlined />, name: 'Twitter / X', handle: '@yourhandle', href: '#' },
  { icon: <FilePdfOutlined />, name: 'Resume', handle: 'Download PDF', href: '#', arrow: '↓' },
]

export default function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" ref={ref} style={{
      padding: '100px 48px',
      borderTop: '1px solid var(--border)',
      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80,
      alignItems: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', bottom: -100, right: -100,
        width: 500, height: 500,
        background: 'radial-gradient(circle,rgba(16,185,129,0.06) 0%,transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="reveal">
        <div className="section-label">Get In Touch</div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(40px,5vw,66px)', lineHeight: 0.95,
          letterSpacing: '-2px', marginBottom: 24,
        }}>
          Let's build<br />something<br />
          <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--accent)' }}>great.</em>
        </h2>
        <p style={{
          fontSize: 13, lineHeight: 1.85, color: 'var(--muted)',
          maxWidth: 380, marginBottom: 40,
        }}>
          Whether you have a project in mind, want to collaborate, or just want to
          chat about frontend — my inbox is always open.
        </p>
        <a href="mailto:hello@yourdomain.com" style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 'clamp(16px,2vw,22px)',
          color: 'var(--text)', textDecoration: 'none',
          borderBottom: '2px solid var(--accent)', paddingBottom: 4,
          transition: 'color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
        >hello@yourdomain.com</a>
      </div>

      <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 12, transitionDelay: '0.15s' }}>
        {links.map(link => (
          <a key={link.name} href={link.href} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            border: '1px solid var(--border)', padding: '18px 22px',
            textDecoration: 'none', color: 'var(--text)',
            transition: 'border-color 0.25s, background 0.25s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(16,185,129,0.3)'
            e.currentTarget.style.background = 'var(--card)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.background = 'transparent'
          }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: 18, color: 'var(--accent)' }}>{link.icon}</span>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15 }}>{link.name}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{link.handle}</div>
              </div>
            </div>
            <span style={{ fontSize: 18, color: 'var(--muted)' }}>{link.arrow || '↗'}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
