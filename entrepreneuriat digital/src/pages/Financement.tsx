import { useState, useEffect } from 'react';
import { ExternalLink, Calendar, DollarSign, Loader } from 'lucide-react';
import { fundingAPI } from '../services/api';

const typeLabel: Record<string, string> = { grant: 'Subvention', investor: 'Investisseur', call: 'Appel à projets' };
const typeClass: Record<string, string> = { grant: 'tag-green', investor: 'tag-red', call: 'tag-gray' };
const fundingTypes = ['Tous', 'Subventions', 'Investisseurs', 'Appels à projets'];

export default function Financement() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeType, setActiveType] = useState('Tous');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fundingAPI.getAll();
        setItems(data.funding || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = activeType === 'Tous' ? items : items.filter(f =>
    (activeType === 'Subventions' && f.type === 'grant') ||
    (activeType === 'Investisseurs' && f.type === 'investor') ||
    (activeType === 'Appels à projets' && f.type === 'call')
  );

  return (
    <div className="page">
      <section style={{ padding: '48px 0 40px', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: '400', marginBottom: '8px' }}>
            Opportunités de financement
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '24px' }}>
            Subventions, investisseurs et appels à projets sélectionnés pour vous
          </p>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {fundingTypes.map(t => (
              <button key={t} onClick={() => setActiveType(t)} style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '12px', border: 'none', background: activeType === t ? 'var(--red)' : 'var(--bg3)', color: activeType === t ? '#fff' : 'var(--text2)', cursor: 'pointer', transition: 'background 0.2s' }}>{t}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text3)' }}>
              <Loader size={24} style={{ animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
              <p style={{ fontSize: '13px' }}>Chargement...</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ fontSize: '14px', color: 'var(--red)', marginBottom: '8px' }}>{error}</p>
              <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Vérifiez que le serveur est démarré.</p>
            </div>
          ) : filtered.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '60px 0', fontSize: '14px', color: 'var(--text3)' }}>
              Aucune opportunité dans cette catégorie pour l'instant.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filtered.map((f: any) => (
                <div key={f.id} className="card" style={{ padding: '24px', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                        <span className={`tag ${typeClass[f.type] || 'tag-gray'}`}>{typeLabel[f.type] || f.type}</span>
                        <span className="tag tag-gray">{f.sector}</span>
                      </div>
                      <h3 style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text)', marginBottom: '4px' }}>{f.title}</h3>
                      <p style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '10px' }}>par {f.organization}</p>
                      <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: '1.6' }}>{f.description}</p>
                    </div>
                    <div style={{ minWidth: '180px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end', marginBottom: '8px' }}>
                        <DollarSign size={13} color="var(--red)" />
                        <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text)' }}>{f.amount}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end', marginBottom: '16px' }}>
                        <Calendar size={13} color="var(--text3)" />
                        <span style={{ fontSize: '12px', color: 'var(--text3)' }}>{f.deadline}</span>
                      </div>
                      <a href={f.link || '#'} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'inline-flex', fontSize: '12px', padding: '8px 14px' }}>
                        Postuler <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
