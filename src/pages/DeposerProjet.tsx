import { useState } from 'react';
import { Check, ChevronRight, AlertCircle, ChevronUp } from 'lucide-react';

const steps = ['Votre idée', 'Votre projet', 'Financement', 'Confirmation'];
const sectors = ['Agrotech', 'Fintech', 'Éducation', 'Santé', 'Énergie', 'Commerce', 'Tech', 'Autre'];

interface FormData {
  name: string; email: string; phone: string; location: string;
  title: string; sector: string; description: string; problem: string;
  goal: string; timeline: string; fundingGoal: string; useOfFunds: string;
}

const empty: FormData = {
  name: '', email: '', phone: '', location: '',
  title: '', sector: '', description: '', problem: '',
  goal: '', timeline: '', fundingGoal: '', useOfFunds: '',
};

type Errors = Partial<Record<keyof FormData, string>>;

function validate(step: number, form: FormData): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!form.name.trim()) e.name = 'Le nom est obligatoire.';
    if (!form.email.trim()) e.email = "L'email est obligatoire.";
    else if (!form.email.includes('@')) e.email = 'Email invalide.';
  }
  if (step === 1) {
    if (!form.title.trim()) e.title = 'Le nom du projet est obligatoire.';
    if (!form.sector) e.sector = 'Choisissez un secteur.';
    if (!form.description.trim()) e.description = 'La description est obligatoire.';
    else if (form.description.trim().length < 30) e.description = 'Description trop courte (min. 30 caractères).';
  }
  if (step === 2) {
    if (!form.fundingGoal) e.fundingGoal = "L'objectif de financement est obligatoire.";
    else if (Number(form.fundingGoal) < 100000) e.fundingGoal = 'Montant minimum : 100 000 FCFA.';
  }
  return e;
}

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="form-group">
      <label className="form-label">
        {label}{required && <span style={{ color: 'var(--red)', marginLeft: '2px' }}>*</span>}
      </label>
      {children}
      {error && (
        <p style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--red)', marginTop: '4px' }}>
          <AlertCircle size={11} />{error}
        </p>
      )}
    </div>
  );
}

