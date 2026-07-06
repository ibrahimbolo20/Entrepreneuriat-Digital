import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '0.5px solid var(--border)', marginTop: 'auto' }}>
      <div className="container" style={{ padding: '48px 24px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '40px', marginBottom: '40px' }}>

          {/* Marque + slogan */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <div style={{ width: '32px', height: '32px', background: 'var(--red)', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', color: '#fff' }}>ED</div>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Entrepreneuriat <span style={{ color: 'var(--red)' }}>Digital</span></span>
            </div>
            <p style={{ fontSize: '11px', color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '1.2px', fontWeight: '500', marginBottom: '10px' }}>
              Initiative · Réalisation · Développement
            </p>
            <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: '1.75', maxWidth: '220px' }}>
              Le média qui propulse les entrepreneurs africains vers le succès.
            </p>
            {/* Réseaux sociaux */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              {[
                { icon: 'ti-brand-youtube', label: 'YouTube', href: 'https://youtube.com' },
                { icon: 'ti-brand-facebook', label: 'Facebook', href: 'https://facebook.com' },
                { icon: 'ti-brand-whatsapp', label: 'WhatsApp', href: 'https://wa.me/22300000000' },
                { icon: 'ti-brand-linkedin', label: 'LinkedIn', href: 'https://linkedin.com' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ width: '32px', height: '32px', background: 'var(--bg3)', border: '0.5px solid var(--border2)', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)', fontSize: '16px', transition: 'color 0.2s, border-color 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--red)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(200,16,46,0.4)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text3)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border2)'; }}
                >
                  <i className={`ti ${s.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '14px' }}>Plateforme</p>
            {[
              { label: 'Web TV', path: '/webtv' },
              { label: 'Projets', path: '/projets' },
              { label: 'Financement', path: '/financement' },
              { label: 'Formations', path: '/formations' },
              { label: 'Communauté', path: '/communaute' },
              { label: 'Blog', path: '/blog' },
            ].map(l => (
              <Link key={l.path} to={l.path} style={{ display: 'block', fontSize: '13px', color: 'var(--text3)', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text3)')}
              >{l.label}</Link>
            ))}
          </div>

          {/* Entrepreneurs */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '14px' }}>Entrepreneurs</p>
            {[
              { label: 'Déposer un projet', path: '/deposer' },
              { label: 'Trouver un financement', path: '/financement' },
              { label: 'Mon espace', path: '/dashboard' },
            ].map(l => (
              <Link key={l.path} to={l.path} style={{ display: 'block', fontSize: '13px', color: 'var(--text3)', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text3)')}
              >{l.label}</Link>
            ))}
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '0.5px solid var(--border)' }}>
              <p style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '4px' }}>
                <i className="ti ti-map-pin" aria-hidden="true" style={{ marginRight: '4px' }} />Bamako, Mali
              </p>
              <p style={{ fontSize: '11px', color: 'var(--text3)' }}>
                <i className="ti ti-mail" aria-hidden="true" style={{ marginRight: '4px' }} />contact@entrepreneuriatdigital.com
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '14px' }}>Newsletter</p>
            <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: '1.7', marginBottom: '14px' }}>
              Recevez les meilleures opportunités, lives et conseils directement dans votre boîte mail.
            </p>
            {subscribed ? (
              <div style={{ background: 'rgba(74,222,128,0.08)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                <i className="ti ti-check" style={{ color: '#4ade80', fontSize: '18px' }} aria-hidden="true" />
                <p style={{ fontSize: '12px', color: '#4ade80', marginTop: '4px' }}>Merci ! Vous êtes abonné.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <input
                  className="form-input"
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                  style={{ fontSize: '12px', padding: '9px 12px' }}
                />
                <button className="btn-primary" onClick={handleSubscribe} style={{ justifyContent: 'center', fontSize: '12px', padding: '9px' }}>
                  <i className="ti ti-send" aria-hidden="true" /> S'abonner
                </button>
              </div>
            )}
            {/* Compteur membres */}
            <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex' }}>
                {['AD', 'FC', 'IK'].map((init, i) => (
                  <div key={i} style={{ width: '22px', height: '22px', background: 'var(--bg4)', border: '1.5px solid var(--bg2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', fontWeight: '600', color: 'var(--text2)', marginLeft: i > 0 ? '-6px' : '0' }}>
                    {init}
                  </div>
                ))}
              </div>
              <span style={{ fontSize: '11px', color: 'var(--text3)' }}>
                <strong style={{ color: 'var(--text2)' }}>2 400+</strong> membres actifs
              </span>
            </div>
          </div>
        </div>

        <div className="divider" style={{ marginBottom: '20px' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontSize: '11px', color: 'var(--text3)' }}>© 2026 Entrepreneuriat Digital. Tous droits réservés.</p>
          <p style={{ fontSize: '11px', color: 'var(--text3)', fontStyle: 'italic' }}>Initiative · Réalisation · Développement</p>
          <p style={{ fontSize: '11px', color: 'var(--text3)' }}>Fait avec ❤ en Afrique</p>
        </div>
      </div>
    </footer>
  );
}
