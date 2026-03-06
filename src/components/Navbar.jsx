'use client'
import { useEffect, useState } from 'react'
import { Button } from 'antd'
import Link from 'next/link'

const links = ['About', 'Projects', 'Experience', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '22px 48px',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      background: scrolled ? 'rgba(8,9,12,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18,
        color: 'var(--accent)', letterSpacing: '-0.3px',
      }}>DEV.FOLIO</div>

      <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
        {links.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} style={{
            color: 'var(--muted)', fontSize: 11, letterSpacing: '0.1em',
            textTransform: 'uppercase', textDecoration: 'none',
            transition: 'color 0.2s', fontFamily: 'var(--font-mono)',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
          >{link}</a>
        ))}
        <a href="#contact">
          <Button style={{
            background: 'var(--accent)', color: '#ffffff', border: 'none',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13,
            borderRadius: 0, height: 38, padding: '0 20px',
            cursor: 'none',
          }}>Hire Me</Button>
        </a>
      </div>
    </nav>
  )
}
