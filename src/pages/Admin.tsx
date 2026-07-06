import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Pencil, Trash2, Eye, EyeOff, Check, X, Loader, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { projectsAPI, fundingAPI, formationsAPI } from '../services/api';

type Tab = 'projects' | 'funding' | 'formations';

// ── Helpers ────────────────────────────────────────────────────────────────────
const statusLabel: Record<string, string> = {
  submitted: 'Soumis', review: 'En analyse', funded: 'Financé', rejected: 'Refusé',
};
const typeLabel: Record<string, string> = {
  grant: 'Subvention', investor: 'Investisseur', call: 'Appel à projets',
};

function Toast({ msg, ok }: { msg: string; ok: boolean }) {
  return (
    <div style={{
      position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)',
      background: ok ? 'rgba(74,222,128,0.1)' : 'rgba(200,16,46,0.1)',
      border: `0.5px solid ${ok ? 'rgba(74,222,128,0.3)' : 'rgba(200,16,46,0.3)'}`,
      borderRadius: '8px', padding: '10px 20px', zIndex: 300,
      display: 'flex', alignItems: 'center', gap: '8px',
      color: ok ? '#4ade80' : 'var(--red)', fontSize: '13px',
    }}>
      {ok ? <Check size={14} /> : <AlertCircle size={14} />} {msg}
    </div>
  );
}

