import { useState, useEffect, useRef } from 'react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';

interface Article {
  id: string; title: string; excerpt: string; body: string;
  author: string; date: string; readTime: string; category: string; featured?: boolean;
}

const articles: Article[] = [
  { id: '1', title: 'Les 5 erreurs fatales des entrepreneurs africains qui cherchent des financements', excerpt: 'Un dossier incomplet, un pitch mal préparé, une valorisation irréaliste... Voici les erreurs les plus fréquentes et comment les éviter pour maximiser vos chances auprès des investisseurs.', body: '', author: 'Équipe ED', date: '21 mai 2026', readTime: '6 min', category: 'Financement', featured: true },
  { id: '2', title: 'Comment le mobile money transforme l\'entrepreneuriat en Afrique de l\'Ouest', excerpt: 'Wave, Orange Money, Moov Money... Ces outils ne sont plus seulement des moyens de paiement. Ils deviennent le fondement de nouveaux modèles économiques durables.', body: '', author: 'Ibrahim Coulibaly', date: '18 mai 2026', readTime: '5 min', category: 'Fintech', featured: true },
  { id: '3', title: 'Agrotech : les startups qui révolutionnent l\'agriculture au Mali', excerpt: 'De l\'analyse des sols par satellite à la mise en relation directe agriculteurs-acheteurs, l\'innovation agricole est en marche dans toute la sous-région.', body: '', author: 'Mariam Keita', date: '15 mai 2026', readTime: '8 min', category: 'Agrotech' },
  { id: '4', title: 'Guide complet : créer une SARL au Mali en 2026', excerpt: 'Démarches administratives, coûts, délais, avantages fiscaux... Tout ce qu\'il faut savoir pour immatriculer votre entreprise rapidement et légalement.', body: '', author: 'Équipe ED', date: '12 mai 2026', readTime: '10 min', category: 'Juridique' },
  { id: '5', title: 'Diaspora et investissement : financer un projet depuis l\'étranger', excerpt: 'La diaspora africaine transfère 50 milliards de dollars par an. Comment canaliser cette richesse vers des projets entrepreneuriaux bien structurés ?', body: '', author: 'Fatou Coulibaly', date: '8 mai 2026', readTime: '7 min', category: 'Financement' },
  { id: '6', title: 'Les meilleurs outils gratuits pour gérer votre startup en 2026', excerpt: 'Notion, Wave, Trello, Canva, Mailchimp... Une sélection d\'outils accessibles pour piloter votre activité sans se ruiner dès le départ.', body: '', author: 'Seydou Traoré', date: '5 mai 2026', readTime: '4 min', category: 'Outils' },
];

