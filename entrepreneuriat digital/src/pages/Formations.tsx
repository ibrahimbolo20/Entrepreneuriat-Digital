import { useState } from 'react';
import { Play, Lock, CheckCircle, Clock, Users } from 'lucide-react';

interface Formation {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  lessons: number;
  students: number;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  category: string;
  price: number;
  free: boolean;
  topics: string[];
}

const formations: Formation[] = [
  {
    id: '1',
    title: 'Créer son business plan de A à Z',
    instructor: 'Moussa Konaté',
    duration: '4h 30min',
    lessons: 12,
    students: 340,
    level: 'Débutant',
    category: 'Entrepreneuriat',
    price: 0,
    free: true,
    topics: ['Définir son modèle économique', 'Analyse de marché', 'Prévisionnel financier', 'Présentation investisseurs'],
  },
  {
    id: '2',
    title: 'Marketing digital pour PME africaines',
    instructor: 'Aïssata Bah',
    duration: '3h 15min',
    lessons: 9,
    students: 210,
    level: 'Intermédiaire',
    category: 'Marketing',
    price: 15000,
    free: false,
    topics: ['Réseaux sociaux', 'Google Ads', 'Email marketing', 'SEO de base'],
  },
  {
    id: '3',
    title: 'Lever des fonds : guide complet',
    instructor: 'Ibrahim Coulibaly',
    duration: '5h 00min',
    lessons: 15,
    students: 180,
    level: 'Avancé',
    category: 'Financement',
    price: 25000,
    free: false,
    topics: ['Types de financement', 'Préparer son pitch', 'Négocier les termes', 'Due diligence'],
  },
  {
    id: '4',
    title: 'Gestion financière pour entrepreneurs',
    instructor: 'Kadiatou Diallo',
    duration: '2h 45min',
    lessons: 8,
    students: 290,
    level: 'Débutant',
    category: 'Finance',
    price: 0,
    free: true,
    topics: ['Comptabilité de base', 'Trésorerie', 'Fiscalité', 'Tableaux de bord'],
  },
  {
    id: '5',
    title: 'Lancer son e-commerce en Afrique',
    instructor: 'Seydou Traoré',
    duration: '3h 45min',
    lessons: 11,
    students: 155,
    level: 'Intermédiaire',
    category: 'Digital',
    price: 20000,
    free: false,
    topics: ['Choisir sa plateforme', 'Paiement mobile', 'Logistique', 'Acquisition clients'],
  },
  {
    id: '6',
    title: 'No-code : créer son app sans coder',
    instructor: 'Fatoumata Keita',
    duration: '4h 00min',
    lessons: 13,
    students: 420,
    level: 'Débutant',
    category: 'Tech',
    price: 0,
    free: true,
    topics: ['Outils no-code', 'Glide & Bubble', 'Automatisation', 'Lancement MVP'],
  },
];

const categories = ['Toutes', 'Entrepreneuriat', 'Marketing', 'Financement', 'Finance', 'Digital', 'Tech'];
const levelColors: Record<string, string> = {
  'Débutant': 'tag-green',
  'Intermédiaire': 'tag-gray',
  'Avancé': 'tag-red',
};

