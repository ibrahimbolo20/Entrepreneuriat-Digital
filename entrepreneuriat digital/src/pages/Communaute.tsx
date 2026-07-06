import { useState } from 'react';
import { MessageCircle, ThumbsUp, Eye, Plus, X, Send } from 'lucide-react';

interface Post {
  id: string;
  author: string;
  initials: string;
  title: string;
  body: string;
  category: string;
  likes: number;
  replies: number;
  views: number;
  date: string;
  pinned?: boolean;
}

const initialPosts: Post[] = [
  {
    id: '1',
    author: 'Amadou Diallo',
    initials: 'AD',
    title: 'Comment trouver des premiers clients sans budget marketing ?',
    body: 'Je viens de lancer mon activité de conseil en gestion et j\'ai du mal à trouver mes premiers clients sans dépenser en pub. Quelles stratégies avez-vous utilisées pour démarrer ?',
    category: 'Marketing',
    likes: 24,
    replies: 8,
    views: 142,
    date: '20 mai 2026',
    pinned: true,
  },
  {
    id: '2',
    author: 'Fatou Coulibaly',
    initials: 'FC',
    title: 'Retour d\'expérience : lever des fonds auprès de la diaspora',
    body: 'Après 6 mois de démarches, j\'ai réussi à lever 8 millions FCFA auprès de la diaspora malienne en France. Je partage ici ma méthode complète.',
    category: 'Financement',
    likes: 51,
    replies: 19,
    views: 380,
    date: '18 mai 2026',
    pinned: true,
  },
  {
    id: '3',
    author: 'Ibrahim Traoré',
    initials: 'IT',
    title: 'Quels outils no-code recommandez-vous pour une startup agrotech ?',
    body: 'Je construis une plateforme de mise en relation agriculteurs/acheteurs. J\'hésite entre Glide, Bubble et Adalo. Des retours d\'expérience ?',
    category: 'Tech',
    likes: 16,
    replies: 11,
    views: 98,
    date: '15 mai 2026',
  },
  {
    id: '4',
    author: 'Mariam Keita',
    initials: 'MK',
    title: 'Comment structurer juridiquement sa startup au Mali ?',
    body: 'SARL, SA, SAS... Je suis perdue avec les formes juridiques. Quels sont les avantages de chaque structure pour une startup tech ?',
    category: 'Juridique',
    likes: 33,
    replies: 14,
    views: 210,
    date: '12 mai 2026',
  },
  {
    id: '5',
    author: 'Seydou Koné',
    initials: 'SK',
    title: 'Partenariat recherché : développeur mobile pour app de livraison',
    body: 'Entrepreneur avec expérience opérationnelle dans la logistique, je cherche un développeur mobile (React Native ou Flutter) pour co-fonder une startup.',
    category: 'Partenariat',
    likes: 9,
    replies: 6,
    views: 67,
    date: '10 mai 2026',
  },
];

const postCategories = ['Toutes', 'Marketing', 'Financement', 'Tech', 'Juridique', 'Partenariat', 'Général'];
const categoryColors: Record<string, string> = {
  Marketing: 'tag-red',
  Financement: 'tag-green',
  Tech: 'tag-gray',
  Juridique: 'tag-gray',
  Partenariat: 'tag-gray',
  Général: 'tag-gray',
};