const blogCategories = ['Tous', 'Financement', 'Fintech', 'Agrotech', 'Juridique', 'Outils'];

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div style={{ position: 'fixed', top: '64px', left: 0, right: 0, height: '2px', background: 'var(--border)', zIndex: 99 }}>
      <div style={{ height: '100%', background: 'var(--red)', width: `${progress}%`, transition: 'width 0.1s linear' }} />
    </div>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [selected, setSelected] = useState<Article | null>(null);
  const [newsletter, setNewsletter] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featured = articles.filter(a => a.featured);
  const rest = articles.filter(a => !a.featured);
  const filteredRest = activeCategory === 'Tous' ? rest : articles.filter(a => !a.featured && a.category === activeCategory);
  const filteredFeatured = activeCategory === 'Tous' ? featured : [];

  if (selected) {
    return (
      <div className="page">
        <ReadingProgress />
        <div className="container" style={{ maxWidth: '680px', padding: '48px 24px 80px' }}>
          <button className="btn-ghost" onClick={() => setSelected(null)} style={{ marginBottom: '28px', fontSize: '12px' }}>
            ← Retour au blog
          </button>
          <span className="tag tag-red" style={{ marginBottom: '16px', display: 'inline-block' }}>{selected.category}</span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(22px, 3vw, 34px)', fontWeight: '400', lineHeight: '1.25', marginBottom: '20px' }}>
            {selected.title}
          </h1>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '0.5px solid var(--border)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text3)' }}><User size={12} />{selected.author}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text3)' }}><Calendar size={12} />{selected.date}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: 'var(--text3)' }}><Clock size={12} />{selected.readTime} de lecture</span>
          </div>
          <p style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: '1.85', marginBottom: '24px', fontStyle: 'italic' }}>{selected.excerpt}</p>
          <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: '1.9' }}>
            Cet article est en cours de rédaction. Abonnez-vous à notre newsletter pour être notifié dès sa publication.
          </p>
          <div style={{ marginTop: '40px', background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '10px', padding: '24px' }}>
            <p style={{ fontSize: '11px', color: 'var(--red)', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: '500', marginBottom: '6px' }}>Newsletter</p>
            <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '14px' }}>Ne ratez aucun article. Rejoignez 2 400+ entrepreneurs abonnés.</p>
            {subscribed ? (
              <p style={{ fontSize: '13px', color: '#4ade80' }}>✓ Merci ! Vous êtes abonné.</p>
            ) : (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <input className="form-input" type="email" placeholder="votre@email.com" value={newsletter} onChange={e => setNewsletter(e.target.value)} style={{ flex: 1, minWidth: '180px', fontSize: '13px' }} />
                <button className="btn-primary" onClick={() => newsletter.includes('@') && setSubscribed(true)} style={{ fontSize: '13px' }}>S'abonner</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <ReadingProgress />

      {/* Header */}
      <section style={{ padding: '48px 0 36px', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: '400', marginBottom: '6px' }}>
            Actualités & Conseils
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '22px' }}>
            Articles, guides et ressources pour les entrepreneurs africains
          </p>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {blogCategories.map(c => (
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

      {/* À la une */}
      {filteredFeatured.length > 0 && (
        <section style={{ padding: '40px 0', borderBottom: '0.5px solid var(--border)' }}>
          <div className="container">
            <h2 className="section-title" style={{ marginBottom: '20px' }}>À la une</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
              {filteredFeatured.map(a => (
                <div key={a.id} className="card hover-red" style={{ padding: '28px', cursor: 'pointer', borderLeft: '3px solid var(--red)' }} onClick={() => setSelected(a)}>
                  <span className="tag tag-red" style={{ marginBottom: '14px', display: 'inline-block' }}>{a.category}</span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: '400', lineHeight: '1.35', marginBottom: '10px', color: 'var(--text)' }}>{a.title}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: '1.65', marginBottom: '20px' }}>{a.excerpt}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={11} />{a.date}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={11} />{a.readTime}</span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--red)', display: 'flex', alignItems: 'center', gap: '4px' }}>Lire <ArrowRight size={12} /></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tous les articles */}
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '20px' }}>
            {activeCategory === 'Tous' ? 'Tous les articles' : activeCategory}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {(activeCategory === 'Tous' ? filteredRest : articles.filter(a => a.category === activeCategory)).map((a, i, arr) => (
              <div key={a.id} onClick={() => setSelected(a)} style={{
                padding: '18px 0', borderBottom: i < arr.length - 1 ? '0.5px solid var(--border)' : 'none',
                cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px',
              }}
                onMouseEnter={e => (e.currentTarget.style.paddingLeft = '6px')}
                onMouseLeave={e => (e.currentTarget.style.paddingLeft = '0')}
                style2={{ transition: 'padding 0.2s' }}
              >
                <div style={{ flex: 1 }}>
                  <span className="tag tag-gray" style={{ marginBottom: '7px', display: 'inline-block' }}>{a.category}</span>
                  <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', marginBottom: '5px', lineHeight: '1.4' }}>{a.title}</h3>
                  <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: '1.5', marginBottom: '7px', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.excerpt}</p>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: '3px' }}><User size={11} />{a.author}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: '3px' }}><Calendar size={11} />{a.date}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: '3px' }}><Clock size={11} />{a.readTime}</span>
                  </div>
                </div>
                <ArrowRight size={15} color="var(--text3)" style={{ flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
