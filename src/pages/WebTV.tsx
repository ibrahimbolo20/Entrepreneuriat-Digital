import { useState } from 'react';
import { ExternalLink, Calendar, ChevronUp } from 'lucide-react';
import VideoCard from '../components/VideoCard';
import { videos, categories } from '../data/videos';

const upcomingLives = [
  { title: 'Comment pitcher devant des investisseurs', date: '26 mai 2026', time: '18h00', guest: 'Moussa Konaté, Partner chez Partech Africa' },
  { title: 'Financement agricole : les nouvelles opportunités 2026', date: '2 juin 2026', time: '17h30', guest: 'Dr. Aïssata Bah, WAAPP' },
  { title: 'No-code & IA pour les entrepreneurs africains', date: '9 juin 2026', time: '19h00', guest: 'Seydou Traoré, fondateur TechMali' },
];

export default function WebTV() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [showTop, setShowTop] = useState(false);

  if (typeof window !== 'undefined') {
    window.onscroll = () => setShowTop(window.scrollY > 400);
  }

  const filtered = activeCategory === 'Tous'
    ? videos
    : videos.filter(v => v.category === activeCategory);

  return (
    <div className="page">
      {/* Header */}
      <section style={{ padding: '48px 0 0', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div className="live-badge" style={{ marginBottom: '14px', width: 'fit-content' }}>
                <div className="live-dot" /><span>En direct maintenant</span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: '400', color: 'var(--text)', marginBottom: '6px' }}>
                Web TV — Entrepreneuriat Digital
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--text2)' }}>Interviews, débats et formations en direct et en replay</p>
            </div>
            <a href="https://youtube.com/@entrepreneuriatdigital" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
              <ExternalLink size={13} /> Ouvrir sur YouTube
            </a>
          </div>

          {/* Lecteur YouTube réel */}
          <div style={{ borderRadius: '10px 10px 0 0', overflow: 'hidden', border: '0.5px solid var(--border)', borderBottom: 'none', background: 'var(--bg3)' }}>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                src="https://www.youtube.com/embed/live_stream?channel=UCxxxxxxxxxxxxxxxxxxxxxx&autoplay=0"
                title="Entrepreneuriat Digital — Live"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          </div>
          <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderTop: 'none', borderRadius: '0 0 10px 10px', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0' }}>
            <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Entrepreneuriat Digital — Émission du jour</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', background: 'var(--red)', borderRadius: '50%', animation: 'pulse-dot 1.4s infinite' }} />
              <span style={{ fontSize: '11px', color: 'var(--red)', fontWeight: '500', letterSpacing: '0.5px' }}>EN DIRECT</span>
            </div>
          </div>
        </div>
      </section>

      {/* Calendrier prochains lives */}
      <section style={{ padding: '40px 0', borderBottom: '0.5px solid var(--border)', background: 'var(--bg2)' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '20px' }}>Prochains lives</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {upcomingLives.map((l, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 1fr auto', alignItems: 'center', gap: '20px', padding: '16px 0', borderBottom: i < upcomingLives.length - 1 ? '0.5px solid var(--border)' : 'none' }}>
                <div style={{ background: 'var(--bg3)', border: '0.5px solid var(--border)', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                  <p style={{ fontSize: '11px', color: 'var(--red)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>
                    <Calendar size={10} style={{ verticalAlign: 'middle', marginRight: '3px' }} />
                    {l.date.split(' ').slice(0, 2).join(' ')}
                  </p>
                  <p style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text)' }}>{l.time}</p>
                </div>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', marginBottom: '4px' }}>{l.title}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Invité : {l.guest}</p>
                </div>
                <button className="btn-ghost" style={{ fontSize: '11px', padding: '6px 12px', whiteSpace: 'nowrap' }}>
                  Me rappeler
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Replays */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h2 className="section-title">Lives enregistrés</h2>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                  padding: '5px 13px', borderRadius: '20px', fontSize: '12px', border: 'none',
                  background: activeCategory === cat ? 'var(--red)' : 'var(--bg3)',
                  color: activeCategory === cat ? '#fff' : 'var(--text2)',
                  cursor: 'pointer', transition: 'background 0.2s',
                }}>{cat}</button>
              ))}
            </div>
          </div>
          {filtered.length === 0 ? (
            <p style={{ color: 'var(--text3)', fontSize: '14px', textAlign: 'center', padding: '40px 0' }}>
              Aucune vidéo dans cette catégorie.
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {filtered.map(v => <VideoCard key={v.id} video={v} />)}
            </div>
          )}
        </div>
      </section>

      {/* Bouton retour en haut */}
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Retour en haut"
          style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 99, width: '42px', height: '42px', background: 'var(--red)', border: 'none', borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 16px rgba(200,16,46,0.3)' }}>
          <ChevronUp size={18} />
        </button>
      )}
    </div>
  );
}
