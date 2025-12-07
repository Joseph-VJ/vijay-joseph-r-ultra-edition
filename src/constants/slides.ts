import { Section, SlideData, SectionType } from '@/types';

// Section definitions with slide ranges - Updated to match actual content
export const SECTIONS: Section[] = [
  { id: 'intro', title: 'Foundations & Welcome', color: '#8b5cf6', startSlide: 1, endSlide: 15 },
  { id: 'landscape', title: 'React Patterns & Modern Frontend', color: '#ec4899', startSlide: 16, endSlide: 30 },
  { id: 'execution', title: 'State Management Deep Dive', color: '#10b981', startSlide: 31, endSlide: 45 },
  { id: 'language-wars', title: 'TypeScript Mastery', color: '#f59e0b', startSlide: 46, endSlide: 60 },
  { id: 'js-internals', title: 'APIs & Data Fetching', color: '#3b82f6', startSlide: 61, endSlide: 75 },
  { id: 'backend-runtimes', title: 'Performance & Optimization', color: '#ef4444', startSlide: 76, endSlide: 90 },
  { id: 'database-internals', title: 'Architecture Patterns', color: '#06b6d4', startSlide: 91, endSlide: 105 },
  { id: 'system-design', title: 'DevOps & CI/CD', color: '#84cc16', startSlide: 106, endSlide: 120 },
  { id: 'cloud', title: 'Cloud & Infrastructure', color: '#a855f7', startSlide: 121, endSlide: 140 },
  { id: 'testing', title: 'Testing & Quality Assurance', color: '#f43f5e', startSlide: 141, endSlide: 155 },
  { id: 'security', title: 'Security Best Practices', color: '#14b8a6', startSlide: 156, endSlide: 165 },
  { id: 'ai-revolution', title: 'AI/ML Integration', color: '#a855f7', startSlide: 166, endSlide: 175 },
  { id: 'roadmap', title: 'Grand Finale & Roadmap', color: '#8b5cf6', startSlide: 176, endSlide: 180 },
];

export const TOTAL_SLIDES = 180;

export function getSectionBySlide(slideNumber: number): Section {
  return SECTIONS.find(
    (section) => slideNumber >= section.startSlide && slideNumber <= section.endSlide
  ) || SECTIONS[0];
}

export function getSectionById(id: SectionType): Section | undefined {
  return SECTIONS.find((section) => section.id === id);
}

export function getSlideProgress(slideNumber: number): number {
  return (slideNumber / TOTAL_SLIDES) * 100;
}

export function getSectionProgress(slideNumber: number): number {
  const section = getSectionBySlide(slideNumber);
  const sectionSlideCount = section.endSlide - section.startSlide + 1;
  const currentSectionSlide = slideNumber - section.startSlide + 1;
  return (currentSectionSlide / sectionSlideCount) * 100;
}

// Keyboard navigation mapping
export const KEYBOARD_SHORTCUTS = {
  NEXT: ['ArrowRight', 'ArrowDown', 'Space', 'PageDown', 'Enter'],
  PREV: ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'],
  FIRST: ['Home'],
  LAST: ['End'],
  FULLSCREEN: ['f', 'F'],
  MENU: ['m', 'M', 'Escape'],
  EXPORT: ['e', 'E'],
  HELP: ['h', 'H', '?'],
};

// Animation durations (in seconds)
export const ANIMATION_DURATION = {
  slide: 0.5,
  element: 0.3,
  stagger: 0.1,
  fast: 0.15,
  slow: 0.8,
};

// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// Color palette
export const COLORS = {
  cyberViolet: '#8b5cf6',
  matrixGreen: '#10b981',
  neonPink: '#ec4899',
  cyberBlack: '#0a0a0f',
  cyberDark: '#111118',
  cyberGray: '#1a1a24',
};

// Language colors for syntax highlighting and charts
export const LANGUAGE_COLORS: Record<string, string> = {
  javascript: '#f7df1e',
  typescript: '#3178c6',
  rust: '#dea584',
  go: '#00add8',
  python: '#3776ab',
  cpp: '#00599c',
  zig: '#f7a41d',
  bun: '#fbf0df',
  deno: '#000000',
  nodejs: '#339933',
};

// Performance benchmark data (sample)
export const SAMPLE_BENCHMARKS = {
  httpRequests: [
    { name: 'Bun', value: 450000, color: LANGUAGE_COLORS.bun },
    { name: 'Deno', value: 320000, color: LANGUAGE_COLORS.deno },
    { name: 'Node.js', value: 280000, color: LANGUAGE_COLORS.nodejs },
  ],
  startupTime: [
    { name: 'Bun', value: 22, color: LANGUAGE_COLORS.bun },
    { name: 'Deno', value: 35, color: LANGUAGE_COLORS.deno },
    { name: 'Node.js', value: 45, color: LANGUAGE_COLORS.nodejs },
  ],
  memoryUsage: [
    { name: 'Rust', value: 2, color: LANGUAGE_COLORS.rust },
    { name: 'Go', value: 8, color: LANGUAGE_COLORS.go },
    { name: 'Node.js', value: 45, color: LANGUAGE_COLORS.nodejs },
    { name: 'Python', value: 35, color: LANGUAGE_COLORS.python },
  ],
};
