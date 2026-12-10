import { ProjectEntry } from './types';

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'pawgram',
    name: 'PawGram',
    platforms: ['Android', 'IG Client Mod'],
    categories: ['Android'],
    featured: true,
    releaseStatus: 'Active Release',
    versionTag: 'v411+ Base',
    summary:
      'Modified Instagram client with true AMOLED dark mode, iOS emoji rendering, built-in PawDownloader media extraction, and no sponsored feed injections.',
    highlights: ['True #000 AMOLED Surfaces', 'Built-in PawDownloader'],
    appUrl: 'https://pawgram-meow.vercel.app',
    appHost: 'pawgram-meow.vercel.app',
    sourceUrl: 'https://github.com/pawjects/PawGram',
    repoSlug: 'pawjects/PawGram',
    stack: ['Kotlin / Smali', 'Material You', 'Android APK', 'PawDownloader'],
    architecture: [
      {
        label: 'AMOLED & Emoji Layer',
        value:
          'Patches Instagram v411+ surfaces to true #000000 AMOLED black with Material You accent hooks and bundled iOS emoji font rendering.',
      },
      {
        label: 'Built-in PawDownloader',
        value:
          'Integrates PawDownloader media extraction directly inside post, story, and reel menus so photos and reels save cleanly without external downloaders.',
      },
      {
        label: 'Clean Feed Injection Filter',
        value:
          'Removes sponsored feed cards, reels ads, and suggested-account blocks before layout binding while keeping everyday scrolling responsive.',
      },
    ],
  },
  {
    id: 'pawtify',
    name: 'Pawtify',
    platforms: ['Web', 'Android', 'CLI'],
    categories: ['Web', 'Android'],
    featured: true,
    releaseStatus: 'Active Release',
    versionTag: 'Web + Android + CLI',
    summary:
      'Fast, distraction-free music player with synced LRCLIB lyrics, waveform scrubbing, and a matching terminal player.',
    highlights: ['Synced LRCLIB Lyrics', 'Termux / Linux CLI'],
    appUrl: 'https://pawtify-meow.vercel.app',
    appHost: 'pawtify-meow.vercel.app',
    sourceUrl: 'https://github.com/pawjects/Pawtify',
    repoSlug: 'pawjects/Pawtify',
    stack: ['PWA / JS', 'Kotlin WebView', 'Python CLI', 'LRCLIB'],
    architecture: [
      {
        label: 'Audio & Synced Lyrics',
        value:
          'Pairs fast stream playback with live waveform scrubbing and time-synced line-by-line lyrics pulled on demand from LRCLIB.',
      },
      {
        label: 'Web & Android Shell',
        value:
          'Ships as an installable PWA for desktop and mobile browsers alongside a lightweight Kotlin Android wrapper with MediaSession controls.',
      },
      {
        label: 'Matching Terminal Player',
        value:
          'Includes a companion Python CLI built for Termux and Linux terminals with keyboard-driven queue, search, and synced lyric views.',
      },
    ],
  },
  {
    id: 'pawtube',
    name: 'PawTube',
    platforms: ['Web', 'Video Client'],
    categories: ['Web'],
    featured: false,
    releaseStatus: 'Stable Web App',
    versionTag: 'Clean Player',
    summary:
      'Minimalist YouTube client designed for clean playback without clutter or endless recommendation traps.',
    highlights: ['Clean Watch Frame', 'Picture-in-Picture'],
    appUrl: 'https://pawtube-meow.vercel.app',
    appHost: 'pawtube-meow.vercel.app',
    sourceUrl: 'https://github.com/pawjects/PawTube',
    repoSlug: 'pawjects/PawTube',
    stack: ['PWA / JS', 'HTML5 Video', 'Picture-in-Picture'],
    architecture: [
      {
        label: 'Focused Watch Surface',
        value:
          'Removes recommendation sidebars, shorts shelves, and autoplay rabbit holes so playback stops cleanly when your video finishes.',
      },
      {
        label: 'Playback Controls',
        value:
          'Supports quick playback speed steps, keyboard scrubbing, and native Picture-in-Picture inside a fast browser player.',
      },
      {
        label: 'Direct Browser Runtime',
        value:
          'Opens immediately on desktop and mobile browsers with zero login prompts or heavy page scripts.',
      },
    ],
  },
  {
    id: 'pawide',
    name: 'PawIDE',
    platforms: ['Web', 'Dev Tool'],
    categories: ['Web'],
    featured: false,
    releaseStatus: 'Active Release',
    versionTag: 'Mobile + Desktop',
    summary:
      'Lightweight browser-based code editor and workspace built for fast mobile and desktop editing.',
    highlights: ['Local File Workspace', 'Mobile Touch Controls'],
    appUrl: 'https://pawide-meow.vercel.app',
    appHost: 'pawide-meow.vercel.app',
    sourceUrl: 'https://github.com/pawjects/PawIDE',
    repoSlug: 'pawjects/PawIDE',
    stack: ['PWA / JS', 'Local Workspace', 'Touch Symbol Bar'],
    architecture: [
      {
        label: 'Instant Local Workspace',
        value:
          'Persists file trees, folders, and open editor buffers locally in the browser for zero-wait startup without remote container spin-up.',
      },
      {
        label: 'Mobile-Friendly Editing',
        value:
          'Adapts cleanly to phone screens with a collapsible file drawer and a quick-access symbol bar for brackets, arrows, and indentation.',
      },
      {
        label: 'Desktop Productivity',
        value:
          'Expands into a crisp multi-tab workspace on larger displays with familiar keyboard shortcuts for fast editing.',
      },
    ],
  },
];