export default function Formations() {
  const [activeCategory, setActiveCategory] = useState('Toutes');
  const [activeAccess, setActiveAccess] = useState('Tous');
  const [selected, setSelected] = useState<Formation | null>(null);

  const filtered = formations.filter(f => {
    const catOk = activeCategory === 'Toutes' || f.category === activeCategory;
    const accessOk = activeAccess === 'Tous' ||
      (activeAccess === 'Gratuit' && f.free) ||
      (activeAccess === 'Payant' && !f.free);
    return catOk && accessOk;
  });

  if (selected) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: '760px', padding: '48px 24px 80px' }}>
          <button className="btn-ghost" onClick={() => setSelected(null)} style={{ marginBottom: '28px', fontSize: '12px' }}>
            ← Retour aux formations
          </button>

          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <span className={`tag ${levelColors[selected.level]}`}>{selected.level}</span>
            <span className="tag tag-gray">{selected.category}</span>
            {selected.free
              ? <span className="tag tag-green">Gratuit</span>
              : <span className="tag tag-red">{selected.price.toLocaleString()} FCFA</span>}
          </div>

          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '400', marginBottom: '8px' }}>
            {selected.title}
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '28px' }}>
            Formateur : <strong style={{ color: 'var(--text)' }}>{selected.instructor}</strong>
          </p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '24px', marginBottom: '32px', flexWrap: 'wrap' }}>
            {[
              { icon: <Clock size={14} />, label: selected.duration },
              { icon: <Play size={14} />, label: `${selected.lessons} leçons` },
              { icon: <Users size={14} />, label: `${selected.students} apprenants` },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text2)' }}>
                <span style={{ color: 'var(--red)' }}>{s.icon}</span>{s.label}
              </div>
            ))}
          </div>

          {/* Programme */}
          <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '10px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>Programme du cours</h3>
            {selected.topics.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: i < selected.topics.length - 1 ? '0.5px solid var(--border)' : 'none' }}>
                <div style={{ width: '24px', height: '24px', background: 'var(--red-muted)', border: '0.5px solid rgba(200,16,46,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '10px', color: 'var(--red)', fontWeight: '500' }}>{i + 1}</span>
                </div>
                <span style={{ fontSize: '13px', color: 'var(--text2)' }}>{t}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          {selected.free ? (
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
              <Play size={16} /> Commencer la formation gratuitement
            </button>
          ) : (
            <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '10px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text2)' }}>Accès complet à vie</span>
                <span style={{ fontSize: '22px', fontWeight: '500', color: 'var(--text)' }}>{selected.price.toLocaleString()} FCFA</span>
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                Accéder à la formation
              </button>
              <p style={{ fontSize: '11px', color: 'var(--text3)', textAlign: 'center', marginTop: '10px' }}>
                Paiement via Mobile Money ou carte bancaire
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Header */}
      <section style={{ padding: '48px 0 40px', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: '400', marginBottom: '8px', color: 'var(--text)' }}>
            Formations
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '28px' }}>
            {formations.filter(f => f.free).length} formations gratuites · {formations.filter(f => !f.free).length} formations payantes
          </p>

          {/* Filtres */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <p style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px' }}>Catégorie</p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {categories.map(c => (
                  <button key={c} onClick={() => setActiveCategory(c)} style={{
                    padding: '5px 12px', borderRadius: '20px', fontSize: '12px', border: 'none',
                    background: activeCategory === c ? 'var(--red)' : 'var(--bg3)',
                    color: activeCategory === c ? '#fff' : 'var(--text2)',
                    cursor: 'pointer', transition: 'background 0.2s',
                  }}>{c}</button>
                ))}
              </div>
            </div>
            <div>
              <p style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px' }}>Accès</p>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['Tous', 'Gratuit', 'Payant'].map(a => (
                  <button key={a} onClick={() => setActiveAccess(a)} style={{
                    padding: '5px 12px', borderRadius: '20px', fontSize: '12px', border: 'none',
                    background: activeAccess === a ? 'var(--bg4)' : 'var(--bg3)',
                    color: activeAccess === a ? 'var(--text)' : 'var(--text2)',
                    outline: activeAccess === a ? '1px solid var(--border2)' : 'none',
                    cursor: 'pointer',
                  }}>{a}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grille */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '16px' }}>
            {filtered.map(f => (
              <div key={f.id} className="card hover-red" style={{ cursor: 'pointer' }} onClick={() => setSelected(f)}>
                {/* Thumb */}
                <div style={{ aspectRatio: '16/9', background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ width: '40px', height: '40px', background: f.free ? 'var(--red)' : 'var(--bg4)', border: f.free ? 'none' : '0.5px solid var(--border2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {f.free ? <Play size={16} color="#fff" style={{ marginLeft: '2px' }} /> : <Lock size={15} color="var(--text3)" />}
                  </div>
                  <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                    {f.free
                      ? <span className="tag tag-green">Gratuit</span>
                      : <span style={{ background: 'rgba(0,0,0,0.8)', color: 'var(--text)', fontSize: '11px', padding: '3px 8px', borderRadius: '4px', fontWeight: '500' }}>{f.price.toLocaleString()} FCFA</span>}
                  </div>
                  <span className="tag tag-gray" style={{ position: 'absolute', top: '8px', left: '8px' }}>{f.category}</span>
                </div>

                {/* Info */}
                <div style={{ padding: '16px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', lineHeight: '1.4', marginBottom: '6px' }}>{f.title}</h3>
                  <p style={{ fontSize: '11px', color: 'var(--text3)', marginBottom: '12px' }}>par {f.instructor}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px', borderTop: '0.5px solid var(--border)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}><Clock size={11} />{f.duration}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}><CheckCircle size={11} />{f.lessons} leçons</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}><Users size={11} />{f.students}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