export default function DeposerProjet() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormData, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: undefined }));
  };

  const next = () => {
    const e = validate(step, form);
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    if (step < 3) setStep(s => s + 1);
  };

  const prev = () => { setErrors({}); if (step > 0) setStep(s => s - 1); };

  const submit = () => setSubmitted(true);

  const inputStyle = (field: keyof FormData) => ({
    borderColor: errors[field] ? 'var(--red)' : undefined,
    outline: errors[field] ? '1px solid rgba(200,16,46,0.3)' : undefined,
  });

  if (submitted) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: '560px', padding: '80px 24px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Check size={28} color="#4ade80" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: '400', marginBottom: '12px' }}>Projet soumis avec succès !</h2>
          <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: '1.75', marginBottom: '28px' }}>
            Votre projet <strong style={{ color: 'var(--text)' }}>"{form.title}"</strong> a bien été reçu. Notre équipe l'examinera dans les 48 à 72 heures et vous contactera à <strong style={{ color: 'var(--text)' }}>{form.email}</strong>.
          </p>
          <p style={{ fontSize: '12px', color: 'var(--text3)', fontStyle: 'italic', marginBottom: '28px' }}>Initiative · Réalisation · Développement</p>
          <button className="btn-primary" onClick={() => { setSubmitted(false); setStep(0); setForm(empty); setErrors({}); }}>
            Soumettre un autre projet
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.round((step / 3) * 100);

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '640px', padding: '48px 24px 80px' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '400', marginBottom: '4px', color: 'var(--text)' }}>
          Déposer mon projet
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--text2)', marginBottom: '36px' }}>
          Initiative · Réalisation · Développement — environ 5 minutes.
        </p>

        {/* Barre de progression globale */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', flex: 1 }}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '12px', fontWeight: '500', transition: 'background 0.3s',
                  background: i < step ? 'var(--red)' : i === step ? 'var(--red)' : 'var(--bg3)',
                  color: i <= step ? '#fff' : 'var(--text3)',
                  border: i === step ? '2px solid var(--red)' : '0.5px solid var(--border2)',
                }}>
                  {i < step ? <Check size={13} /> : i + 1}
                </div>
                <span style={{ fontSize: '10px', color: i === step ? 'var(--text)' : 'var(--text3)', textAlign: 'center' }}>{s}</span>
              </div>
            ))}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%`, transition: 'width 0.4s ease' }} />
          </div>
        </div>

        {/* Formulaire */}
        <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '12px', padding: '28px' }}>

          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '500', marginBottom: '4px', color: 'var(--text)' }}>Qui êtes-vous ?</h3>
              <Field label="Nom complet" required error={errors.name}>
                <input className="form-input" placeholder="Ex: Amadou Diallo" value={form.name} onChange={e => set('name', e.target.value)} style={inputStyle('name')} />
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <Field label="Email" required error={errors.email}>
                  <input className="form-input" type="email" placeholder="vous@exemple.com" value={form.email} onChange={e => set('email', e.target.value)} style={inputStyle('email')} />
                </Field>
                <Field label="Téléphone" error={errors.phone}>
                  <input className="form-input" placeholder="+223 XX XX XX XX" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </Field>
              </div>
              <Field label="Localisation" error={errors.location}>
                <input className="form-input" placeholder="Ex: Bamako, Mali" value={form.location} onChange={e => set('location', e.target.value)} />
              </Field>
            </div>
          )}

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '500', marginBottom: '4px', color: 'var(--text)' }}>Votre projet</h3>
              <Field label="Nom du projet" required error={errors.title}>
                <input className="form-input" placeholder="Ex: AgroConnect Mali" value={form.title} onChange={e => set('title', e.target.value)} style={inputStyle('title')} />
              </Field>
              <Field label="Secteur d'activité" required error={errors.sector}>
                <select className="form-input" value={form.sector} onChange={e => set('sector', e.target.value)} style={inputStyle('sector')}>
                  <option value="">Sélectionner un secteur</option>
                  {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Description du projet" required error={errors.description}>
                <textarea className="form-input" placeholder="Décrivez votre projet (min. 30 caractères)..." value={form.description} onChange={e => set('description', e.target.value)} style={{ ...inputStyle('description'), minHeight: '100px' }} />
                <span style={{ fontSize: '10px', color: form.description.length < 30 ? 'var(--text3)' : '#4ade80', textAlign: 'right', display: 'block', marginTop: '3px' }}>
                  {form.description.length} / 30 min
                </span>
              </Field>
              <Field label="Quel problème résolvez-vous ?" error={errors.problem}>
                <textarea className="form-input" placeholder="Le problème principal que votre projet adresse..." value={form.problem} onChange={e => set('problem', e.target.value)} />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '500', marginBottom: '4px', color: 'var(--text)' }}>Financement</h3>
              <Field label="Objectif de financement (FCFA)" required error={errors.fundingGoal}>
                <input className="form-input" type="number" placeholder="Ex: 5000000" value={form.fundingGoal} onChange={e => set('fundingGoal', e.target.value)} style={inputStyle('fundingGoal')} />
                {form.fundingGoal && !errors.fundingGoal && (
                  <span style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '3px', display: 'block' }}>
                    = {Number(form.fundingGoal).toLocaleString('fr-FR')} FCFA
                  </span>
                )}
              </Field>
              <Field label="Utilisation des fonds" error={errors.useOfFunds}>
                <textarea className="form-input" placeholder="Comment allez-vous utiliser ce financement ?" value={form.useOfFunds} onChange={e => set('useOfFunds', e.target.value)} />
              </Field>
              <Field label="Objectif sur 12 mois" error={errors.goal}>
                <input className="form-input" placeholder="Ce que vous comptez accomplir en 1 an" value={form.goal} onChange={e => set('goal', e.target.value)} />
              </Field>
              <Field label="Calendrier de lancement" error={errors.timeline}>
                <input className="form-input" placeholder="Ex: Lancement prévu en septembre 2026" value={form.timeline} onChange={e => set('timeline', e.target.value)} />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: '500', marginBottom: '18px', color: 'var(--text)' }}>Récapitulatif</h3>
              {[
                { label: 'Nom', value: form.name },
                { label: 'Email', value: form.email },
                { label: 'Localisation', value: form.location || '—' },
                { label: 'Projet', value: form.title },
                { label: 'Secteur', value: form.sector },
                { label: 'Financement', value: form.fundingGoal ? `${Number(form.fundingGoal).toLocaleString('fr-FR')} FCFA` : '—' },
                { label: 'Lancement', value: form.timeline || '—' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '11px 0', borderBottom: '0.5px solid var(--border)', gap: '16px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text3)', flexShrink: 0 }}>{r.label}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: '500', textAlign: 'right' }}>{r.value}</span>
                </div>
              ))}
              <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: '1.7', marginTop: '18px' }}>
                En soumettant ce formulaire, vous acceptez que l'équipe Entrepreneuriat Digital examine votre projet et vous contacte sous 72h.
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
          <button className="btn-ghost" onClick={prev} style={{ visibility: step === 0 ? 'hidden' : 'visible' }}>
            ← Précédent
          </button>
          {step < 3 ? (
            <button className="btn-primary" onClick={next}>
              Suivant <ChevronRight size={14} />
            </button>
          ) : (
            <button className="btn-primary" onClick={submit}>
              <Check size={14} /> Soumettre le projet
            </button>
          )}
        </div>

        {/* Retour en haut */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Retour en haut"
          style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 99, width: '42px', height: '42px', background: 'var(--red)', border: 'none', borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 16px rgba(200,16,46,0.3)' }}>
          <ChevronUp size={18} />
        </button>
      </div>
    </div>
  );
}
