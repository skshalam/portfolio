'use client'
import { Badge, Statistic } from 'antd'

export default function Hero() {
  return (
    <section id="hero" className="grid-bg" style={{
      minHeight: '100vh', display: 'grid',
      gridTemplateColumns: '1fr 1fr', alignItems: 'center',
      padding: '120px 48px 80px', position: 'relative', overflow: 'hidden', gap: 48,
    }}>
      {/* Glows */}
      <div style={{position:'absolute',top:'10%',right:'5%',width:500,height:500,background:'radial-gradient(circle,rgba(59,130,246,0.08) 0%,transparent 70%)',pointerEvents:'none'}}/>
      <div style={{position:'absolute',bottom:'10%',left:'5%',width:400,height:400,background:'radial-gradient(circle,rgba(16,185,129,0.06) 0%,transparent 70%)',pointerEvents:'none'}}/>

      {/* Left */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="fade-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          border: '1px solid var(--border)', padding: '6px 14px',
          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'var(--accent)', marginBottom: 32,
        }}>
          <span style={{width:6,height:6,borderRadius:'50%',background:'var(--accent)',animation:'pulse 2s infinite',display:'inline-block'}}/>
          Available for opportunities
        </div>

        <h1 className="fade-up-1" style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(48px,6vw,82px)', lineHeight: 0.95,
          letterSpacing: '-2.5px', marginBottom: 14,
        }}>
          Senior<br />
          <em style={{fontFamily:'var(--font-serif)',fontStyle:'italic',fontWeight:400,color:'var(--accent)'}}>Frontend</em><br />
          Developer
        </h1>

        <p className="fade-up-2" style={{
          fontFamily: 'var(--font-display)', fontWeight: 600,
          fontSize: 'clamp(16px,2vw,24px)', color: 'var(--muted)',
          letterSpacing: '-0.3px', marginBottom: 24,
        }}>8 Years of Crafting Experiences</p>

        <p className="fade-up-3" style={{
          fontSize: 13, lineHeight: 1.85, color: 'var(--muted)',
          maxWidth: 440, marginBottom: 40,
        }}>
          I build pixel-perfect, performant web applications with React, Next.js &amp; Vue.
          Specializing in scalable architectures and delightful user interfaces.
        </p>

        <div className="fade-up-4" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <a href="#projects" style={{
            background: 'var(--accent)', color: '#ffffff',
            padding: '13px 28px', fontFamily: 'var(--font-display)',
            fontWeight: 700, fontSize: 14, textDecoration: 'none',
            clipPath: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.background='#fff'}}
          onMouseLeave={e=>{e.currentTarget.style.background='var(--accent)'}}
          >View My Work</a>
          <a href="#contact" style={{
            color: 'var(--text)', fontSize: 12, letterSpacing: '0.05em',
            textDecoration: 'none', borderBottom: '1px solid var(--border)',
            paddingBottom: 2, transition: 'all 0.2s',
          }}
          onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.color='var(--accent)'}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--text)'}}
          >Let's talk →</a>
        </div>
      </div>

      {/* Right — Stats Card */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', zIndex: 1 }}>
        <div style={{
          width: 300, background: 'var(--card)',
          border: '1px solid var(--border)', padding: '32px',
          position: 'relative',
        }}>
          <div style={{
            position:'absolute',top:-1,left:24,right:24,height:2,
            background:'linear-gradient(90deg,var(--accent),var(--accent2))',
          }}/>
          <div style={{fontFamily:'var(--font-display)',fontWeight:800,fontSize:70,color:'var(--accent)',lineHeight:1,marginBottom:4}}>08</div>
          <div style={{fontSize:10,textTransform:'uppercase',letterSpacing:'0.1em',color:'var(--muted)',marginBottom:28}}>Years of Experience</div>
          <div style={{height:1,background:'var(--border)',marginBottom:24}}/>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:24}}>
            {[['50+','Projects'],['30+','Clients'],['12+','Libraries']].map(([val,lbl])=>(
              <div key={lbl}>
                <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:22,color:'var(--text)'}}>{val}</div>
                <div style={{fontSize:10,color:'var(--muted)',textTransform:'uppercase',letterSpacing:'0.08em',marginTop:2}}>{lbl}</div>
              </div>
            ))}
          </div>
          <div style={{
            display:'inline-flex',alignItems:'center',gap:8,
            background: 'rgba(16,185,129,0.08)',border:'1px solid rgba(16,185,129,0.2)',
            padding:'8px 14px',fontSize:11,color:'var(--accent)',
          }}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'var(--accent)',animation:'pulse 2s infinite',display:'inline-block'}}/>
            Open to new projects
          </div>
        </div>
      </div>
    </section>
  )
}
