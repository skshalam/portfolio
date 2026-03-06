export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '26px 48px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontSize: 11, color: 'var(--muted)', letterSpacing: '0.05em',
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--accent)' }}>
        DEV.FOLIO
      </div>
      <div>Built with Next.js &amp; Ant Design · © {new Date().getFullYear()}</div>
      <div>Kolkata, WB · India</div>
    </footer>
  )
}
