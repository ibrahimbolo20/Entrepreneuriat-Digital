import { useState } from 'react';
import { Check, ChevronRight, AlertCircle, ChevronUp, Upload, X } from 'lucide-react';
import { uploadImage } from '../services/api';

const steps = ['Votre idée', 'Votre projet', 'Financement', 'Confirmation'];
const sectors = ['Agrotech', 'Fintech', 'Éducation', 'Santé', 'Énergie', 'Commerce', 'Tech', 'Autre'];

interface FormData {
  name: string; 
  email: string; 
  phone: string; 
  location: string;
  title: string; 
  sector: string; 
  description: string; 
  problem: string;
  goal: string; 
  timeline: string; 
  fundingGoal: string; 
  useOfFunds: string;
  imageUrl?: string;
}

const empty: FormData = {
  name: '', email: '', phone: '', location: '',
  title: '', sector: '', description: '', problem: '',
  goal: '', timeline: '', fundingGoal: '', useOfFunds: '',
  imageUrl: '',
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

function Field({ label, error, required, children }: { 
  label: string; 
  error?: string; 
  required?: boolean; 
  children: React.ReactNode 
}) {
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
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');

  const set = (k: keyof FormData, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: undefined }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);

    setUploading(true);
    try {
      const result = await uploadImage(file);
      setForm(f => ({ ...f, imageUrl: result.url }));
    } catch (err: any) {
      alert("Erreur lors de l'upload : " + err.message);
      setImagePreview('');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = () => {
    setImagePreview('');
    setForm(f => ({ ...f, imageUrl: '' }));
  };

  const next = () => {
    const e = validate(step, form);
    if (Object.keys(e).length > 0) { 
      setErrors(e); 
      return; 
    }
    setErrors({});
    if (step < 3) setStep(s => s + 1);
  };

  const prev = () => { 
    setErrors({}); 
    if (step > 0) setStep(s => s - 1); 
  };

  const submit = () => setSubmitted(true);

  if (submitted) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: '560px', padding: '80px 24px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', background: 'rgba(74,222,128,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Check size={32} color="#4ade80" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', marginBottom: '12px' }}>Projet soumis avec succès !</h2>
          <p style={{ fontSize: '14px', color: 'var(--text2)', marginBottom: '28px' }}>
            Votre projet <strong>"{form.title}"</strong> a bien été reçu.
          </p>
          <button className="btn-primary" onClick={() => {
            setSubmitted(false); 
            setStep(0); 
            setForm(empty); 
            setErrors({}); 
            setImagePreview('');
          }}>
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
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: '400', marginBottom: '4px' }}>
          Déposer mon projet
        </h1>

        {/* Barre de progression */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', flex: 1 }}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '50%', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: i <= step ? 'var(--red)' : 'var(--bg3)',
                  color: i <= step ? '#fff' : 'var(--text3)',
                }}>
                  {i < step ? <Check size={13} /> : i + 1}
                </div>
                <span style={{ fontSize: '10px', color: i === step ? 'var(--text)' : 'var(--text3)' }}>{s}</span>
              </div>
            ))}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div style={{ background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: '12px', padding: '28px' }}>

          {/* Step 0 */}
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h3>Qui êtes-vous ?</h3>
              <Field label="Nom complet" required error={errors.name}>
                <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} />
              </Field>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <Field label="Email" required error={errors.email}>
                  <input className="form-input" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
                </Field>
                <Field label="Téléphone">
                  <input className="form-input" value={form.phone} onChange={e => set('phone', e.target.value)} />
                </Field>
              </div>
              <Field label="Localisation">
                <input className="form-input" value={form.location} onChange={e => set('location', e.target.value)} />
              </Field>
            </div>
          )}

          {/* Step 1 - Avec Upload Image */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h3>Votre projet</h3>

              {/* Upload Image */}
              <div className="form-group">
                <label className="form-label">Photo de couverture (recommandé)</label>
                {imagePreview ? (
                  <div style={{ position: 'relative', marginBottom: '12px' }}>
                    <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '260px', objectFit: 'cover', borderRadius: '8px' }} />
                    <button onClick={removeImage} style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.8)', color: '#fff', border: 'none', width: '36px', height: '36px', borderRadius: '50%' }}>
                      <X size={18} />
                    </button>
                  </div>
                ) : (
                  <label style={{ border: '2px dashed var(--border2)', borderRadius: '10px', padding: '50px 20px', textAlign: 'center', cursor: 'pointer', display: 'block' }}>
                    <Upload size={40} color="var(--text3)" style={{ marginBottom: '12px' }} />
                    <p>Cliquez pour ajouter une image</p>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                )}
                {uploading && <p style={{ color: 'var(--red)', textAlign: 'center' }}>Upload en cours...</p>}
              </div>

              <Field label="Nom du projet" required error={errors.title}>
                <input className="form-input" value={form.title} onChange={e => set('title', e.target.value)} />
              </Field>

              <Field label="Secteur d'activité" required error={errors.sector}>
                <select className="form-input" value={form.sector} onChange={e => set('sector', e.target.value)}>
                  <option value="">Sélectionner un secteur</option>
                  {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>

              <Field label="Description du projet" required error={errors.description}>
                <textarea className="form-input" style={{ minHeight: '100px' }} value={form.description} onChange={e => set('description', e.target.value)} />
              </Field>

              <Field label="Quel problème résolvez-vous ?">
                <textarea className="form-input" value={form.problem} onChange={e => set('problem', e.target.value)} />
              </Field>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h3>Financement</h3>
              <Field label="Objectif de financement (FCFA)" required error={errors.fundingGoal}>
                <input className="form-input" type="number" value={form.fundingGoal} onChange={e => set('fundingGoal', e.target.value)} />
              </Field>
              <Field label="Utilisation des fonds">
                <textarea className="form-input" value={form.useOfFunds} onChange={e => set('useOfFunds', e.target.value)} />
              </Field>
              <Field label="Objectif sur 12 mois">
                <input className="form-input" value={form.goal} onChange={e => set('goal', e.target.value)} />
              </Field>
              <Field label="Calendrier de lancement">
                <input className="form-input" value={form.timeline} onChange={e => set('timeline', e.target.value)} />
              </Field>
            </div>
          )}

          {/* Step 3 - Récapitulatif */}
          {step === 3 && (
            <div>
              <h3>Récapitulatif</h3>
              {form.imageUrl && <img src={form.imageUrl} alt="Couverture" style={{ width: '100%', borderRadius: '8px', marginBottom: '16px' }} />}
              {/* Autres infos du récap */}
              <p style={{ fontSize: '13px', color: 'var(--text3)', marginTop: '20px' }}>
                En soumettant, vous acceptez que l’équipe examine votre projet.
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
      </div>
    </div>
  );
}