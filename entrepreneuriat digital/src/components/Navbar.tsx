import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LayoutDashboard, LogOut, User, ChevronDown, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { label: 'Web TV', path: '/webtv', public: true },
  { label: 'Projets', path: '/projets', public: false },
  { label: 'Financement', path: '/financement', public: false },
  { label: 'Formations', path: '/formations', public: false },
  { label: 'Communauté', path: '/communaute', public: false },
  { label: 'Blog', path: '/blog', public: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '64px', background: 'rgba(8,8,8,0.96)',
      backdropFilter: 'blur(14px)',
      borderBottom: '0.5px solid var(--border)',
      display: 'flex', alignItems: 'center',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div style={{ width: '34px', height: '34px', background: 'var(--red)', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '600', color: '#fff' }}>ED</div>
          <span className="hide-mobile" style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)' }}>
            Entrepreneuriat <span style={{ color: 'var(--red)' }}>Digital</span>
          </span>
        </Link>

        {/* Nav desktop */}
        <nav className="hide-mobile" style={{ display: 'flex', gap: '2px' }}>
          {links.map(l => (
            <div key={l.path} style={{ position: 'relative' }}>
              {l.public || isAuthenticated ? (
                <Link to={l.path} style={{
                  padding: '6px 11px', borderRadius: '6px', fontSize: '12px',
                  color: pathname === l.path ? 'var(--text)' : 'var(--text2)',
                  background: pathname === l.path ? 'var(--bg4)' : 'transparent',
                  transition: 'color 0.2s, background 0.2s',
                  fontWeight: pathname === l.path ? '500' : '400',
                  whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px',
                }}>{l.label}</Link>
              ) : (
                <Link to="/connexion" state={{ message: `Connectez-vous pour accéder aux ${l.label}.` }} style={{
                  padding: '6px 11px', borderRadius: '6px', fontSize: '12px',
                  color: 'var(--text3)', whiteSpace: 'nowrap',
                  display: 'flex', alignItems: 'center', gap: '4px',
                  transition: 'color 0.2s',
                }}>
                  {l.label} <Lock size={10} color="var(--text3)" />
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Droite */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isAuthenticated && user ? (
            <>
              {/* Bouton Mon espace */}
              <Link to="/dashboard" className="btn-ghost hide-mobile" style={{ padding: '7px 12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <LayoutDashboard size={13} /> Mon espace
              </Link>
              {/* Menu utilisateur */}
              <div style={{ position: 'relative' }}>
                <button onClick={() => setUserMenuOpen(o => !o)} style={{
                  display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg3)',
                  border: '0.5px solid var(--border2)', borderRadius: '8px', padding: '6px 10px',
                  cursor: 'pointer', transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
                >
                  <div style={{ width: '26px', height: '26px', background: 'var(--red)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '600', color: '#fff', flexShrink: 0 }}>
                    {user.initials}
                  </div>
                  <span className="hide-mobile" style={{ fontSize: '12px', color: 'var(--text2)', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown size={13} color="var(--text3)" />
                </button>

                {/* Dropdown menu */}
                {userMenuOpen && (
                  <div style={{ position: 'absolute', top: '44px', right: 0, background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '10px', minWidth: '200px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', zIndex: 200 }}>
                    {/* Infos user */}
                    <div style={{ padding: '14px 16px', borderBottom: '0.5px solid var(--border)' }}>
                      <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text)', marginBottom: '2px' }}>{user.name}</p>
                      <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{user.email}</p>
                      {user.role === 'admin' && <span className="tag tag-red" style={{ marginTop: '6px', display: 'inline-block' }}>Admin</span>}
                    </div>
                    {/* Actions */}
                    <div style={{ padding: '6px' }}>
                      <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 10px', borderRadius: '6px', fontSize: '13px', color: 'var(--text2)', transition: 'background 0.15s' }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg3)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <LayoutDashboard size={14} /> Mon espace
                      </Link>
                      <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 10px', borderRadius: '6px', fontSize: '13px', color: 'var(--text2)', transition: 'background 0.15s' }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg3)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <User size={14} /> Mon profil
                      </Link>
                      <div style={{ height: '0.5px', background: 'var(--border)', margin: '4px 0' }} />
                      <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 10px', borderRadius: '6px', fontSize: '13px', color: 'var(--red)', border: 'none', background: 'transparent', cursor: 'pointer', transition: 'background 0.15s', textAlign: 'left' }}
                        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(200,16,46,0.08)')}
                        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                        <LogOut size={14} /> Se déconnecter
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/connexion" className="btn-ghost hide-mobile" style={{ padding: '7px 14px', fontSize: '12px' }}>
                Connexion
              </Link>
              <Link to="/connexion" state={{ tab: 'register' }} className="btn-primary hide-mobile" style={{ padding: '7px 14px', fontSize: '12px' }}>
                S'inscrire
              </Link>
            </>
          )}

          {/* Hamburger mobile */}
          <button id="mobile-menu-btn" onClick={() => setOpen(!open)}
            style={{ padding: '8px', background: 'none', border: '0.5px solid var(--border2)', borderRadius: '6px', color: 'var(--text2)', display: 'none', cursor: 'pointer' }}
            aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Click outside ferme le dropdown */}
      {userMenuOpen && <div onClick={() => setUserMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 150 }} />}

      {/* Menu mobile */}
      {open && (
        <div style={{ position: 'absolute', top: '64px', left: 0, right: 0, background: 'var(--bg2)', borderBottom: '0.5px solid var(--border)', padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: '0', maxHeight: '80vh', overflowY: 'auto', zIndex: 200 }}>
          {links.map(l => (
            (l.public || isAuthenticated) ? (
              <Link key={l.path} to={l.path} onClick={() => setOpen(false)}
                style={{ padding: '13px 0', fontSize: '14px', color: pathname === l.path ? 'var(--red)' : 'var(--text2)', borderBottom: '0.5px solid var(--border)' }}>
                {l.label}
              </Link>
            ) : (
              <Link key={l.path} to="/connexion" onClick={() => setOpen(false)}
                state={{ message: `Connectez-vous pour accéder aux ${l.label}.` }}
                style={{ padding: '13px 0', fontSize: '14px', color: 'var(--text3)', borderBottom: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {l.label} <Lock size={12} />
              </Link>
            )
          ))}
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} style={{ padding: '13px 0', fontSize: '14px', color: 'var(--text2)', borderBottom: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LayoutDashboard size={14} /> Mon espace
              </Link>
              <button onClick={() => { handleLogout(); setOpen(false); }} style={{ padding: '13px 0', fontSize: '14px', color: 'var(--red)', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <LogOut size={14} /> Se déconnecter
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
              <Link to="/connexion" onClick={() => setOpen(false)} className="btn-ghost" style={{ flex: 1, justifyContent: 'center', fontSize: '13px' }}>Connexion</Link>
              <Link to="/connexion" onClick={() => setOpen(false)} className="btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: '13px' }}>S'inscrire</Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { #mobile-menu-btn { display: flex !important; } }
      `}</style>
    </header>
  );
}
