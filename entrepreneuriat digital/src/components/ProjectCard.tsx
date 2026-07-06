import { MapPin, Clock } from 'lucide-react';
import type { Project } from '../types';

interface Props {
  project: Project;
  onClick?: () => void;
}

const statusLabel: Record<Project['status'], string> = {
  submitted: 'Soumis',
  review: 'En analyse',
  funded: 'Financé',
  rejected: 'Refusé',
};

const statusClass: Record<Project['status'], string> = {
  submitted: 'tag-gray',
  review: 'tag-gray',
  funded: 'tag-green',
  rejected: 'tag-gray',
};

export default function ProjectCard({ project, onClick }: Props) {
  const pct = Math.min(100, Math.round((project.raised / project.goal) * 100));

  const fmt = (n: number) =>
    n >= 1_000_000
      ? (n / 1_000_000).toFixed(1) + ' M'
      : (n / 1_000).toFixed(0) + ' K';

  return (
    <div className="card hover-red" style={{ padding: '20px', cursor: 'pointer' }} onClick={onClick}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
        <span className="tag tag-red">{project.sector}</span>
        <span className={`tag ${statusClass[project.status]}`}>{statusLabel[project.status]}</span>
      </div>

      <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text)', lineHeight: '1.4', marginBottom: '8px' }}>
        {project.title}
      </h3>
      <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: '1.6', marginBottom: '16px' }}>
        {project.description}
      </p>

      {/* Progress */}
      <div className="progress-bar" style={{ marginBottom: '8px' }}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
        <span style={{ fontSize: '12px', color: 'var(--text2)' }}>
          <strong style={{ color: 'var(--red)' }}>{pct}%</strong> — {fmt(project.raised)} FCFA
        </span>
        <span style={{ fontSize: '12px', color: 'var(--text3)' }}>Objectif : {fmt(project.goal)} FCFA</span>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', borderTop: '0.5px solid var(--border)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}>
          <MapPin size={12} />{project.location}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text3)' }}>
          <Clock size={12} />{project.daysLeft} jours restants
        </span>
      </div>
    </div>
  );
}
