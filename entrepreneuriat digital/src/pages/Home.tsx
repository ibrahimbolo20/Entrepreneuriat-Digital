import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, TrendingUp, Users, Video, DollarSign, Quote, ChevronUp } from 'lucide-react';
import VideoCard from '../components/VideoCard';
import ProjectCard from '../components/ProjectCard';
import { videos } from '../data/videos';
import { projects } from '../data/projects';

const testimonials = [
  {
    name: 'Amadou Diallo',
    role: 'Fondateur AgroConnect Mali',
    location: 'Bamako',
    text: 'Grâce à Entrepreneuriat Digital, j\'ai trouvé les bons investisseurs et obtenu 3,6 M FCFA pour mon projet. La plateforme m\'a ouvert des portes que je n\'aurais jamais pu ouvrir seul.',
    initials: 'AD',
  },
  {
    name: 'Fatou Coulibaly',
    role: 'CEO TontineTech',
    location: 'Dakar',
    text: 'Les formations sont concrètes, les intervenants sont des praticiens. En 3 mois j\'ai restructuré mon business plan et décroché mon premier financement institutionnel.',
    initials: 'FC',
  },
  {
    name: 'Ibrahim Traoré',
    role: 'Co-fondateur SolarVillage',
    location: 'Ouagadougou',
    text: 'La communauté est incroyable. J\'ai trouvé mon associé technique via le forum et nos échanges avec d\'autres entrepreneurs ont transformé notre façon de piloter le projet.',
    initials: 'IT',
  },
];

