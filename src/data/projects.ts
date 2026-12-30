import { projectImages } from "./projectImages";

export type ProjectStatus = "available" | "development" | "experimental" | "support";
export type ProjectCategory = "books" | "apps" | "games" | "blacklace";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  url: string;
  emoji: string;
  image?: string;
  actionLabel?: string;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  books: "Livres",
  apps: "Applications",
  games: "Jeux & expériences",
  blacklace: "Univers Blacklace",
};

export const statusLabels: Record<ProjectStatus, string> = {
  available: "Disponible",
  development: "En développement",
  experimental: "Expérimental",
  support: "À soutenir",
};

const kofiUrl = "https://ko-fi.com/feuchinstitut";

export const projects: Project[] = [
  {
    id: "chroniques-du-feuch",
    title: "Chroniques du Feuch : Une fable sur la démesure",
    description: "Quatre cousins divins grandissent parmi les mortels. Beni, futur dieu de la fête, transforme chaque occasion en célébration. Mais comment accepter que la fête s’arrête ?",
    url: "https://www.amazon.fr/dp/B0HVQ38HNN",
    emoji: "👁️",
    category: "books",
    status: "available",
    actionLabel: "Voir sur Amazon",
  },
  {
    id: "la-grammaire-du-reel",
    title: "La Grammaire du réel",
    description: "Une anomalie scientifique, une sphère ancienne et une mélodie d’enfance poussent Eugénie Troline à interroger les lois du réel. Dix-huit chapitres, deux sens de lecture.",
    url: "https://www.amazon.fr/dp/B0HVQ7Z5BB",
    emoji: "🔺",
    category: "books",
    status: "available",
    actionLabel: "Voir sur Amazon",
  },
  {
    id: "flute-et-re-flute",
    title: "Flûte et Re-Flûte ! — L’art de provoquer l’imprévu",
    description: "Dans une société qui a tout prévu, les gaffes d’Ema deviennent une drôle de façon de reprendre la main sur le hasard.",
    url: "https://www.amazon.fr/dp/B0HRVW1KS1",
    emoji: "🎵",
    category: "books",
    status: "available",
    actionLabel: "Voir sur Amazon",
  },
  {
    id: "carrement",
    title: "Carrément ! — L’art de survivre à l’oubli",
    description: "Un roman de science-fiction de la série Les Esprits Auxiliaires, sur la mémoire et l’oubli.",
    url: "https://www.amazon.fr/dp/B0HWYRV9C6",
    emoji: "◼️",
    category: "books",
    status: "available",
    actionLabel: "Voir sur Amazon",
  },
  {
    id: "terra",
    title: "TERRA",
    category: "books",
    status: "available",
    description:
      "Dans un futur lointain, la Terre est devenue une archive. Grâce à une ancienne console transmise par sa grand-mère, Séïne explore le passé de l'humanité et découvre que certains regards traversent les siècles. Une fable cosmique sur la mémoire, la transmission et l'obstination du vivant.",
    url: "https://www.amazon.fr/dp/B0H49Z1K3H/",
    emoji: "🌍",
    image: projectImages.clochette,
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "gerard-et-gerard",
    title: "Gérard et Gérard",
    category: "books",
    status: "available",
    description:
      "Quelques centaines de millions de cycles après avoir oublié une vieille simulation scientifique, deux vieux amis découvrent l'humanité. Entre deux verres de Frunch, ils tentent de comprendre ces créatures étranges qui continuent obstinément à espérer.",
    url: "https://www.amazon.fr/dp/B0H68811RL/",
    emoji: "🥃",
    image: projectImages.gerard,
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "neverland-ltd-1",
    title: "Neverland Ltd — Volume 1",
    category: "books",
    status: "available",
    description:
      "Dans un Londres en mutation, Peter et Wendy affrontent un système qui ne se combat pas de front. Un thriller contemporain inspiré de Peter Pan, où le véritable champ de bataille est psychologique.",
    url: "https://www.amazon.fr/dp/B0GWHDTG6N/",
    emoji: "🏙️",
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "neverland-ltd-2",
    title: "Neverland Ltd — Volume 2",
    category: "books",
    status: "available",
    description:
      "Après l'incendie de Londres, Peter, Wendy et Darya poursuivent leur combat entre Lyon et Londres. Enquêtes, écologie, intelligence artificielle sarcastique et satire sociale plongent les enfants perdus dans des eaux plus profondes.",
    url: "https://www.amazon.fr/dp/B0H4RP6T4V/",
    emoji: "🌊",
    image: projectImages.neverland2,
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "feulette-tachetee",
    title: "La Feulette tachetée",
    category: "books",
    status: "available",
    description:
      "Une créature magique capable d'apaiser les émotions tente de sauver une propriétaire endettée et un influenceur en quête de contenu viral. Une satire douce de l'économie de l'attention et des créatures qui en ont assez de sauver les humains d'eux-mêmes.",
    url: "https://www.amazon.fr/dp/B0GYSSLZX4/",
    emoji: "🍂",
    image: projectImages.feulette,
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "kif-et-molla",
    title: "Les enquêtes approximatives de Kif & Molla",
    category: "books",
    status: "available",
    description:
      "Deux détectives interdimensionnels aussi sincères qu'incompétents débarquent sur Terre et transforment les petits tracas du quotidien en affaires d'État. Heureusement pour nous, leurs catastrophes finissent souvent par devenir des miracles.",
    url: "https://www.amazon.fr/dp/B0H69ZMTK9/",
    emoji: "🕵️",
    image: projectImages.kifMolla,
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "crotte-man",
    title: "La crotte de nez magique",
    category: "books",
    status: "available",
    description:
      "Une aventure jeunesse absurde autour d'un pouvoir inattendu, pour les petits héros et les grandes catastrophes nasales.",
    url: "https://www.amazon.fr/dp/B0G4F4639R/",
    emoji: "🦸",
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "vacances-interdites",
    title: "Les Vacances interdites",
    category: "books",
    status: "available",
    description:
      "Quatre voyageurs aux cheveux blonds, un lapin et un voyage qui n'aurait jamais dû avoir lieu. Une aventure de science-fiction tendre et décalée, entre ailleurs et fausses reposées.",
    url: "https://amzn.eu/d/0gbQ38IR",
    emoji: "📖",
    actionLabel: "Lire sur Amazon",
  },
  {
    id: "creature-sync",
    title: "Creature-Sync",
    category: "apps",
    status: "experimental",
    description:
      "Prototype de traduction humoristique du vivant : écoute, détecte les sons d'animaux et transforme les chants d'oiseaux en petites révélations sarcastiques.",
    url: "https://benoitlub.github.io/Creature-sync/",
    emoji: "🐦",
    actionLabel: "Tester l'application",
  },
  {
    id: "clochette-lite",
    title: "Clochette Lite",
    category: "apps",
    status: "development",
    description:
      "Compagnon Android miniature en préparation : bulle, voix, micro, personnages et humeur de fée pas toujours compatible avec la dignité humaine.",
    url: "#soutenir",
    emoji: "🧚",
    image: projectImages.terra,
    actionLabel: "Version Android en préparation",
  },
  {
    id: "spectrl",
    title: "SpecTRL",
    category: "apps",
    status: "experimental",
    description:
      "Expérience audio-visuelle façon radar paranormal : sons, journal d'observation, interface SLS et ambiance de labo qui grésille dans les coins.",
    url: "https://benoitlub.github.io/SpecTRL/",
    emoji: "👁️",
    actionLabel: "Tester l'application",
  },
  {
    id: "prohibited-online",
    title: "Pro.Hibited Online",
    category: "games",
    status: "development",
    description:
      "Adaptation web du jeu de cartes Pro.Hibited : tables, pioche, adversaires IA en préparation et multijoueur prévu quand les boulons cesseront de fumer.",
    url: "https://benoitlub.github.io/prohibited-online/",
    emoji: "🃏",
    actionLabel: "Tester le prototype",
  },
  {
    id: "420-dice-game",
    title: "420 Dice Game",
    category: "games",
    status: "available",
    description:
      "Un jeu de dés mobile et multilingue pour lancer des défis, jouer avec des packs thématiques, débloquer des trophées et transformer chaque tirage en petite expérience Feuch Institute.",
    url: "https://benoitlub.github.io/420-dice-game-reboot/",
    emoji: "🎲",
    image: projectImages.dice420,
    actionLabel: "Lancer les dés",
  },
  {
    id: "blacklace-dice",
    title: "Blacklace Dice",
    category: "games",
    status: "experimental",
    description:
      "Dé anti-procrastination absurde : un petit outil pour trancher, relancer, hésiter avec méthode et accuser le destin quand il se trompe.",
    url: "https://benoitlub.github.io/blacklace-dice/",
    emoji: "🎲",
    actionLabel: "Lancer le dé",
  },
  {
    id: "feuch-lab",
    title: "Feuch Lab",
    category: "apps",
    status: "experimental",
    description: "Le portail des expériences Blacklace : protocoles, parcours, archives et accès aux jeux du laboratoire.",
    url: "https://benoitlub.github.io/feuchlab/",
    emoji: "⚗️",
    actionLabel: "Entrer au Feuch Lab",
  },
  {
    id: "blacklace-pass",
    title: "Blacklace Pass",
    category: "games",
    status: "development",
    description: "Carte membre commune à Feuch Lab, 420 Dice et Blacklace Dice : achat unique prévu à 4,20 €. Activation et restauration des droits en préparation.",
    url: "https://benoitlub.github.io/feuchlab/?protocol=portal",
    emoji: "🎟️",
    actionLabel: "Découvrir le Pass",
  },
  {
    id: "blacklace-echo",
    title: "Blacklace Echo",
    category: "games",
    status: "development",
    description:
      "Carte vivante et narrative de Blacklace Island : Rotas, personnages, lieux, effets, transitions et promenade encore en construction.",
    url: "https://benoitlub.github.io/blacklace-echo/",
    emoji: "🖤",
    actionLabel: "Explorer",
  },
  {
    id: "support-feuch-institute",
    title: "Soutenir le Feuch Institut",
    category: "blacklace",
    status: "support",
    description:
      "Les contributions aident à financer les hébergements, les outils d'IA, les prototypes, les prochaines publications et les graines de survie du laboratoire.",
    url: kofiUrl,
    emoji: "☕",
    actionLabel: "Offrir un café",
  },
  {
    id: "blacklace-universe",
    title: "Blacklace Island",
    category: "blacklace",
    status: "support",
    description:
      "Univers narratif transversal : Port Porsa Rotas, Feuch Institut, BNN24, Natasha, Fée Belette, SATOR et autres anomalies administratives.",
    url: "https://benoitlub.github.io/blacklace-echo/",
    emoji: "🏝️",
    actionLabel: "Explorer l'univers",
  },
  {
    id: "feuch-institute",
    title: "Feuch Institut",
    category: "blacklace",
    status: "experimental",
    description:
      "Laboratoire fictif très sérieux, spécialisé dans les oiseaux, les signaux, les erreurs de protocole et les explications scientifiques qui sentent le café froid.",
    url: "#contact",
    emoji: "⚗️",
    actionLabel: "Écrire au laboratoire",
  },
];
