import type { Bi, Term } from './i18n'
import type { Rich } from '@/cv/cv-data'

/* All portfolio copy and projects. Experience, education and skills come from the CV data
   (src/cv/cv-data.ts), so they are written once.

   Media lives in public/assets/{covers,videos}/<id>.*: set `cover` or `video` only when the
   file exists. */

export interface ProjectLink {
  label: Bi
  href: string
}

export interface Project {
  id: string
  title: Term
  period?: Bi
  inProgress?: boolean
  tags: Term[]
  /** Award or press, shown without opening the details. */
  note?: Rich
  description: Bi
  links?: ProjectLink[]
  cover?: string
  video?: string
}

const code = (href: string): ProjectLink => ({ label: { en: 'Source code', fr: 'Code source' }, href })

export const PROJECTS: Project[] = [
  {
    id: 'rust-glass',
    title: 'rust-glass',
    period: { en: 'Nov 2026 to present', fr: "Nov. 2026 à aujourd'hui" },
    inProgress: true,
    tags: ['Rust', 'wgpu', 'winit', 'AccessKit'],
    note: [
      { en: 'Reached #1 on ', fr: 'Arrivé n°1 sur ' },
      {
        text: { en: 'r/coolgithubprojects', fr: 'r/coolgithubprojects' },
        href: 'https://www.reddit.com/r/coolgithubprojects/comments/1y5lwr6/liquid_glass_in_rust/',
      },
      { en: ' and ', fr: ' et ' },
      {
        text: { en: 'r/madeinrust', fr: 'r/madeinrust' },
        href: 'https://www.reddit.com/r/madeinrust/comments/1y5lwok/liquid_glass_in_rust/',
      },
      { en: ', featured on several Rust development sites.', fr: ', présenté sur plusieurs sites de développement Rust.' },
    ],
    description: {
      en: 'A GPU rendered UI framework for Rust in the style of Liquid Glass, with an immediate mode API like egui. Glass refracts, blurs and tints whatever is behind it, including other glass, and shapes fuse like drops of liquid. All motion runs on springs. Keyboard focus, screen readers through AccessKit, text fields with undo and input methods, drag and drop, and lists of any length. It redraws only what changed, so an idle window uses no CPU. Published on crates.io under MIT or Apache-2.0.',
      fr: "Un framework d'interface pour Rust rendu sur GPU dans le style Liquid Glass, avec une API en mode immédiat comme egui. Le verre réfracte, floute et teinte ce qui se trouve derrière lui, y compris d'autre verre, et les formes fusionnent comme des gouttes. Toutes les animations reposent sur des ressorts. Focus clavier, lecteurs d'écran via AccessKit, champs de texte avec annulation et méthodes de saisie, glisser-déposer et listes de toute longueur. Il ne redessine que ce qui change, donc une fenêtre au repos n'utilise pas le CPU. Publié sur crates.io sous licence MIT ou Apache-2.0.",
    },
    links: [
      code('https://github.com/MasterKPG/rust-glass'),
      { label: { en: 'crates.io', fr: 'crates.io' }, href: 'https://crates.io/crates/rust-glass' },
      { label: { en: 'Documentation', fr: 'Documentation' }, href: 'https://docs.rs/rust-glass' },
    ],
    cover: 'assets/covers/rust-glass.webp',
  },
  {
    id: 'solibox',
    title: 'Solibox',
    period: { en: 'Mar 2025 to present', fr: "Mars 2025 à aujourd'hui" },
    tags: ['Raspberry Pi', 'Linux', 'Flask', 'NGINX', 'PostgreSQL'],
    note: {
      en: 'Won the 2026 PIEED award. Featured in Ouest-France.',
      fr: 'Lauréat du prix PIEED 2026. Présenté dans Ouest-France.',
    },
    description: {
      en: 'An offline education server on a Raspberry Pi, built for the non-profit Togo Vert et Vivant Trégor (Brittany). The box broadcasts its own WiFi. Anyone who connects lands on a captive portal with PDFs, quizzes, an offline Wikipedia and videos. Flask app served by Gunicorn behind NGINX under systemd, PostgreSQL for newsletter subscribers, quiz accounts and an admin dashboard. I am the lead developer and technical coordinator, as a volunteer.',
      fr: "Un serveur éducatif hors ligne sur Raspberry Pi, conçu pour l'association Togo Vert et Vivant Trégor (Bretagne). Le boîtier diffuse son propre WiFi. Toute personne qui s'y connecte arrive sur un portail captif avec des PDF, des quiz, un Wikipédia hors ligne et des vidéos. Application Flask servie par Gunicorn derrière NGINX sous systemd, PostgreSQL pour les abonnés à la newsletter, comptes pour les quiz et tableau de bord d'administration. J'en suis le développeur principal et le coordinateur technique, bénévole.",
    },
    links: [
      {
        label: { en: 'PIEED 2026 winners', fr: 'Lauréats PIEED 2026' },
        href: 'https://pieed.wordpress.com/category/editions-du-pieed/pieed-2026/',
      },
      {
        label: { en: 'Ouest-France article', fr: 'Article Ouest-France' },
        href: 'https://www.ouest-france.fr/associations/quel-est-limpact-de-votre-telephone-cette-association-bretonne-le-montre-grace-a-solibox-sa-mallette-pedagogique-d03753e6-b826-11f1-ad16-43b274a58389',
      },
    ],
  },
  {
    id: 'neurolith',
    title: 'Neurolith',
    inProgress: true,
    tags: ['Python', 'TypeScript', { en: 'Discord bot', fr: 'Bot Discord' }, 'LLM'],
    description: {
      en: "Paste a memecoin's contract address and get Buy, Don't buy or Wait, with the odds behind the call. The engine pulls market data (DexScreener, GeckoTerminal), runs a safety scan (RugCheck, GoPlus), adds an AI read, and starts its odds from what 3,500 pump.fun graduates did at the same stage. It also tracks wallet profit and loss on five chains. Every call is logged with its outcome. Website and Discord bot in early preview.",
      fr: "On colle l'adresse du contrat d'un memecoin et on obtient Acheter, Ne pas acheter ou Attendre, avec les probabilités derrière la décision. Le moteur récupère les données de marché (DexScreener, GeckoTerminal), lance une analyse de sécurité (RugCheck, GoPlus), ajoute une lecture par IA, et part de ce qu'ont fait 3 500 tokens sortis de pump.fun au même stade. Il suit aussi les gains et pertes de portefeuilles sur cinq blockchains. Chaque décision est enregistrée avec son résultat. Site web et bot Discord en avant-première.",
    },
    links: [{ label: { en: 'neurolith.app', fr: 'neurolith.app' }, href: 'https://neurolith.app' }],
    cover: 'assets/covers/neurolith.webp',
  },
  {
    id: 'lucent',
    title: 'Lucent',
    period: { en: 'Oct 2026 to present', fr: "Oct. 2026 à aujourd'hui" },
    inProgress: true,
    tags: ['Wayland', 'QML', 'Rust', 'TypeScript', 'GLSL', 'C'],
    description: {
      en: 'A complete desktop for Debian 13 with liquid glass panels: menu bar with app menus, Dock, Control Center, Spotlight, notifications, lock screen, widgets and one Settings app. Runs on the ShojiWM Wayland compositor (Rust, built from source, configured in TypeScript) with a Quickshell (QML) shell, C helpers and GLSL effects. Used daily. Packaging is next.',
      fr: "Un bureau complet pour Debian 13 avec des panneaux en verre liquide : barre de menus avec menus d'application, Dock, centre de contrôle, Spotlight, notifications, écran de verrouillage, widgets et une seule app Réglages. Tourne sur le compositeur Wayland ShojiWM (Rust, compilé depuis les sources, configuré en TypeScript) avec un shell Quickshell (QML), des utilitaires C et des effets GLSL. Utilisé au quotidien. Le paquet est la prochaine étape.",
    },
    links: [code('https://github.com/MasterKPG/lucent')],
    cover: 'assets/covers/lucent.webp',
  },
  {
    id: 'plain',
    title: 'Plain',
    period: { en: 'Oct 2026 to present', fr: "Oct. 2026 à aujourd'hui" },
    inProgress: true,
    tags: ['Rust', 'GTK 4', 'WebKitGTK'],
    description: {
      en: 'A small private web browser for Linux in Rust, on WebKitGTK 6.0 and GTK 4. No accounts, sync, suggestions or telemetry. Bundled filter lists block ads, trackers and malware hosts, canvas and audio reads get noise against fingerprinting, and by default nothing about your visits is written to disk. Tabs in a collapsible sidebar, importable themes, early WebExtension support. Packaged as a .deb for Debian 13.',
      fr: "Un petit navigateur web privé pour Linux en Rust, sur WebKitGTK 6.0 et GTK 4. Ni compte, ni synchronisation, ni suggestions, ni télémétrie. Des listes de filtres intégrées bloquent publicités, traqueurs et hôtes malveillants, les lectures canvas et audio sont bruitées contre l'empreinte, et par défaut rien des visites n'est écrit sur le disque. Onglets dans une barre latérale repliable, thèmes importables, premières extensions WebExtension. Distribué en .deb pour Debian 13.",
    },
    cover: 'assets/covers/plain.webp',
  },
  {
    id: 'fir-filter',
    title: { en: 'Sequential FIR filter', fr: 'Filtre RIF séquentiel' },
    period: { en: 'Oct 2026', fr: 'Oct. 2026' },
    inProgress: true,
    tags: ['VHDL', 'Quartus', 'FSM'],
    description: {
      en: 'ENSSAT second year project. A 13-tap FIR filter built around one multiply-accumulate unit reused 13 times instead of 13 multipliers: address generator, circular sample buffer, coefficient ROM and a Moore state machine, with a testbench and a reference model. The point is the trade-off between area and throughput.',
      fr: "Projet de deuxième année à l'ENSSAT. Un filtre RIF à 13 coefficients construit autour d'un seul multiplieur-accumulateur réutilisé 13 fois au lieu de 13 multiplieurs : générateur d'adresses, buffer circulaire, ROM de coefficients et machine de Moore, avec un banc de test et un modèle de référence. L'enjeu est le compromis entre surface et débit.",
    },
  },
  {
    id: 'saturating-accumulator',
    title: { en: 'Saturating accumulator on FPGA', fr: 'Accumulateur saturant sur FPGA' },
    period: { en: 'May 2026', fr: 'Mai 2026' },
    tags: ['VHDL', 'ModelSim', 'DE10-Lite'],
    description: {
      en: '3-bit inputs, a 4-bit sum that saturates at 15 with an overflow flag, driven by a 5-state machine. Verified with 10 test cases in ModelSim, then on a DE10-Lite board, where I fixed two defects simulation could not show: the I/O standard on one pin and the reset polarity.',
      fr: "Entrées sur 3 bits, somme sur 4 bits saturée à 15 avec un drapeau de dépassement, pilotée par une machine à 5 états. Validé par 10 cas de test sous ModelSim, puis sur carte DE10-Lite, où j'ai corrigé deux défauts invisibles en simulation : le standard d'E/S d'une broche et la polarité du reset.",
    },
    cover: 'assets/covers/saturating-accumulator.webp',
  },
  {
    id: 'arduino-clone',
    title: { en: 'Arduino Uno clone', fr: 'Clone Arduino Uno' },
    period: { en: 'Apr 2026', fr: 'Avr. 2026' },
    tags: ['EAGLE', 'PCB', 'ATmega328P'],
    description: {
      en: 'An Arduino Uno compatible board (ATmega328P) I designed and built on my own in EAGLE for a class: schematic, routing, soldering and bootloader. It runs the Pong game below.',
      fr: "Une carte compatible Arduino Uno (ATmega328P) conçue et fabriquée seul sous EAGLE pour un cours : schéma, routage, soudure et bootloader. Elle fait tourner le Pong ci-dessous.",
    },
  },
  {
    id: 'ping-pong',
    title: { en: 'Arduino Pong', fr: 'Pong sur Arduino' },
    period: { en: 'Apr 2026', fr: 'Avr. 2026' },
    tags: ['C/C++', 'Arduino', { en: 'LED matrix', fr: 'Matrice de LED' }],
    description: {
      en: 'Two-player Pong on an 8×8 LED matrix with sound, made with a classmate. Runs on my Arduino Uno clone. Written in C/C++: refresh loop, collisions, score.',
      fr: "Un Pong à deux joueurs sur matrice de LED 8×8 avec du son, réalisé en binôme. Tourne sur mon clone d'Arduino Uno. Écrit en C/C++ : boucle de rafraîchissement, collisions, score.",
    },
    cover: 'assets/covers/ping-pong.webp',
    video: 'assets/videos/ping-pong.mp4',
  },
  {
    id: 'gate-controller',
    title: { en: 'Gate controller', fr: 'Commande de portail' },
    period: { en: 'Jan 2026', fr: 'Janv. 2026' },
    tags: ['C', 'LPC1768', 'FSM'],
    description: {
      en: 'Firmware in C for a two-leaf motorised gate on an LPC1768 (ARM Cortex-M3). A 13-state machine stops each leaf on its own limit switch, an obstacle sensor stops both motors until the path is clear, and the gate closes by itself after 20 seconds. A timer interrupt drives the warning light and the timeouts.',
      fr: "Firmware en C d'un portail motorisé à deux battants sur LPC1768 (ARM Cortex-M3). Une machine à 13 états arrête chaque battant sur sa propre fin de course, un capteur d'obstacle arrête les deux moteurs jusqu'à ce que la voie soit libre, et le portail se referme seul au bout de 20 secondes. Une interruption timer gère le clignotant et les temporisations.",
    },
  },
  {
    id: 'smart-garden',
    title: { en: 'Smart Garden', fr: 'Plante connectée' },
    period: { en: '2025 to 2026', fr: '2025 à 2026' },
    tags: ['C', 'LPC1768', 'UART', 'Bluetooth'],
    description: {
      en: 'ENSSAT first year project, team of 4. An LPC1768 measures air temperature and humidity, soil humidity and light against adjustable thresholds, with a buzzer alarm, an LCD, timer interrupts and settings saved in Flash. A password-protected Bluetooth interface reads the data and changes the thresholds.',
      fr: "Projet de première année à l'ENSSAT, en équipe de 4. Une LPC1768 mesure la température et l'humidité de l'air, l'humidité du sol et la luminosité face à des seuils réglables, avec une alarme sonore, un écran LCD, des interruptions timer et des réglages sauvegardés en Flash. Une interface Bluetooth protégée par mot de passe lit les données et modifie les seuils.",
    },
    cover: 'assets/covers/smart-garden.webp',
    video: 'assets/videos/smart-garden.mp4',
  },
  {
    id: 'xscraper',
    title: 'xscraper',
    period: { en: 'Oct 2026', fr: 'Oct. 2026' },
    tags: ['Python', 'Playwright', 'PostgreSQL'],
    description: {
      en: 'A self-hosted engine that collects and analyses posts from X through your own logged-in browser session, with no proxies or stored passwords. It reads the GraphQL responses of the X web app, stores them in SQLite or PostgreSQL, counts distinct authors per keyword, scores accounts that look automated and groups copy-pasted campaigns. Python library, HTTP API and CLI. It supplies the social read in Neurolith. An educational project.',
      fr: "Un moteur auto-hébergé qui collecte et analyse des posts de X à partir de sa propre session connectée, sans proxy ni mot de passe stocké. Il lit les réponses GraphQL de l'application web de X, les stocke dans SQLite ou PostgreSQL, compte les auteurs distincts par mot-clé, note les comptes qui semblent automatisés et regroupe les campagnes copiées-collées. Bibliothèque Python, API HTTP et CLI. Il fournit la lecture sociale de Neurolith. Un projet pédagogique.",
    },
  },
  {
    id: 'parking-sim',
    title: { en: 'Multi-process parking simulator', fr: 'Simulateur de parking multi-processus' },
    tags: ['C', 'Linux', 'IPC'],
    description: {
      en: 'A car park simulator in C on Linux: processes talk through FIFOs and shared memory, synchronised with semaphores.',
      fr: 'Un simulateur de parking en C sous Linux : les processus communiquent par FIFO et mémoire partagée, synchronisés par des sémaphores.',
    },
    links: [code('https://github.com/MasterKPG/prog_sys_project')],
  },
  {
    id: 'agrimarket',
    title: 'AgriMarket',
    tags: ['Next.js', 'React Native', 'Supabase'],
    description: {
      en: 'An agricultural marketplace for Morocco: a Next.js web app and a React Native/Expo mobile app on Supabase.',
      fr: 'Une place de marché agricole pour le Maroc : application web Next.js et application mobile React Native/Expo sur Supabase.',
    },
  },
  {
    id: 'half-half',
    title: 'Half / Half',
    tags: ['Roblox'],
    description: {
      en: 'A precision shape-cutting duel game on Roblox, with an asynchronous architecture and a full game design document.',
      fr: 'Un jeu de duel de découpe de formes de précision sur Roblox, avec une architecture asynchrone et un document de game design complet.',
    },
  },
  {
    id: 'adder',
    title: { en: 'VHDL binary adder', fr: 'Additionneur binaire VHDL' },
    tags: ['VHDL'],
    description: {
      en: 'A ripple carry adder in VHDL with a self-checking testbench, simulated and synthesised.',
      fr: 'Un additionneur à propagation de retenue en VHDL avec un banc de test auto-vérifiant, simulé et synthétisé.',
    },
  },
  {
    id: 'tipe-sailboat',
    title: { en: 'TIPE: sailboat dynamics', fr: 'TIPE : dynamique des voiliers' },
    tags: ['Python', 'Dijkstra'],
    description: {
      en: "A sailboat's speed across points of sail, modelled as a weighted graph, with Dijkstra to minimise crossing time.",
      fr: "La vitesse d'un voilier selon les allures, modélisée en graphe pondéré, avec Dijkstra pour minimiser le temps de parcours.",
    },
  },
  {
    id: 'ml-clustering',
    title: 'KNN & K-Means',
    tags: ['Python', 'NumPy'],
    description: {
      en: 'KNN and K-Means written from scratch with NumPy and SciPy, with Matplotlib plots of the clusters.',
      fr: 'KNN et K-Means écrits de zéro avec NumPy et SciPy, avec des graphiques Matplotlib des regroupements.',
    },
  },
  {
    id: 'weather-api',
    title: { en: 'Weather app', fr: 'Application météo' },
    tags: ['Python', 'REST'],
    description: {
      en: 'Weather data from the Open Meteo API, with JSON parsing and network error handling.',
      fr: "Données météo de l'API Open Meteo, avec parsing JSON et gestion des erreurs réseau.",
    },
  },
  {
    id: 'dll-injection',
    title: { en: 'DLL injector', fr: 'Injecteur de DLL' },
    tags: ['C++', 'Win32'],
    description: {
      en: 'Injects a DLL into a running Windows process by PID, using the Win32 API.',
      fr: "Injecte une DLL dans un processus Windows à partir de son PID, avec l'API Win32.",
    },
    links: [code('https://github.com/MasterKPG/DLLInjector')],
  },
  {
    id: 'ascii-art',
    title: { en: 'ASCII art generator', fr: 'Générateur ASCII art' },
    tags: ['Python', 'Pillow'],
    description: {
      en: 'Turns images into readable ASCII art with Pillow.',
      fr: 'Transforme des images en ASCII art lisible avec Pillow.',
    },
  },
]

export const CONTACT = {
  email: 'mamara@enssat.fr',
  github: 'https://github.com/MasterKPG',
  linkedin: 'https://www.linkedin.com/in/mohammad-amara/',
}

export const COPY = {
  role: {
    en: 'Engineering student in computer science and embedded systems at ENSSAT, Lannion.',
    fr: "Élève ingénieur en informatique et systèmes embarqués à l'ENSSAT, Lannion.",
  },
  projects: { en: 'Projects', fr: 'Projets' },
  experience: { en: 'Experience', fr: 'Expérience' },
  education: { en: 'Education', fr: 'Formation' },
  skills: { en: 'Skills', fr: 'Compétences' },
  cv: { en: 'CV', fr: 'CV' },
  portfolio: { en: 'Portfolio', fr: 'Portfolio' },
  pdf: { en: 'Download PDF', fr: 'Télécharger le PDF' },
  details: { en: 'Details', fr: 'Détails' },
  hide: { en: 'Hide', fr: 'Masquer' },
  inProgress: { en: 'in progress', fr: 'en cours' },
  language: { en: 'Language', fr: 'Langue' },
}
