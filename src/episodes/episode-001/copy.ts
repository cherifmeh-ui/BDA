// Textes et timings du pilote BDA-Episode-001 (30 i/s, 1800 images = 60 s).
// Les captions sont des ESTIMATIONS : à recaler quand la voix française sera enregistrée.
// Dans un texte, *mot* = mot-clé affiché en orange.

export const FPS = 30;
export const DURATION = 1800;

export type CaptionLine = {start: number; end: number; text: string};

export const captions: CaptionLine[] = [
  // Plan 1 — Hook (0–4 s)
  {start: 0, end: 120, text: 'Ça fait combien de mois que *tu y penses* ?'},
  // Plan 2 — Reconnaissance (4–13 s)
  {start: 120, end: 225, text: 'Chaque soir, tu l’améliores *dans ta tête.*'},
  {start: 225, end: 285, text: 'Le *nom*, le *prix*, le *logo.*'},
  {start: 285, end: 390, text: 'Et chaque fois, une nouvelle *raison d’attendre.*'},
  // Plan 3 — Contraste (13–27 s)
  {start: 390, end: 450, text: 'Deux semaines plus tard.'},
  {start: 450, end: 540, text: 'Toi, tu as un *logo parfait.*'},
  {start: 540, end: 630, text: 'Lui, il a envoyé *dix messages.*'},
  {start: 630, end: 735, text: 'Trois réponses, deux refus, une question sur le prix.'},
  // Variante plus douce si la phrase paraît trop dure : « Il a déjà appris plus que toi sur ce que les gens veulent. »
  {start: 735, end: 810, text: 'Il en sait déjà *plus que toi.*'},
  // Plan 4 — Mécanisme sans honte (27–39 s)
  {start: 810, end: 885, text: 'Ce n’est pas de la *paresse.*'},
  {start: 885, end: 975, text: 'Ton cerveau confond *préparer* et *avancer.*'},
  {start: 975, end: 1080, text: 'Réfléchir donne l’impression de progresser, *sans aucun risque.*'},
  {start: 1080, end: 1170, text: 'Mais c’est le *risque* qui t’apporte des *informations.*'},
  // Plan 5 — Déclic (39–48 s)
  {start: 1170, end: 1290, text: 'Tu n’as pas besoin d’être *sûr* que ça marche.'},
  {start: 1290, end: 1440, text: 'Tu as besoin d’un *test* assez petit pour que l’échec ne coûte *presque rien.*'},
  // Plan 6 — Action (48–60 s)
  {start: 1440, end: 1530, text: '*Aujourd’hui* : écris ton idée en une phrase.'},
  {start: 1530, end: 1610, text: 'Envoie-la à *trois personnes* concernées.'},
  {start: 1610, end: 1705, text: 'Pas pour qu’elles applaudissent, mais pour *voir ce qu’elles répondent.*'},
  {start: 1705, end: 1800, text: 'Et écris-la aussi *en commentaire.*'},
];

export const excuses = ['pas assez d’argent', 'pas le bon moment', 'pas prêt'];

export const SLOGAN = 'ابدأ باللي عندك.';
