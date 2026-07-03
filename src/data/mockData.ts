export const kpiData = [
  {
    id: 'users',
    label: 'Utilisateurs actifs',
    value: '2 847',
    change: '+12,4%',
    trend: 'up' as const,
    color: '#007BFF',
  },
  {
    id: 'revenue',
    label: 'Revenus mensuels',
    value: '48 320 €',
    change: '+8,7%',
    trend: 'up' as const,
    color: '#7B1FA2',
  },
  {
    id: 'api',
    label: 'Appels API / jour',
    value: '156 K',
    change: '+23,1%',
    trend: 'up' as const,
    color: '#40E0D0',
  },
  {
    id: 'uptime',
    label: 'Disponibilite',
    value: '99,97%',
    change: '+0,02%',
    trend: 'up' as const,
    color: '#00C9FF',
  },
];

export const performanceData = [
  { mois: 'Jan', utilisateurs: 1820, revenus: 32000, api: 98000 },
  { mois: 'Fev', utilisateurs: 1950, revenus: 34500, api: 105000 },
  { mois: 'Mar', utilisateurs: 2100, revenus: 36800, api: 112000 },
  { mois: 'Avr', utilisateurs: 2280, revenus: 39200, api: 125000 },
  { mois: 'Mai', utilisateurs: 2450, revenus: 42100, api: 138000 },
  { mois: 'Juin', utilisateurs: 2620, revenus: 44800, api: 148000 },
  { mois: 'Juil', utilisateurs: 2847, revenus: 48320, api: 156000 },
];

export const roleDistribution = [
  { name: 'Administrateurs', value: 12, color: '#7B1FA2' },
  { name: 'Managers', value: 48, color: '#007BFF' },
  { name: 'Collaborateurs', value: 186, color: '#40E0D0' },
  { name: 'Invites', value: 34, color: '#92FE9D' },
];

export const users = [
  {
    id: 1,
    name: 'Sophie Martin',
    email: 's.martin@entreprise.fr',
    role: 'Administrateur',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    email: 't.dubois@entreprise.fr',
    role: 'Manager',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Camille Leroy',
    email: 'c.leroy@entreprise.fr',
    role: 'Collaborateur',
    status: 'Actif',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 4,
    name: 'Lucas Bernard',
    email: 'l.bernard@entreprise.fr',
    role: 'Collaborateur',
    status: 'Inactif',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 5,
    name: 'Emma Petit',
    email: 'e.petit@entreprise.fr',
    role: 'Invite',
    status: 'En attente',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
  },
];

export const integrations = [
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Paiements et abonnements',
    status: 'Connecte',
    icon: '💳',
    color: '#635BFF',
  },
  {
    id: 'auth0',
    name: 'Auth0',
    description: 'Authentification OAuth 2.0',
    status: 'Connecte',
    icon: '🔐',
    color: '#EB5424',
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Notifications equipe',
    status: 'Connecte',
    icon: '💬',
    color: '#4A154B',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'CRM et marketing',
    status: 'Disponible',
    icon: '📊',
    color: '#FF7A59',
  },
];

export const activities = [
  {
    id: 1,
    text: 'Nouvel utilisateur inscrit : Emma Petit',
    time: 'Il y a 5 min',
    type: 'user',
  },
  {
    id: 2,
    text: 'Abonnement Premium renouvele — Acme Corp',
    time: 'Il y a 23 min',
    type: 'payment',
  },
  {
    id: 3,
    text: 'API webhook configure pour Slack',
    time: 'Il y a 1 h',
    type: 'api',
  },
  {
    id: 4,
    text: 'Rapport mensuel genere automatiquement',
    time: 'Il y a 2 h',
    type: 'report',
  },
  {
    id: 5,
    text: 'Role Manager attribue a Thomas Dubois',
    time: 'Il y a 4 h',
    type: 'role',
  },
];

export const navItems = [
  { id: 'overview', label: 'Vue generale' },
  { id: 'analytics', label: 'Analytique' },
  { id: 'users', label: 'Utilisateurs' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'billing', label: 'Abonnements' },
];

export const headerMenus = [
  {
    label: 'Produit',
    items: ['Fonctionnalites', 'Tarifs', 'Roadmap', 'Changelog'],
  },
  {
    label: 'Ressources',
    items: ['Documentation', 'API Reference', 'Guides', 'Support'],
  },
];
