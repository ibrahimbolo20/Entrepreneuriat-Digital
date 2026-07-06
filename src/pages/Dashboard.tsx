import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, BookOpen, MessageCircle, Bell, Settings, ChevronRight, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { projects } from '../data/projects';

const mockUser = {
  name: 'Amadou Diallo',
  email: 'amadou@exemple.com',
  initials: 'AD',
  location: 'Bamako, Mali',
  joinDate: 'Janvier 2026',
  bio: 'Entrepreneur dans l\'agrotech. Fondateur de AgroConnect Mali.',
  sector: 'Agrotech',
};

const mockNotifications = [
  { id: '1', text: 'Votre projet "AgroConnect Mali" est en cours d\'analyse.', date: 'Aujourd\'hui', read: false, type: 'info' },
  { id: '2', text: 'Nouveau message dans votre discussion communauté.', date: 'Hier', read: false, type: 'message' },
  { id: '3', text: 'Une nouvelle opportunité de financement correspond à votre profil.', date: '18 mai', read: true, type: 'funding' },
  { id: '4', text: 'Rappel : Formation "Business Plan" commence dans 2 jours.', date: '16 mai', read: true, type: 'info' },
];

const statusConfig = {
  submitted: { label: 'Soumis', icon: <Clock size={13} />, color: 'var(--text3)' },
  review: { label: 'En analyse', icon: <AlertCircle size={13} />, color: '#f59e0b' },
  funded: { label: 'Financé', icon: <CheckCircle size={13} />, color: '#4ade80' },
  rejected: { label: 'Refusé', icon: <AlertCircle size={13} />, color: 'var(--red)' },
};

