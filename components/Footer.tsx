export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '2rem 0',
      textAlign: 'center',
      color: 'var(--color-text-secondary)',
      fontSize: '0.9rem'
    }}>
      <p>© {year} Madajabbar Palapa Hakim. All rights reserved.</p>
      <p style={{fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.5}}>An AutoConsult brand.</p>
    </footer>
  );
}
