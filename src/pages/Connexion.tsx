import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, Check, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Connexion() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from || '/dashboard';
  const message = (location.state as any)?.message;

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Login
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPwd, setLoginPwd] = useState('');

  // Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPwd, setRegPwd] = useState('');
  const [regPwd2, setRegPwd2] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!loginEmail || !loginPwd) { setError('Remplissez tous les champs.'); return; }
    setLoading(true);
    const res = await login(loginEmail, loginPwd);
    setLoading(false);
    if (!res.ok) { setError(res.error || 'Erreur de connexion.'); return; }
    navigate(from, { replace: true });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!regName || !regEmail || !regPwd || !regPwd2) { setError('Remplissez tous les champs.'); return; }
    if (!regEmail.includes('@')) { setError('Email invalide.'); return; }
    if (regPwd.length < 6) { setError('Mot de passe trop court (min. 6 caractères).'); return; }
    if (regPwd !== regPwd2) { setError('Les mots de passe ne correspondent pas.'); return; }
    setLoading(true);
    const res = await register(regName, regEmail, regPwd);
    setLoading(false);
    if (!res.ok) { setError(res.error || 'Erreur d\'inscription.'); return; }
    navigate('/dashboard', { replace: true });
  };

  const pwdStrength = (pwd: string) => {
    if (!pwd) return 0;
    let s = 0;
    if (pwd.length >= 6) s++;
    if (pwd.length >= 10) s++;
    if (/[A-Z]/.test(pwd)) s++;
    if (/[0-9]/.test(pwd)) s++;
    return s;
  };

  const strength = pwdStrength(regPwd);
  const strengthLabel = ['', 'Faible', 'Moyen', 'Bon', 'Excellent'][strength];
  const strengthColor = ['', '#ef4444', '#f59e0b', '#3b82f6', '#4ade80'][strength];

  return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '80px 24px 40px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <div style={{ width: '40px', height: '40px', background: 'var(--red)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: '600', color: '#fff' }}>ED</div>
            <span style={{ fontSize: '15px', fontWeight: '500' }}>Entrepreneuriat <span style={{ color: 'var(--red)' }}>Digital</span></span>
          </Link>
          <p style={{ fontSize: '11px', color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '1.2px', fontWeight: '500' }}>
            Initiative · Réalisation · Développement
          </p>
        </div>

        {/* Message de redirection */}
        {message && (
          <div style={{ background: 'rgba(200,16,46,0.08)', border: '0.5px solid rgba(200,16,46,0.25)', borderRadius: '8px', padding: '12px 14px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={14} color="var(--red)" />
            <p style={{ fontSize: '13px', color: 'var(--text2)' }}>{message}</p>
          </div>
        )}

        {/* Card */}
        <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '14px', overflow: 'hidden' }}>

          {/* Tabs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '0.5px solid var(--border)' }}>
            {(['login', 'register'] as const).map(t => (
              <button key={t} onClick={() => { setTab(t); setError(''); }} style={{
                padding: '16px', fontSize: '13px', fontWeight: '500', border: 'none',
                background: tab === t ? 'var(--bg3)' : 'transparent',
                color: tab === t ? 'var(--text)' : 'var(--text3)',
                borderBottom: tab === t ? '2px solid var(--red)' : '2px solid transparent',
                cursor: 'pointer', transition: 'color 0.2s',
              }}>
                {t === 'login' ? 'Se connecter' : 'S\'inscrire'}
              </button>
            ))}
          </div>

          <div style={{ padding: '28px' }}>

            {/* Comptes démo */}
            {tab === 'login' && (
              <div style={{ background: 'var(--bg3)', border: '0.5px solid var(--border)', borderRadius: '8px', padding: '12px 14px', marginBottom: '20px' }}>
                <p style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px' }}>Comptes de démonstration</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {[
                    { email: 'amadou@demo.com', pwd: 'demo123', role: 'Utilisateur' },
                    { email: 'admin@demo.com', pwd: 'admin123', role: 'Admin' },
                  ].map(d => (
                    <button key={d.email} onClick={() => { setLoginEmail(d.email); setLoginPwd(d.pwd); }} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      background: 'var(--bg4)', border: '0.5px solid var(--border2)', borderRadius: '6px',
                      padding: '8px 10px', cursor: 'pointer', transition: 'border-color 0.2s',
                    }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--red)')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
                    >
                      <span style={{ fontSize: '12px', color: 'var(--text2)' }}>{d.email}</span>
                      <span className="tag tag-gray" style={{ fontSize: '10px' }}>{d.role}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Erreur */}
            {error && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', background: 'rgba(200,16,46,0.08)', border: '0.5px solid rgba(200,16,46,0.25)', borderRadius: '7px', padding: '10px 12px', marginBottom: '16px' }}>
                <AlertCircle size={14} color="var(--red)" />
                <p style={{ fontSize: '13px', color: 'var(--red)' }}>{error}</p>
              </div>
            )}

            {/* Formulaire Login */}
            {tab === 'login' && (
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="vous@exemple.com" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} autoComplete="email" />
                </div>
                <div className="form-group">
                  <label className="form-label">Mot de passe</label>
                  <div style={{ position: 'relative' }}>
                    <input className="form-input" type={showPwd ? 'text' : 'password'} placeholder="••••••••" value={loginPwd} onChange={e => setLoginPwd(e.target.value)} style={{ paddingRight: '40px' }} autoComplete="current-password" />
                    <button type="button" onClick={() => setShowPwd(s => !s)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', padding: '2px' }}>
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: 'center', padding: '12px', marginTop: '4px', opacity: loading ? 0.7 : 1 }}>
                  {loading ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Connexion...</> : 'Se connecter'}
                </button>
              </form>
            )}

            {/* Formulaire Register */}
            {tab === 'register' && (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Nom complet <span style={{ color: 'var(--red)' }}>*</span></label>
                  <input className="form-input" placeholder="Ex: Amadou Diallo" value={regName} onChange={e => setRegName(e.target.value)} autoComplete="name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email <span style={{ color: 'var(--red)' }}>*</span></label>
                  <input className="form-input" type="email" placeholder="vous@exemple.com" value={regEmail} onChange={e => setRegEmail(e.target.value)} autoComplete="email" />
                </div>
                <div className="form-group">
                  <label className="form-label">Mot de passe <span style={{ color: 'var(--red)' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <input className="form-input" type={showPwd ? 'text' : 'password'} placeholder="Min. 6 caractères" value={regPwd} onChange={e => setRegPwd(e.target.value)} style={{ paddingRight: '40px' }} autoComplete="new-password" />
                    <button type="button" onClick={() => setShowPwd(s => !s)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}>
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {/* Force du mot de passe */}
                  {regPwd && (
                    <div style={{ marginTop: '6px' }}>
                      <div style={{ display: 'flex', gap: '3px', marginBottom: '4px' }}>
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} style={{ flex: 1, height: '3px', borderRadius: '2px', background: i <= strength ? strengthColor : 'var(--border2)', transition: 'background 0.3s' }} />
                        ))}
                      </div>
                      <span style={{ fontSize: '10px', color: strengthColor }}>{strengthLabel}</span>
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Confirmer le mot de passe <span style={{ color: 'var(--red)' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <input className="form-input" type={showPwd ? 'text' : 'password'} placeholder="Répétez le mot de passe" value={regPwd2} onChange={e => setRegPwd2(e.target.value)} style={{ paddingRight: '40px', borderColor: regPwd2 && regPwd2 !== regPwd ? 'var(--red)' : undefined }} autoComplete="new-password" />
                    {regPwd2 && regPwd2 === regPwd && (
                      <Check size={15} color="#4ade80" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                    )}
                  </div>
                </div>
                <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: 'center', padding: '12px', marginTop: '4px', opacity: loading ? 0.7 : 1 }}>
                  {loading ? <><Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Création...</> : 'Créer mon compte'}
                </button>
                <p style={{ fontSize: '11px', color: 'var(--text3)', textAlign: 'center', lineHeight: '1.6' }}>
                  En vous inscrivant, vous acceptez les conditions d'utilisation d'Entrepreneuriat Digital.
                </p>
              </form>
            )}
          </div>
        </div>

        <p style={{ fontSize: '12px', color: 'var(--text3)', textAlign: 'center', marginTop: '20px' }}>
          <Link to="/" style={{ color: 'var(--text2)' }}>← Retour à l'accueil</Link>
        </p>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
