// Slide type definitions
export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  section: SectionType;
  component: React.ComponentType<SlideProps>;
}

export interface SlideProps {
  slideNumber: number;
  isActive: boolean;
  direction: 'forward' | 'backward';
}

export type SectionType =
  | 'intro'
  | 'landscape'
  | 'execution'
  | 'language-wars'
  | 'js-internals'
  | 'backend-runtimes'
  | 'database-internals'
  | 'system-design'
  | 'cloud'
  | 'testing'
  | 'ai-revolution'
  | 'security'
  | 'roadmap';

export interface Section {
  id: SectionType;
  title: string;
  color: string;
  startSlide: number;
  endSlide: number;
}

// Animation variants
export interface AnimationVariant {
  initial: object;
  animate: object;
  exit: object;
}

// Code comparison types
export interface CodeExample {
  language: string;
  code: string;
  label: string;
  highlights?: number[];
}

export interface LanguageComparison {
  languages: CodeExample[];
  metrics: ComparisonMetric[];
}

export interface ComparisonMetric {
  name: string;
  values: { language: string; value: number; unit?: string }[];
  description?: string;
}

// Benchmark types
export interface BenchmarkData {
  name: string;
  value: number;
  color: string;
  icon?: string;
}

// Memory visualization types
export interface MemoryBlock {
  id: string;
  type: 'stack' | 'heap' | 'static';
  name: string;
  size: number;
  address: string;
  color: string;
  children?: MemoryBlock[];
}

export interface MemoryState {
  stack: MemoryBlock[];
  heap: MemoryBlock[];
  time: number;
}

// Event loop types
export interface Task {
  id: string;
  type: 'macro' | 'micro' | 'render';
  name: string;
  duration: number;
  color: string;
}

export interface EventLoopState {
  callStack: string[];
  macroTaskQueue: Task[];
  microTaskQueue: Task[];
  webApis: Task[];
  currentPhase: 'executing' | 'checking-micro' | 'checking-macro' | 'rendering';
}

// Timeline types
export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

// Skill matrix types
export interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
  color: string;
}

export interface SkillProgression {
  year: number;
  skills: Skill[];
}

// Architecture diagram types
export interface ArchitectureNode {
  id: string;
  label: string;
  type: 'service' | 'database' | 'cache' | 'queue' | 'cdn' | 'client';
  x: number;
  y: number;
  color: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
}

export interface ArchitectureDiagram {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  title: string;
}

// Theme types
export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
  };
}

// Navigation types
export type NavigationDirection = 'next' | 'prev' | 'first' | 'last' | 'goto';

export interface NavigationState {
  currentSlide: number;
  totalSlides: number;
  currentSection: SectionType;
  isAnimating: boolean;
}

// PDF export types
export interface PDFExportOptions {
  format: 'a4' | 'letter' | '16:9';
  quality: 'low' | 'medium' | 'high';
  includeNotes: boolean;
}

// 3D Scene types
export interface SceneConfig {
  cameraPosition: [number, number, number];
  lightIntensity: number;
  ambientIntensity: number;
  fogColor: string;
  fogNear: number;
  fogFar: number;
}