type Tab = 'overview' | 'projects' | 'notifications' | 'profile';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [notifications, setNotifications] = useState(mockNotifications);
  const [profile, setProfile] = useState(mockUser);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState(mockUser);

  const unread = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })));

  const saveProfile = () => {
    setProfile(editForm);
    setEditing(false);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Vue d\'ensemble', icon: <TrendingUp size={15} /> },
    { key: 'projects', label: 'Mes projets', icon: <BookOpen size={15} /> },
    { key: 'notifications', label: unread > 0 ? `Notifications (${unread})` : 'Notifications', icon: <Bell size={15} /> },
    { key: 'profile', label: 'Mon profil', icon: <Settings size={15} /> },
  ];

  return (
    <div className="page">
      <div className="container" style={{ padding: '48px 24px 80px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px', paddingBottom: '32px', borderBottom: '0.5px solid var(--border)' }}>
          <div style={{ width: '52px', height: '52px', background: 'var(--red)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: '600', color: '#fff', flexShrink: 0 }}>
            {profile.initials}
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: '500', color: 'var(--text)', marginBottom: '2px' }}>Bonjour, {profile.name.split(' ')[0]} 👋</h1>
            <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Membre depuis {profile.joinDate} · {profile.sector}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '32px', alignItems: 'start' }}>

          {/* Sidebar navigation */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', position: 'sticky', top: '80px' }}>
            {tabs.map(t => (
              <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 14px', borderRadius: '7px', border: 'none', textAlign: 'left',
                background: activeTab === t.key ? 'var(--red-muted)' : 'transparent',
                color: activeTab === t.key ? 'var(--red)' : 'var(--text2)',
                fontSize: '13px', cursor: 'pointer', transition: 'background 0.2s, color 0.2s',
                fontWeight: activeTab === t.key ? '500' : '400',
              }}>
                {t.icon}{t.label}
              </button>
            ))}
            <div className="divider" style={{ margin: '12px 0' }} />
            <Link to="/deposer" className="btn-primary" style={{ justifyContent: 'center', fontSize: '12px', padding: '9px 14px' }}>
              + Nouveau projet
            </Link>
          </nav>

          {/* Contenu principal */}
          <div>

            {/* Vue d'ensemble */}
            {activeTab === 'overview' && (
              <div>
                <h2 className="section-title" style={{ marginBottom: '24px' }}>Vue d'ensemble</h2>

                {/* KPIs */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '32px' }}>
                  {[
                    { label: 'Projets soumis', value: '1', icon: <BookOpen size={16} /> },
                    { label: 'Discussions', value: '3', icon: <MessageCircle size={16} /> },
                    { label: 'Notifications', value: String(unread), icon: <Bell size={16} /> },
                  ].map((k, i) => (
                    <div key={i} className="card" style={{ padding: '20px', textAlign: 'center' }}>
                      <div style={{ color: 'var(--red)', display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>{k.icon}</div>
                      <div style={{ fontSize: '24px', fontWeight: '500', color: 'var(--text)', marginBottom: '4px' }}>{k.value}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{k.label}</div>
                    </div>
                  ))}
                </div>

                {/* Dernier projet */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)' }}>Dernier projet soumis</h3>
                    <button onClick={() => setActiveTab('projects')} style={{ fontSize: '12px', color: 'var(--red)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Voir tout <ChevronRight size={12} />
                    </button>
                  </div>
                  {(() => {
                    const p = projects[0];
                    const pct = Math.round((p.raised / p.goal) * 100);
                    const sc = statusConfig[p.status];
                    return (
                      <div className="card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                          <span className="tag tag-red">{p.sector}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: sc.color }}>{sc.icon}{sc.label}</span>
                        </div>
                        <p style={{ fontSize: '14px', fontWeight: '500', marginBottom: '12px' }}>{p.title}</p>
                        <div className="progress-bar" style={{ marginBottom: '6px' }}>
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{pct}% financé · {p.daysLeft} jours restants</p>
                      </div>
                    );
                  })()}
                </div>

                {/* Notifications récentes */}
                <div>
                  <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', marginBottom: '14px' }}>Notifications récentes</h3>
                  {notifications.slice(0, 3).map(n => (
                    <div key={n.id} style={{ display: 'flex', gap: '12px', padding: '12px 0', borderBottom: '0.5px solid var(--border)', alignItems: 'flex-start' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: n.read ? 'var(--border2)' : 'var(--red)', marginTop: '5px', flexShrink: 0 }} />
                      <div>
                        <p style={{ fontSize: '13px', color: n.read ? 'var(--text2)' : 'var(--text)', lineHeight: '1.5' }}>{n.text}</p>
                        <p style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '3px' }}>{n.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mes projets */}
            {activeTab === 'projects' && (
              <div>
                <h2 className="section-title" style={{ marginBottom: '24px' }}>Mes projets</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {projects.slice(0, 2).map(p => {
                    const pct = Math.round((p.raised / p.goal) * 100);
                    const sc = statusConfig[p.status];
                    const fmt = (n: number) => n >= 1_000_000 ? (n / 1_000_000).toFixed(1) + ' M' : (n / 1_000).toFixed(0) + ' K';
                    return (
                      <div key={p.id} className="card" style={{ padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                          <span className="tag tag-red">{p.sector}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: sc.color }}>{sc.icon}{sc.label}</span>
                        </div>
                        <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>{p.title}</h3>
                        <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '14px', lineHeight: '1.6' }}>{p.description}</p>
                        <div className="progress-bar" style={{ marginBottom: '8px' }}>
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '12px', color: 'var(--text2)' }}><strong style={{ color: 'var(--red)' }}>{pct}%</strong> — {fmt(p.raised)} FCFA</span>
                          <span style={{ fontSize: '12px', color: 'var(--text3)' }}>Obj. {fmt(p.goal)} FCFA</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                  <Link to="/deposer" className="btn-ghost" style={{ display: 'inline-flex' }}>
                    + Soumettre un nouveau projet
                  </Link>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 className="section-title">Notifications</h2>
                  {unread > 0 && (
                    <button onClick={markAllRead} style={{ fontSize: '12px', color: 'var(--red)', background: 'none', border: 'none', cursor: 'pointer' }}>
                      Tout marquer comme lu
                    </button>
                  )}
                </div>
                {notifications.map(n => (
                  <div key={n.id} onClick={() => setNotifications(ns => ns.map(x => x.id === n.id ? { ...x, read: true } : x))} style={{
                    display: 'flex', gap: '14px', padding: '16px',
                    background: n.read ? 'transparent' : 'rgba(200,16,46,0.03)',
                    borderBottom: '0.5px solid var(--border)',
                    cursor: 'pointer', transition: 'background 0.2s',
                  }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: n.read ? 'transparent' : 'var(--red)', marginTop: '5px', flexShrink: 0, border: n.read ? '1px solid var(--border2)' : 'none' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '13px', color: n.read ? 'var(--text2)' : 'var(--text)', lineHeight: '1.55', marginBottom: '4px' }}>{n.text}</p>
                      <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{n.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Profil */}
            {activeTab === 'profile' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 className="section-title">Mon profil</h2>
                  {!editing
                    ? <button className="btn-ghost" onClick={() => setEditing(true)} style={{ fontSize: '12px', padding: '7px 14px' }}>Modifier</button>
                    : <button className="btn-primary" onClick={saveProfile} style={{ fontSize: '12px', padding: '7px 14px' }}>Enregistrer</button>
                  }
                </div>

                {!editing ? (
                  <div className="card" style={{ padding: '28px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', paddingBottom: '20px', borderBottom: '0.5px solid var(--border)' }}>
                      <div style={{ width: '56px', height: '56px', background: 'var(--red)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '600', color: '#fff' }}>{profile.initials}</div>
                      <div>
                        <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text)', marginBottom: '2px' }}>{profile.name}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text3)' }}>{profile.location}</p>
                      </div>
                    </div>
                    {[
                      { label: 'Email', value: profile.email },
                      { label: 'Secteur', value: profile.sector },
                      { label: 'Bio', value: profile.bio },
                      { label: 'Membre depuis', value: profile.joinDate },
                    ].map(r => (
                      <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', padding: '12px 0', borderBottom: '0.5px solid var(--border)' }}>
                        <span style={{ fontSize: '13px', color: 'var(--text3)', flexShrink: 0 }}>{r.label}</span>
                        <span style={{ fontSize: '13px', color: 'var(--text)', textAlign: 'right' }}>{r.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card" style={{ padding: '28px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div className="form-group">
                        <label className="form-label">Nom complet</label>
                        <input className="form-input" value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-input" type="email" value={editForm.email} onChange={e => setEditForm(f => ({ ...f, email: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Localisation</label>
                        <input className="form-input" value={editForm.location} onChange={e => setEditForm(f => ({ ...f, location: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Secteur d'activité</label>
                        <input className="form-input" value={editForm.sector} onChange={e => setEditForm(f => ({ ...f, sector: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Bio</label>
                        <textarea className="form-input" value={editForm.bio} onChange={e => setEditForm(f => ({ ...f, bio: e.target.value }))} />
                      </div>
                      <button className="btn-ghost" onClick={() => setEditing(false)} style={{ justifyContent: 'center' }}>Annuler</button>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dashboard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