export default function Communaute() {
  const [activeCategory, setActiveCategory] = useState('Toutes');
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [showForm, setShowForm] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newCategory, setNewCategory] = useState('Général');
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const filtered = activeCategory === 'Toutes'
    ? posts
    : posts.filter(p => p.category === activeCategory);

  const handleLike = (id: string) => {
    if (likedIds.has(id)) return;
    setLikedIds(prev => new Set([...prev, id]));
    setPosts(ps => ps.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  const handlePost = () => {
    if (!newTitle.trim() || !newBody.trim()) return;
    const p: Post = {
      id: Date.now().toString(),
      author: 'Vous',
      initials: 'VS',
      title: newTitle,
      body: newBody,
      category: newCategory,
      likes: 0,
      replies: 0,
      views: 1,
      date: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
    };
    setPosts(ps => [p, ...ps]);
    setNewTitle('');
    setNewBody('');
    setNewCategory('Général');
    setShowForm(false);
  };

  if (selectedPost) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: '720px', padding: '48px 24px 80px' }}>
          <button className="btn-ghost" onClick={() => setSelectedPost(null)} style={{ marginBottom: '28px', fontSize: '12px' }}>
            ← Retour au forum
          </button>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
            <span className={`tag ${categoryColors[selectedPost.category] || 'tag-gray'}`}>{selectedPost.category}</span>
            {selectedPost.pinned && <span className="tag tag-red">Épinglé</span>}
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: '400', marginBottom: '16px' }}>
            {selectedPost.title}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
            <div style={{ width: '32px', height: '32px', background: 'var(--red)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '600', color: '#fff' }}>
              {selectedPost.initials}
            </div>
            <span style={{ fontSize: '13px', color: 'var(--text2)' }}>{selectedPost.author}</span>
            <span style={{ fontSize: '12px', color: 'var(--text3)' }}>·</span>
            <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{selectedPost.date}</span>
          </div>
          <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '10px', padding: '24px', marginBottom: '24px' }}>
            <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: '1.75' }}>{selectedPost.body}</p>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button onClick={() => handleLike(selectedPost.id)} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: likedIds.has(selectedPost.id) ? 'var(--red-muted)' : 'var(--bg3)', border: `0.5px solid ${likedIds.has(selectedPost.id) ? 'rgba(200,16,46,0.3)' : 'var(--border2)'}`, borderRadius: '20px', padding: '6px 14px', fontSize: '12px', color: likedIds.has(selectedPost.id) ? 'var(--red)' : 'var(--text2)', cursor: 'pointer' }}>
              <ThumbsUp size={13} /> {posts.find(p => p.id === selectedPost.id)?.likes}
            </button>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text3)' }}>
              <Eye size={13} />{selectedPost.views} vues
            </span>
          </div>
          <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '0.5px solid var(--border)' }}>
            <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '16px' }}>💬 {selectedPost.replies} réponses dans cette discussion</p>
            <div style={{ background: 'var(--bg3)', border: '0.5px solid var(--border)', borderRadius: '8px', padding: '16px', display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
              <textarea className="form-input" placeholder="Votre réponse..." style={{ flex: 1, minHeight: '80px', background: 'transparent', border: 'none', padding: '0', resize: 'none' }} />
              <button className="btn-primary" style={{ padding: '8px 12px', flexShrink: 0 }}><Send size={14} /></button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Header */}
      <section style={{ padding: '48px 0 40px', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: '400', marginBottom: '8px' }}>
                Communauté
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--text2)' }}>
                {posts.length} discussions · Partagez, posez vos questions, collaborez
              </p>
            </div>
            <button className="btn-primary" onClick={() => setShowForm(true)}>
              <Plus size={15} /> Nouvelle discussion
            </button>
          </div>

          {/* Filtres */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {postCategories.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)} style={{
                padding: '5px 12px', borderRadius: '20px', fontSize: '12px', border: 'none',
                background: activeCategory === c ? 'var(--red)' : 'var(--bg3)',
                color: activeCategory === c ? '#fff' : 'var(--text2)',
                cursor: 'pointer', transition: 'background 0.2s',
              }}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal nouvelle discussion */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '12px', padding: '32px', width: '100%', maxWidth: '560px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '500' }}>Nouvelle discussion</h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Catégorie</label>
                <select className="form-input" value={newCategory} onChange={e => setNewCategory(e.target.value)}>
                  {postCategories.filter(c => c !== 'Toutes').map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Titre *</label>
                <input className="form-input" placeholder="Votre question ou sujet..." value={newTitle} onChange={e => setNewTitle(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Contenu *</label>
                <textarea className="form-input" placeholder="Développez votre question ou sujet..." value={newBody} onChange={e => setNewBody(e.target.value)} style={{ minHeight: '120px' }} />
              </div>
              <button className="btn-primary" onClick={handlePost} style={{ justifyContent: 'center', padding: '12px' }}>
                Publier la discussion
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Liste des posts */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {filtered.map((post, i) => (
              <div key={post.id} onClick={() => setSelectedPost(post)} style={{
                padding: '20px 0',
                borderBottom: '0.5px solid var(--border)',
                cursor: 'pointer',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '16px',
                alignItems: 'center',
              }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.01)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    {post.pinned && <span className="tag tag-red">Épinglé</span>}
                    <span className={`tag ${categoryColors[post.category] || 'tag-gray'}`}>{post.category}</span>
                  </div>
                  <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', marginBottom: '6px', lineHeight: '1.4' }}>{post.title}</h3>
                  <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: '1.5', marginBottom: '10px', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {post.body}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '20px', height: '20px', background: 'var(--bg4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: 'var(--text2)', fontWeight: '600' }}>{post.initials}</div>
                      <span style={{ fontSize: '11px', color: 'var(--text3)' }}>{post.author}</span>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--text3)' }}>{post.date}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', minWidth: '80px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}><MessageCircle size={12} />{post.replies}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}><ThumbsUp size={12} />{post.likes}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}><Eye size={12} />{post.views}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
