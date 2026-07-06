import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, ArrowUpDown, Loader } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import { projectsAPI } from '../services/api';
import type { Project } from '../types';

const sectors = ['Tous', 'Agrotech', 'Fintech', 'Éducation', 'Santé', 'Énergie', 'Commerce', 'Tech', 'Autre'];
type SortKey = 'default' | 'pct' | 'amount' | 'days';

// Adapte la réponse DB au type Project du frontend
const toProject = (r: any): Project => ({
  id: String(r.id), title: r.title, description: r.description,
  sector: r.sector, location: r.location || '',
  author: r.author_name,
  goal: Number(r.goal), raised: Number(r.raised), daysLeft: r.days_left,
  status: r.status,
});

export default function Projets() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSector, setActiveSector] = useState('Tous');
  const [activeStatus, setActiveStatus] = useState('Tous');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('default');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await projectsAPI.getAll();
        setAllProjects((data.projects || []).map(toProject));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    let list = allProjects.filter(p => {
      const sectorOk = activeSector === 'Tous' || p.sector === activeSector;
      const statusOk = activeStatus === 'Tous' ||
        (activeStatus === 'En cours' && (p.status === 'review' || p.status === 'submitted')) ||
        (activeStatus === 'Financés' && p.status === 'funded');
      const searchOk = search.trim() === '' ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.sector.toLowerCase().includes(search.toLowerCase());
      return sectorOk && statusOk && searchOk;
    });
    if (sortKey === 'pct')    list = [...list].sort((a, b) => (b.raised / b.goal) - (a.raised / a.goal));
    if (sortKey === 'amount') list = [...list].sort((a, b) => b.goal - a.goal);
    if (sortKey === 'days')   list = [...list].sort((a, b) => a.daysLeft - b.daysLeft);
    return list;
  }, [allProjects, activeSector, activeStatus, search, sortKey]);

  const totalRaised = allProjects.reduce((acc, p) => acc + p.raised, 0);

  return (
    <div className="page">
      <section style={{ padding: '48px 0 32px', borderBottom: '0.5px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: '400', color: 'var(--text)', marginBottom: '6px' }}>
                Projets entrepreneurs
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--text2)' }}>
                {allProjects.length} projets · {(totalRaised / 1_000_000).toFixed(1)} M FCFA collectés
              </p>
            </div>
            <Link to="/deposer" className="btn-primary"><Plus size={15} /> Déposer un projet</Link>
          </div>

          {/* Recherche */}
          <div style={{ position: 'relative', marginBottom: '20px' }}>
            <Search size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)', pointerEvents: 'none' }} />
            <input className="form-input" placeholder="Rechercher un projet, secteur, mot-clé..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '38px', fontSize: '13px' }} />
          </div>

          {/* Filtres */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px' }}>Secteur</p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {sectors.map(s => (
                  <button key={s} onClick={() => setActiveSector(s)} style={{ padding: '5px 12px', borderRadius: '20px', fontSize: '12px', border: 'none', background: activeSector === s ? 'var(--red)' : 'var(--bg3)', color: activeSector === s ? '#fff' : 'var(--text2)', cursor: 'pointer', transition: 'background 0.2s' }}>{s}</button>
                ))}
              </div>
            </div>
            <div>
              <p style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px' }}>Statut</p>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['Tous', 'En cours', 'Financés'].map(s => (
                  <button key={s} onClick={() => setActiveStatus(s)} style={{ padding: '5px 12px', borderRadius: '20px', fontSize: '12px', border: 'none', background: activeStatus === s ? 'var(--bg4)' : 'var(--bg3)', color: activeStatus === s ? 'var(--text)' : 'var(--text2)', outline: activeStatus === s ? '1px solid var(--border2)' : 'none', cursor: 'pointer' }}>{s}</button>
                ))}
              </div>
            </div>
            <div style={{ marginLeft: 'auto' }}>
              <p style={{ fontSize: '11px', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '8px' }}>Trier</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ArrowUpDown size={13} color="var(--text3)" />
                <select className="form-input" value={sortKey} onChange={e => setSortKey(e.target.value as SortKey)} style={{ fontSize: '12px', padding: '5px 10px', width: 'auto' }}>
                  <option value="default">Par défaut</option>
                  <option value="pct">% Financé</option>
                  <option value="amount">Montant objectif</option>
                  <option value="days">Jours restants</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text3)' }}>
              <Loader size={24} style={{ animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
              <p style={{ fontSize: '13px' }}>Chargement des projets...</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ fontSize: '14px', color: 'var(--red)', marginBottom: '8px' }}>{error}</p>
              <p style={{ fontSize: '12px', color: 'var(--text3)' }}>Vérifiez que le serveur est démarré.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ fontSize: '14px', color: 'var(--text3)', marginBottom: '16px' }}>Aucun projet trouvé.</p>
              <Link to="/deposer" className="btn-primary" style={{ display: 'inline-flex' }}><Plus size={15} /> Déposer le premier</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
              {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          )}
        </div>
      </section>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
