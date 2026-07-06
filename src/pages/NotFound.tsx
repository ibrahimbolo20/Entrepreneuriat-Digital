import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '80px', color: 'var(--border2)', fontWeight: '400', lineHeight: 1, marginBottom: '16px' }}>404</p>
        <h1 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '8px' }}>Page introuvable</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '28px' }}>Cette page n'existe pas ou a été déplacée.</p>
        <Link to="/" className="btn-primary">Retour à l'accueil</Link>
      </div>
    </div>
  );
}