// ── Formulaire Projet ──────────────────────────────────────────────────────────
function ProjectForm({ initial, onSave, onCancel, loading }: any) {
  const [f, setF] = useState(initial || { title: '', description: '', sector: '', location: '', author_name: '', goal: '', raised: 0, days_left: 30, status: 'review' });
  const set = (k: string, v: any) => setF((p: any) => ({ ...p, [k]: v }));
  const sectors = ['Agrotech', 'Fintech', 'Éducation', 'Santé', 'Énergie', 'Commerce', 'Tech', 'Autre'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="form-group"><label className="form-label">Titre *</label>
        <input className="form-input" value={f.title} onChange={e => set('title', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Description *</label>
        <textarea className="form-input" value={f.description} onChange={e => set('description', e.target.value)} style={{ minHeight: '80px' }} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group"><label className="form-label">Secteur *</label>
          <select className="form-input" value={f.sector} onChange={e => set('sector', e.target.value)}>
            <option value="">Choisir</option>
            {sectors.map(s => <option key={s}>{s}</option>)}
          </select></div>
        <div className="form-group"><label className="form-label">Porteur de projet *</label>
          <input className="form-input" value={f.author_name} onChange={e => set('author_name', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Localisation</label>
          <input className="form-input" value={f.location} onChange={e => set('location', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Statut</label>
          <select className="form-input" value={f.status} onChange={e => set('status', e.target.value)}>
            {Object.entries(statusLabel).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></div>
        <div className="form-group"><label className="form-label">Objectif (FCFA) *</label>
          <input className="form-input" type="number" value={f.goal} onChange={e => set('goal', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Collecté (FCFA)</label>
          <input className="form-input" type="number" value={f.raised} onChange={e => set('raised', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Jours restants</label>
          <input className="form-input" type="number" value={f.days_left} onChange={e => set('days_left', e.target.value)} /></div>
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
        <button className="btn-ghost" onClick={onCancel} style={{ fontSize: '13px' }}>Annuler</button>
        <button className="btn-primary" onClick={() => onSave(f)} disabled={loading} style={{ fontSize: '13px' }}>
          {loading ? <Loader size={13} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={13} />}
          {initial?.id ? 'Mettre à jour' : 'Créer'}
        </button>
      </div>
    </div>
  );
}

// ── Formulaire Financement ─────────────────────────────────────────────────────
function FundingForm({ initial, onSave, onCancel, loading }: any) {
  const [f, setF] = useState(initial || { title: '', organization: '', type: 'grant', amount: '', deadline: '', sector: '', description: '', link: '' });
  const set = (k: string, v: any) => setF((p: any) => ({ ...p, [k]: v }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="form-group"><label className="form-label">Titre *</label>
        <input className="form-input" value={f.title} onChange={e => set('title', e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group"><label className="form-label">Organisation *</label>
          <input className="form-input" value={f.organization} onChange={e => set('organization', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Type *</label>
          <select className="form-input" value={f.type} onChange={e => set('type', e.target.value)}>
            {Object.entries(typeLabel).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></div>
        <div className="form-group"><label className="form-label">Montant</label>
          <input className="form-input" placeholder="Ex: Jusqu'à 5 000 000 FCFA" value={f.amount} onChange={e => set('amount', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Date limite</label>
          <input className="form-input" placeholder="Ex: 30 juin 2026" value={f.deadline} onChange={e => set('deadline', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Secteur</label>
          <input className="form-input" placeholder="Ex: Tous secteurs" value={f.sector} onChange={e => set('sector', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Lien</label>
          <input className="form-input" placeholder="https://..." value={f.link} onChange={e => set('link', e.target.value)} /></div>
      </div>
      <div className="form-group"><label className="form-label">Description *</label>
        <textarea className="form-input" value={f.description} onChange={e => set('description', e.target.value)} /></div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
        <button className="btn-ghost" onClick={onCancel} style={{ fontSize: '13px' }}>Annuler</button>
        <button className="btn-primary" onClick={() => onSave(f)} disabled={loading} style={{ fontSize: '13px' }}>
          {loading ? <Loader size={13} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={13} />}
          {initial?.id ? 'Mettre à jour' : 'Créer'}
        </button>
      </div>
    </div>
  );
}

// ── Formulaire Formation ───────────────────────────────────────────────────────
function FormationForm({ initial, onSave, onCancel, loading }: any) {
  const [f, setF] = useState(initial || { title: '', instructor: '', duration: '', lessons: 1, students: 0, level: 'Débutant', category: '', price: 0, free: true, topics: '' });
  const set = (k: string, v: any) => setF((p: any) => ({ ...p, [k]: v }));
  const topicsStr = Array.isArray(f.topics) ? f.topics.join('\n') : (f.topics || '');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div className="form-group"><label className="form-label">Titre *</label>
        <input className="form-input" value={f.title} onChange={e => set('title', e.target.value)} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group"><label className="form-label">Formateur *</label>
          <input className="form-input" value={f.instructor} onChange={e => set('instructor', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Catégorie *</label>
          <input className="form-input" placeholder="Ex: Marketing" value={f.category} onChange={e => set('category', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Durée</label>
          <input className="form-input" placeholder="Ex: 3h 30min" value={f.duration} onChange={e => set('duration', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Niveau</label>
          <select className="form-input" value={f.level} onChange={e => set('level', e.target.value)}>
            {['Débutant', 'Intermédiaire', 'Avancé'].map(l => <option key={l}>{l}</option>)}
          </select></div>
        <div className="form-group"><label className="form-label">Leçons</label>
          <input className="form-input" type="number" value={f.lessons} onChange={e => set('lessons', parseInt(e.target.value))} /></div>
        <div className="form-group"><label className="form-label">Étudiants</label>
          <input className="form-input" type="number" value={f.students} onChange={e => set('students', parseInt(e.target.value))} /></div>
        <div className="form-group"><label className="form-label">Prix (FCFA)</label>
          <input className="form-input" type="number" value={f.price} onChange={e => { set('price', parseInt(e.target.value)); set('free', parseInt(e.target.value) === 0); }} /></div>
        <div className="form-group" style={{ justifyContent: 'flex-end' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '20px' }}>
            <input type="checkbox" checked={f.free} onChange={e => { set('free', e.target.checked); if (e.target.checked) set('price', 0); }} />
            <span className="form-label" style={{ margin: 0 }}>Gratuit</span>
          </label>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Programme (une ligne par sujet)</label>
        <textarea className="form-input" value={topicsStr} onChange={e => set('topics', e.target.value)} placeholder="Sujet 1&#10;Sujet 2&#10;Sujet 3" style={{ minHeight: '80px' }} />
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button className="btn-ghost" onClick={onCancel} style={{ fontSize: '13px' }}>Annuler</button>
        <button className="btn-primary" onClick={() => onSave(f)} disabled={loading} style={{ fontSize: '13px' }}>
          {loading ? <Loader size={13} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={13} />}
          {initial?.id ? 'Mettre à jour' : 'Créer'}
        </button>
      </div>
    </div>
  );
}

// ── Page principale Admin ──────────────────────────────────────────────────────
export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('projects');
  const [items, setItems] = useState<any[]>([]);
  const [fetching, setFetching] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  useEffect(() => { if (user?.role !== 'admin') navigate('/'); }, [user]);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  const loadItems = async () => {
    setFetching(true);
    try {
      let data;
      if (tab === 'projects')   data = await projectsAPI.getAll();
      if (tab === 'funding')    data = await fundingAPI.getAll();
      if (tab === 'formations') data = await formationsAPI.getAll();
      setItems(data?.projects || data?.funding || data?.formations || []);
    } catch (err: any) {
      showToast(err.message, false);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => { loadItems(); setShowForm(false); setEditing(null); }, [tab]);

  const handleSave = async (formData: any) => {
    setSaving(true);
    try {
      if (editing?.id) {
        if (tab === 'projects')   await projectsAPI.update(editing.id, formData);
        if (tab === 'funding')    await fundingAPI.update(editing.id, formData);
        if (tab === 'formations') await formationsAPI.update(editing.id, formData);
        showToast('Mis à jour avec succès.');
      } else {
        if (tab === 'projects')   await projectsAPI.create(formData);
        if (tab === 'funding')    await fundingAPI.create(formData);
        if (tab === 'formations') await formationsAPI.create(formData);
        showToast('Créé avec succès.');
      }
      setShowForm(false); setEditing(null);
      loadItems();
    } catch (err: any) {
      showToast(err.message, false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Archiver cet élément ?')) return;
    try {
      if (tab === 'projects')   await projectsAPI.delete(id);
      if (tab === 'funding')    await fundingAPI.delete(id);
      if (tab === 'formations') await formationsAPI.delete(id);
      showToast('Archivé.');
      loadItems();
    } catch (err: any) {
      showToast(err.message, false);
    }
  };

  const tabConfig = [
    { key: 'projects' as Tab,   label: 'Projets' },
    { key: 'funding' as Tab,    label: 'Financements' },
    { key: 'formations' as Tab, label: 'Formations' },
  ];

  return (
    <div className="page">
      <div className="container" style={{ padding: '40px 24px 80px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="tag tag-red" style={{ marginBottom: '8px', display: 'inline-block' }}>Admin</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: '400' }}>
              Panneau d'administration
            </h1>
          </div>
          <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
            <Plus size={14} /> Ajouter
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '0.5px solid var(--border)', marginBottom: '28px' }}>
          {tabConfig.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              padding: '10px 20px', fontSize: '13px', fontWeight: '500', border: 'none',
              background: 'transparent', cursor: 'pointer',
              color: tab === t.key ? 'var(--text)' : 'var(--text3)',
              borderBottom: tab === t.key ? '2px solid var(--red)' : '2px solid transparent',
              transition: 'color 0.2s',
            }}>{t.label} <span style={{ fontSize: '11px', color: 'var(--text3)', marginLeft: '4px' }}>({items.length})</span></button>
          ))}
        </div>

        {/* Formulaire inline */}
        {showForm && (
          <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '20px', color: 'var(--text)' }}>
              {editing ? 'Modifier' : 'Ajouter'} — {tabConfig.find(t => t.key === tab)?.label}
            </h3>
            {tab === 'projects'   && <ProjectForm   initial={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} loading={saving} />}
            {tab === 'funding'    && <FundingForm    initial={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} loading={saving} />}
            {tab === 'formations' && <FormationForm  initial={editing} onSave={handleSave} onCancel={() => { setShowForm(false); setEditing(null); }} loading={saving} />}
          </div>
        )}

        {/* Liste */}
        {fetching ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text3)' }}>
            <Loader size={24} style={{ animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
            <p style={{ fontSize: '13px' }}>Chargement...</p>
          </div>
        ) : items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ color: 'var(--text3)', fontSize: '14px', marginBottom: '16px' }}>Aucun élément pour l'instant.</p>
            <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
              <Plus size={14} /> Ajouter le premier
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {items.map((item, i) => (
              <div key={item.id} style={{
                display: 'grid', gridTemplateColumns: '1fr auto',
                alignItems: 'center', gap: '16px',
                padding: '16px 0', borderBottom: i < items.length - 1 ? '0.5px solid var(--border)' : 'none',
              }}>
                <div>
                  {/* Badges */}
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    {tab === 'projects' && (
                      <><span className="tag tag-red">{item.sector}</span>
                        <span className="tag tag-gray">{statusLabel[item.status]}</span></>
                    )}
                    {tab === 'funding' && (
                      <><span className="tag tag-red">{typeLabel[item.type]}</span>
                        <span className="tag tag-gray">{item.sector}</span></>
                    )}
                    {tab === 'formations' && (
                      <><span className="tag tag-red">{item.category}</span>
                        <span className="tag tag-gray">{item.level}</span>
                        {item.free ? <span className="tag tag-green">Gratuit</span> : <span className="tag tag-gray">{item.price?.toLocaleString()} FCFA</span>}</>
                    )}
                    {!item.visible && <span className="tag tag-gray">Archivé</span>}
                  </div>
                  <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', marginBottom: '3px' }}>{item.title}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text3)' }}>
                    {tab === 'projects'   && `${item.author_name} · ${item.location || 'N/A'} · Objectif : ${Number(item.goal).toLocaleString()} FCFA`}
                    {tab === 'funding'    && `${item.organization} · ${item.amount} · ${item.deadline}`}
                    {tab === 'formations' && `${item.instructor} · ${item.duration} · ${item.lessons} leçons`}
                  </p>
                </div>
                {/* Actions */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button onClick={() => { setEditing(item); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    style={{ width: '32px', height: '32px', background: 'var(--bg3)', border: '0.5px solid var(--border2)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}
                    title="Modifier">
                    <Pencil size={13} />
                  </button>
                  <button onClick={() => handleDelete(item.id)}
                    style={{ width: '32px', height: '32px', background: 'rgba(200,16,46,0.06)', border: '0.5px solid rgba(200,16,46,0.2)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--red)' }}
                    title="Archiver">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && <Toast msg={toast.msg} ok={toast.ok} />}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
