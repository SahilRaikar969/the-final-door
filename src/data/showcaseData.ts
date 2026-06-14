// ─── Types ───────────────────────────────────────────────────────────────────

export interface OverviewFeature {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  accentClass: string;
  gradientClass: string;
  borderHoverClass: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
  alt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  youtubeUrl: string;
  embedUrl: string;
  thumbnailSrc: string;
  accentClass: string;
}

export interface RoleItem {
  title: string;
  description: string;
  iconClass: string;
}

export interface TechSpec {
  label: string;
  value: string;
  color: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const overviewFeatures: OverviewFeature[] = [
  {
    id: 'ue5',
    number: '01',
    icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    title: 'Unreal Engine 5',
    description: 'A real-time UE5 horror prototype focused on cinematic scene composition, environment lighting, and playable presentation.',
    accentClass: 'text-neon-primary',
    gradientClass: 'from-neon-primary to-neon-secondary',
    borderHoverClass: 'hover:border-neon-primary/50',
  },
  {
    id: 'env',
    number: '02',
    icon: 'M3 7l9-4 9 4v10l-9 4-9-4V7zM12 3v18M3 7l9 4 9-4',
    title: 'Horror Environment Design',
    description: 'Interior corridors, dark rooms, outdoor paths, and dramatic points of interest designed to create tension and direction.',
    accentClass: 'text-neon-secondary',
    gradientClass: 'from-neon-secondary to-purple-700',
    borderHoverClass: 'hover:border-neon-secondary/50',
  },
  {
    id: 'light',
    number: '03',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    title: 'Lighting & Atmosphere',
    description: 'High-contrast light placement, dark negative space, blue corridor tones, warm interior light, and night exterior mood.',
    accentClass: 'text-neon-tertiary',
    gradientClass: 'from-neon-tertiary to-orange-700',
    borderHoverClass: 'hover:border-neon-tertiary/50',
  },
  {
    id: 'move',
    number: '04',
    icon: 'M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Player Movement',
    description: 'First-person player flow built for slow exploration, suspense pacing, hallway navigation, and objective discovery.',
    accentClass: 'text-neon-primary',
    gradientClass: 'from-neon-primary to-neon-secondary',
    borderHoverClass: 'hover:border-neon-primary/50',
  },
  {
    id: 'interact',
    number: '05',
    icon: 'M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122',
    title: 'Object Interaction',
    description: 'Interaction-focused gameplay structure for doors, trigger points, environment objects, and horror event progression.',
    accentClass: 'text-neon-secondary',
    gradientClass: 'from-neon-secondary to-purple-700',
    borderHoverClass: 'hover:border-neon-secondary/50',
  },
  {
    id: 'flow',
    number: '06',
    icon: 'M4 6h16M4 12h8m-8 6h16',
    title: 'Suspense-Based Level Flow',
    description: 'A guided horror route using dark spaces, lighting beats, visual reveals, and final-door progression.',
    accentClass: 'text-neon-tertiary',
    gradientClass: 'from-neon-tertiary to-orange-700',
    borderHoverClass: 'hover:border-neon-tertiary/50',
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: 'img1',
    src: '/assets/images/screenshot-1.jpg',
    caption: 'Suspense Corridor',
    alt: 'A blue-lit dark hallway leading into a distant doorway in The Final Door',
  },
  {
    id: 'img2',
    src: '/assets/images/screenshot-2.jpg',
    caption: 'Abandoned Room',
    alt: 'A warm-lit abandoned interior room with a closed door, dining table, and cinematic horror lighting',
  },
  {
    id: 'img3',
    src: '/assets/images/screenshot-3.jpg',
    caption: 'Lamplit Forest Path',
    alt: 'A dark blue forest path with glowing lamps and horror atmosphere',
  },
  {
    id: 'img4',
    src: '/assets/images/screenshot-4.jpg',
    caption: 'Outdoor Approach',
    alt: 'A forest approach area with lamps, grass, fence detail, and Unreal Engine lighting',
  },
];

export const videoItems: VideoItem[] = [
  {
    id: 'demo',
    title: 'Part 1 — Gameplay Demo',
    description:
      'Gameplay demo showcase for The Final Door, showing the horror environment, lighting, movement, exploration, and atmosphere.',
    duration: 'DEMO',
    youtubeUrl: 'https://youtu.be/9NHXzIjvUTw',
    embedUrl: 'https://www.youtube.com/embed/9NHXzIjvUTw',
    thumbnailSrc: '/assets/images/video-thumb-gameplay.jpg',
    accentClass: 'text-neon-primary',
  },
  {
    id: 'proof',
    title: 'Part 2 — Build Proof',
    description:
      'Build proof showcase showing the Unreal Engine 5 scene setup, level design, working project flow, and development progress.',
    duration: 'BUILD PROOF',
    youtubeUrl: 'https://youtu.be/AqxNr_GvMFk',
    embedUrl: 'https://www.youtube.com/embed/AqxNr_GvMFk',
    thumbnailSrc: '/assets/images/video-thumb-walkthrough.jpg',
    accentClass: 'text-neon-secondary',
  },
];

export const roleItems: RoleItem[] = [
  {
    title: 'Level Design',
    description: 'Created the player route, corridor flow, room layout, outdoor approach spaces, and progression direction.',
    iconClass: 'text-neon-primary',
  },
  {
    title: 'Environment Design',
    description: 'Placed rooms, lamps, walls, props, forest zones, and horror visual beats to support atmosphere.',
    iconClass: 'text-neon-secondary',
  },
  {
    title: 'Blueprint Development',
    description: 'Worked on movement, interaction, trigger events, lighting behavior, and door-based gameplay logic.',
    iconClass: 'text-neon-tertiary',
  },
];

export const techSpecs: TechSpec[] = [
  { label: 'ENGINE',    value: 'UNREAL ENGINE 5',             color: 'text-neon-primary' },
  { label: 'DEVELOPMENT', value: 'BLUEPRINTS',                color: 'text-neon-primary' },
  { label: 'PLATFORM',  value: 'WINDOWS PC',                  color: 'text-neon-primary' },
  { label: 'PROJECT TYPE', value: 'BCA FINAL YEAR PROJECT',   color: 'text-neon-secondary' },
  { label: 'STATUS',    value: 'PORTFOLIO PROTOTYPE / PLAYABLE DEMO', color: 'text-green-400' },
  { label: 'FOCUS',     value: 'HORROR ENVIRONMENT',          color: 'text-neon-tertiary' },
  { label: 'LIGHTING',  value: 'ATMOSPHERE / CONTRAST / FOG', color: 'text-neon-tertiary' },
  { label: 'GAMEPLAY',  value: 'EXPLORATION + INTERACTION',   color: 'text-neon-secondary' },
  { label: 'PRESENTATION', value: 'RECRUITER SHOWCASE READY', color: 'text-green-400' },
];
