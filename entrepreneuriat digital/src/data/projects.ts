import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Plateforme de vente directe pour agriculteurs',
    description: 'Connecter les producteurs locaux aux acheteurs sans intermédiaires grâce au mobile money et à la géolocalisation.',
    sector: 'Agrotech',
    goal: 5000000,
    raised: 3650000,
    daysLeft: 14,
    status: 'funded',
    author: 'Amadou Diallo',
    location: 'Bamako, Mali',
  },
  {
    id: '2',
    title: 'Application d\'épargne collective pour jeunes',
    description: 'Tontine digitale avec objectifs, suivi automatique et transferts instantanés entre membres.',
    sector: 'Fintech',
    goal: 3500000,
    raised: 980000,
    daysLeft: 22,
    status: 'review',
    author: 'Fatou Coulibaly',
    location: 'Dakar, Sénégal',
  },
  {
    id: '3',
    title: 'Réseau de distribution d\'énergie solaire',
    description: 'Installer des kits solaires dans les zones rurales avec un système de paiement à la consommation.',
    sector: 'Énergie',
    goal: 8000000,
    raised: 2400000,
    daysLeft: 30,
    status: 'review',
    author: 'Ibrahim Traoré',
    location: 'Ouagadougou, Burkina',
  },
  {
    id: '4',
    title: 'Plateforme e-learning pour artisans',
    description: 'Formation en ligne pour les artisans locaux : gestion, comptabilité, marketing digital.',
    sector: 'Éducation',
    goal: 2000000,
    raised: 1950000,
    daysLeft: 5,
    status: 'funded',
    author: 'Mariam Keita',
    location: 'Abidjan, Côte d\'Ivoire',
  },
];

export const sectors = ['Tous', 'Agrotech', 'Fintech', 'Énergie', 'Éducation', 'Santé', 'Tech'];
