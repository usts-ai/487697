export const stats = [
  { id: 'quiz', label: 'Quiz actifs', value: 128, suffix: '', delta: '+12%', tone: 'teal' as const },
  { id: 'users', label: 'Participants', value: 3842, suffix: '', delta: '+18%', tone: 'sky' as const },
  { id: 'points', label: 'Points distribués', value: 95620, suffix: '', delta: '+24%', tone: 'gold' as const },
  { id: 'score', label: 'Score moyen', value: 78, suffix: '%', delta: '+5%', tone: 'mint' as const },
];

export const performanceData = [
  { jour: 'Lun', score: 62, engagement: 48 },
  { jour: 'Mar', score: 71, engagement: 55 },
  { jour: 'Mer', score: 68, engagement: 61 },
  { jour: 'Jeu', score: 79, engagement: 70 },
  { jour: 'Ven', score: 85, engagement: 78 },
  { jour: 'Sam', score: 74, engagement: 64 },
  { jour: 'Dim', score: 88, engagement: 82 },
];

export const categoryData = [
  { name: 'Informatique', value: 34, color: '#0D9488' },
  { name: 'Culture G', value: 22, color: '#87CEFA' },
  { name: 'Sciences', value: 18, color: '#66BB6A' },
  { name: 'Langues', value: 14, color: '#FFD700' },
  { name: 'Histoire', value: 12, color: '#14B8A6' },
];

export const leaderboard = [
  {
    id: 1,
    nom: 'Camille Renard',
    avatar: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=120&h=120&fit=crop&crop=faces',
    points: 9840,
    badge: 'Or',
    quiz: 42,
  },
  {
    id: 2,
    nom: 'Lucas Moreau',
    avatar: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=120&h=120&fit=crop&crop=faces',
    points: 9120,
    badge: 'Argent',
    quiz: 38,
  },
  {
    id: 3,
    nom: 'Inès Belkacem',
    avatar: 'https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    points: 8750,
    badge: 'Bronze',
    quiz: 35,
  },
  {
    id: 4,
    nom: 'Noah Petit',
    avatar: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&h=120&fit=crop&crop=faces',
    points: 8040,
    badge: 'Élite',
    quiz: 31,
  },
  {
    id: 5,
    nom: 'Léa Fontaine',
    avatar: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
    points: 7680,
    badge: 'Élite',
    quiz: 29,
  },
];

export const quizzes = [
  {
    id: 1,
    titre: 'JavaScript moderne',
    categorie: 'Informatique',
    questions: 25,
    participants: 612,
    difficulte: 'Intermédiaire',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    score: 82,
  },
  {
    id: 2,
    titre: 'Histoire de l’art',
    categorie: 'Culture G',
    questions: 20,
    participants: 438,
    difficulte: 'Facile',
    image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=800&q=80',
    score: 76,
  },
  {
    id: 3,
    titre: 'Biologie cellulaire',
    categorie: 'Sciences',
    questions: 30,
    participants: 291,
    difficulte: 'Avancé',
    image: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800',
    score: 69,
  },
  {
    id: 4,
    titre: 'Anglais business',
    categorie: 'Langues',
    questions: 18,
    participants: 520,
    difficulte: 'Intermédiaire',
    image: 'https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg?auto=compress&cs=tinysrgb&w=800',
    score: 88,
  },
];

export const activites = [
  { id: 1, texte: 'Nouveau quiz « React Hooks » publié', temps: 'Il y a 2 min', type: 'create' },
  { id: 2, texte: 'Camille Renard a battu le record du jour', temps: 'Il y a 14 min', type: 'rank' },
  { id: 3, texte: '248 participants ont rejoint la session live', temps: 'Il y a 32 min', type: 'users' },
  { id: 4, texte: 'Analyse hebdomadaire générée', temps: 'Il y a 1 h', type: 'stats' },
];

export const navLinks = [
  { id: 'apercu', label: 'Aperçu' },
  { id: 'quiz', label: 'Mes quiz' },
  { id: 'classement', label: 'Classement' },
  { id: 'stats', label: 'Statistiques' },
];