export default function Home() {
  const [newsletter, setNewsletter] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showTop, setShowTop] = useState(false);

  if (typeof window !== 'undefined') {
    window.onscroll = () => setShowTop(window.scrollY > 400);
  }

  const handleSubscribe = () => {
    if (newsletter.trim() && newsletter.includes('@')) {
      setSubscribed(true);
      setNewsletter('');
    }
  };

  return (
    <div className="page">

      {/* ── Hero ── */}
      <section style={{ borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '440px' }} className="hero-grid">
            {/* Gauche */}
            <div style={{ padding: '60px 48px 60px 0', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '0.5px solid var(--border)' }}>
              <div className="live-badge" style={{ marginBottom: '20px', width: 'fit-content' }}>
                <div className="live-dot" />
                <span>En direct</span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(30px, 4vw, 46px)', fontWeight: '400', lineHeight: '1.15', marginBottom: '10px', color: 'var(--text)' }}>
                Le média qui <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>propulse</em><br />les entrepreneurs
              </h1>
              <p style={{ fontSize: '11px', color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '1.4px', fontWeight: '500', marginBottom: '16px' }}>
                Initiative · Réalisation · Développement
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: '1.75', marginBottom: '32px', maxWidth: '380px' }}>
                Interviews, débats et formations pour les entrepreneurs africains. Connectez-vous aux investisseurs, déposez vos projets et accédez aux financements.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/webtv" className="btn-primary"><Play size={14} /> Regarder le live</Link>
                <Link to="/deposer" className="btn-ghost">Soumettre un projet <ArrowRight size={14} /></Link>
              </div>
            </div>

            {/* Droite — Player */}
            <div style={{ background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 0 40px 48px' }}>
              <div style={{ width: '100%', maxWidth: '400px' }}>
                <div style={{ aspectRatio: '16/9', background: 'var(--bg3)', borderRadius: '10px', border: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(200,16,46,0.06) 0%, transparent 70%)' }} />
                  <div style={{ width: '56px', height: '56px', background: 'var(--red)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, cursor: 'pointer', boxShadow: '0 0 0 14px rgba(200,16,46,0.08)' }}>
                    <Play size={22} color="#fff" style={{ marginLeft: '3px' }} />
                  </div>
                  <div style={{ position: 'absolute', bottom: '10px', right: '10px', background: 'var(--red)', borderRadius: '4px', padding: '3px 8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ width: '5px', height: '5px', background: '#fff', borderRadius: '50%', animation: 'pulse-dot 1.4s ease infinite' }} />
                    <span style={{ fontSize: '10px', color: '#fff', fontWeight: '500', letterSpacing: '0.5px' }}>EN DIRECT</span>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text3)', textAlign: 'center', marginTop: '10px' }}>
                  Entrepreneuriat Digital — Émission du jour
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ borderBottom: '0.5px solid var(--border)', background: 'var(--bg2)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="stats-grid">
            {[
              { icon: <Users size={18} />, value: '2 400+', label: 'Membres' },
              { icon: <TrendingUp size={18} />, value: '138', label: 'Projets déposés' },
              { icon: <DollarSign size={18} />, value: '47 M FCFA', label: 'Financés' },
              { icon: <Video size={18} />, value: '62', label: 'Vidéos en ligne' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '20px 24px', textAlign: 'center', borderRight: i < 3 ? '0.5px solid var(--border)' : 'none' }}>
                <div style={{ color: 'var(--red)', display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>{s.icon}</div>
                <div style={{ fontSize: '22px', fontWeight: '500', color: 'var(--text)', marginBottom: '2px' }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Replays ── */}
      <section className="section" style={{ borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
            <h2 className="section-title">Derniers lives enregistrés</h2>
            <Link to="/webtv" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--red)' }}>
              Voir tout <ArrowRight size={13} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {videos.slice(0, 3).map(v => <VideoCard key={v.id} video={v} />)}
          </div>
        </div>
      </section>

      {/* ── Projets ── */}
      <section className="section" style={{ borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
            <h2 className="section-title">Projets en recherche de financement</h2>
            <Link to="/projets" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--red)' }}>
              Tous les projets <ArrowRight size={13} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {projects.slice(0, 2).map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        </div>
      </section>

      {/* ── Témoignages ── */}
      <section className="section" style={{ background: 'var(--bg2)', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '8px' }}>Ils ont réussi grâce à la plateforme</h2>
          <p style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '28px', paddingLeft: '13px' }}>
            Leurs mots, leurs résultats.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ padding: '24px' }}>
                <Quote size={20} color="var(--red)" style={{ opacity: 0.6, marginBottom: '12px' }} />
                <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: '1.75', marginBottom: '20px', fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '14px', borderTop: '0.5px solid var(--border)' }}>
                  <div style={{ width: '36px', height: '36px', background: 'var(--red)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600', color: '#fff', flexShrink: 0 }}>
                    {t.initials}
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text)', marginBottom: '1px' }}>{t.name}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text3)' }}>{t.role} · {t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA + Newsletter ── */}
      <section style={{ padding: '60px 0', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }} className="cta-grid">
            <div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: '400', marginBottom: '12px', color: 'var(--text)' }}>
                Prêt à financer votre projet ?
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: '1.75', marginBottom: '24px' }}>
                Accédez à des subventions, investisseurs et appels à projets sélectionnés pour les entrepreneurs africains.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/deposer" className="btn-primary">Déposer mon projet</Link>
                <Link to="/financement" className="btn-ghost">Explorer les financements</Link>
              </div>
            </div>
            {/* Newsletter inline */}
            <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '12px', padding: '28px' }}>
              <p style={{ fontSize: '11px', color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: '500', marginBottom: '8px' }}>Newsletter</p>
              <h3 style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text)', marginBottom: '8px' }}>Ne ratez aucune opportunité</h3>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: '1.65', marginBottom: '16px' }}>
                Opportunités de financement, replays et conseils chaque semaine dans votre boîte mail.
              </p>
              {subscribed ? (
                <div style={{ textAlign: 'center', padding: '16px', background: 'rgba(74,222,128,0.06)', border: '0.5px solid rgba(74,222,128,0.2)', borderRadius: '8px' }}>
                  <p style={{ fontSize: '13px', color: '#4ade80' }}>✓ Vous êtes abonné. Merci !</p>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <input
                    className="form-input"
                    type="email"
                    placeholder="votre@email.com"
                    value={newsletter}
                    onChange={e => setNewsletter(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                    style={{ flex: 1, minWidth: '160px', fontSize: '13px' }}
                  />
                  <button className="btn-primary" onClick={handleSubscribe} style={{ flexShrink: 0, fontSize: '13px' }}>
                    S'abonner
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bouton retour en haut */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Retour en haut"
          style={{
            position: 'fixed', bottom: '28px', right: '28px', zIndex: 99,
            width: '42px', height: '42px', background: 'var(--red)',
            border: 'none', borderRadius: '50%', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', boxShadow: '0 4px 16px rgba(200,16,46,0.3)',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <ChevronUp size={18} />
        </button>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hero-grid, .cta-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .hero-grid > div:first-child { padding-right: 0 !important; border-right: none !important; border-bottom: 0.5px solid var(--border); padding-bottom: 32px !important; }
          .hero-grid > div:last-child { padding-left: 0 !important; }
        }
      `}</style>
    </div>
  );
}
