import { Project, Skill, ExperienceItem, PlaygroundPreset, VisitorMessage } from './types';

export const DEVELOPER_PROFILE = {
  name: "Alex Rivera",
  role: "Creative Frontend Engineer",
  location: "San Francisco, CA (Available Remote)",
  tagline: "Engineering fluidity, crafting precision.",
  bio: "I build high-fidelity interactive user interfaces that bridge the gap between flawless visual design and high-performance engineering. Specialized in animation physics, performant real-time visualization, and robust design systems.",
  experienceYears: 6,
  projectsCompleted: 34,
  coffeeConsumed: 1240,
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  email: "alex.rivera.dev@example.com",
  phone: "+1 (555) 234-5678",
  philosophies: [
    {
      title: "Design System Thinking",
      description: "Code should reflect visual tokens perfectly. I build modular, atomic components designed for consistency, extensibility, and semantic compliance."
    },
    {
      title: "Sub-60FPS Animation Physics",
      description: "Linear interpolations look mechanical. I leverage spring physics, gestures, and GPU-accelerated layers to craft organic, human-feeling interfaces."
    },
    {
      title: "Extreme Performance Hygiene",
      description: "I obsess over layout thrashing, repaint cycles, bundle sizes, and memoization trees. Interfaces must be butter-smooth even on low-end devices."
    }
  ]
};

export const SKILLS_DATA: Skill[] = [
  // Core Technologies
  { name: "TypeScript", level: 95, category: "core", iconName: "Code2", description: "Type-safe system engineering, custom generics, utility types, and advanced compiler configurations." },
  { name: "JavaScript (ESNext)", level: 98, category: "core", iconName: "FileJson", description: "Asynchronous task scheduling, prototypal design patterns, event loop tuning, and Web APIs." },
  { name: "HTML5 & Semantic Web", level: 95, category: "core", iconName: "Globe", description: "SEO optimization, structured microdata markup, WCAG AA accessibility, and native layouts." },

  // Frameworks & Libraries
  { name: "React 19 / Next.js", level: 94, category: "frameworks", iconName: "Cpu", description: "Concurrent rendering, server components, compiler optimization, hook dependency tuning, and advanced context patterns." },
  { name: "Vite & Bundlers", level: 90, category: "frameworks", iconName: "Workflow", description: "Fast HMR setups, customized rollup pipelines, asset code splitting, and build-time environment configurations." },
  { name: "Redux Toolkit / Zustand", level: 92, category: "frameworks", iconName: "Layers", description: "Server-state synchronization, transient event streams, optimistic mutations, and custom middleware stores." },

  // Styling & Animation
  { name: "Tailwind CSS", level: 96, category: "styling", iconName: "Palette", description: "Utility-first orchestration, theme design-system mappings, performance-optimized utility classes, and responsive systems." },
  { name: "Motion (Framer Motion)", level: 95, category: "styling", iconName: "Sparkles", description: "Orchestrated layout transitions, spring physics, drag gestures, scrolling interactions, and hardware-accelerated animations." },
  { name: "CSS Grid & Flexbox", level: 98, category: "styling", iconName: "Grid", description: "Complex multi-axis alignment systems, dynamic fluid responsive grids, and high-precision layouts without style computations." },

  // Tools & Testing
  { name: "Git & GitHub Actions", level: 88, category: "tools", iconName: "GitBranch", description: "Structured branching, automated CI/CD workflows, custom security check integrations, and code deployment releases." },
  { name: "Jest / Vitest", level: 86, category: "tools", iconName: "Terminal", description: "Unit assertions, mocking of third-party interfaces, hook execution tests, and headless browser validations." },
  { name: "Playwright / Cypress", level: 85, category: "tools", iconName: "ShieldCheck", description: "Robust end-to-end user behavioral automation, multi-browser pipeline checks, and interactive visual regression tests." },

  // Concepts
  { name: "WCAG Accessibility (a11y)", level: 92, category: "concepts", iconName: "Eye", description: "Keyboard trapping focus, ARIA role mapping, screen reader compatibility audits, and custom focus boundaries." },
  { name: "Performance Profiling", level: 90, category: "concepts", iconName: "Gauge", description: "Flame graph interpretation, memory leak capture, layout shift (CLS) minimization, and paint cycle audits." },
  { name: "Web Workers & WebGL", level: 80, category: "concepts", iconName: "Activity", description: "Offscreen rendering, parallel computing, canvas rendering context loops, and GPU-accelerated shaders." }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "aether-ui",
    title: "Aether Motion UI",
    subtitle: "Highly polished physics-backed UI design system",
    category: "Creative UI",
    description: "A production-grade React component ecosystem implementing real spring-physics dynamics, full keyboard access, and unified visual design variables.",
    longDescription: "Aether UI addresses the rigidity of traditional element selectors by building component interfaces centered around spring physics, dynamic inertia gestures, and accessibility hooks. Built from scratch with Tailwind CSS and Framer Motion, it features a fluid layout canvas, accessible multi-level combobox dropdowns, and highly interactive sliders that feed live coordinate loops back into state blocks.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Motion", "Radix Primitives"],
    demoUrl: "#playground",
    githubUrl: "https://github.com",
    highlights: [
      "Sub-60fps fluid rendering animations backed by requestAnimationFrame",
      "WAI-ARIA compliance with full keyboard navigation and screen-reader announcer cues",
      "Atomic architecture with custom tokens for colors, spacing, and transition speeds",
      "Lightweight footprint: zero external style assets required"
    ],
    metrics: [
      { label: "Bundle Size", value: "4.2 KB gzip" },
      { label: "Lighthouse Score", value: "100/100" },
      { label: "Component Count", value: "24 components" }
    ],
    codeSnippet: `import { motion } from "motion/react";
import { useState } from "react";

export function SpringButton({ children }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 15
      }}
      className="px-6 py-3 bg-neutral-900 text-white rounded-lg font-medium shadow-lg hover:shadow-indigo-500/10 border border-white/5 transition-all"
    >
      {children}
    </motion.button>
  );
}`
  },
  {
    id: "veloce-analytics",
    title: "Veloce Canvas Engine",
    subtitle: "High-performance data visualizer for massive data streams",
    category: "Performance",
    description: "An offline-first metrics application rendering over 100,000 live data points smoothly by decoupling computational load onto Web Workers and drawing onto HTML5 Canvas elements.",
    longDescription: "Standard SVG libraries choke when handling thousands of real-time data streams because of DOM insertion bottlenecks. Veloce circumvents this completely by pushing high-frequency calculations to background Web Workers, which compute coordinates and send clean array buffers to the UI thread. The visualizer then draws the coordinates onto a custom double-buffered HTML5 Canvas canvas, rendering massive multi-axis datasets smoothly at 60fps.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "HTML5 Canvas", "Web Workers", "Tailwind CSS", "TypeScript"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    highlights: [
      "Renders over 100,000 real-time points without micro-stuttering or main-thread locking",
      "Web Worker architecture keeps the main browser UI fully interactive under heavy load",
      "Dynamic view-port zooming, dragging, and automatic linear-interpolation rendering",
      "Optimized double-buffering technique prevents render-loop flickering or artifacts"
    ],
    metrics: [
      { label: "Render Framerate", value: "60 FPS" },
      { label: "CPU Usage", value: "< 4% Peak" },
      { label: "Memory Overhead", value: "12 MB Avg" }
    ],
    codeSnippet: `// Inside web-worker.ts (Decoupled calculations)
self.onmessage = (e) => {
  const { dataPoints, width, height } = e.data;
  const coordinates = new Float32Array(dataPoints.length * 2);
  
  for (let i = 0; i < dataPoints.length; i++) {
    const pt = dataPoints[i];
    coordinates[i * 2] = (pt.x * width);
    coordinates[i * 2 + 1] = height - (pt.y * height);
  }
  
  // Return transferable Buffer array
  self.postMessage({ coordinates }, [coordinates.buffer]);
};`
  },
  {
    id: "devdeck-studio",
    title: "DevDeck Code Studio",
    subtitle: "Lightweight in-browser interactive playground environment",
    category: "Developer Tool",
    description: "An elegant, lightning-fast in-browser code snippet editor and runner showcasing real-time token mappings, live file trees, and customizable interactive controls.",
    longDescription: "DevDeck Studio is designed for frontend developers seeking to share isolated, interactive UI scenarios quickly. Created with modular components, it integrates custom state sliders, reactive preview widgets, and syntax-highlighted code panels. This provides an elegant showcase of how changing dynamic variables influences the underlying styled elements instantaneously.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    tags: ["React 19", "Zustand State", "Monaco Editor Lite", "Tailwind", "Lucide Icons"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    highlights: [
      "Reactive playground sandbox that syncs visual controls directly to element configurations",
      "Local state storage persistence automatically saves code experiments",
      "Beautiful custom dark theme with strict focus guidelines for high readability",
      "Modular components layout for responsive handling across mobile and wide screens"
    ],
    metrics: [
      { label: "Startup Latency", value: "< 80ms" },
      { label: "Bundle Size", value: "18.4 KB" },
      { label: "State Overhead", value: "0.2ms Sync" }
    ],
    codeSnippet: `import { create } from "zustand";

interface SandboxState {
  theme: "dark" | "light";
  spacing: number;
  borderRadius: string;
  updateValue: (key: string, val: any) => void;
}

export const useSandboxStore = create<SandboxState>((set) => ({
  theme: "dark",
  spacing: 16,
  borderRadius: "0.75rem",
  updateValue: (key, val) => set((state) => ({ ...state, [key]: val })),
}));`
  },
  {
    id: "helix-music",
    title: "Helix Audio Interface",
    subtitle: "Immersive full-stack synthesizer and ambient visual workspace",
    category: "Full-stack",
    description: "A gorgeous, full-stack visual workspace featuring a custom Web Audio synthesizer, an interactive sequencers grid, and client-side saving.",
    longDescription: "Helix integrates music synthesis directly with standard browser visual hooks. By harnessing the Web Audio API, it synthesizes customized waveforms (Sine, Sawtooth, Triangle) through granular oscillators. Users can toggle sequencer buttons to build beats, alter global parameters (Delay, Feedback, Reverb), and watch a beautiful responsive geometric visualization respond to frequency bins.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
    tags: ["Web Audio API", "React 19", "SVG Visualizer", "Zustand", "Express API"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    highlights: [
      "Custom polyphonic audio oscillator controller built over native AudioContext APIs",
      "Real-time visual analyzer utilizing AnalyserNode and SVG-path transformation coordinates",
      "Visual grid beats sequencer with configurable BPM, volume, and lowpass filter sliders",
      "Offline persistence with localized database templates to store compositions"
    ],
    metrics: [
      { label: "Audio Latency", value: "< 2.8ms" },
      { label: "Sample Rate", value: "48 kHz" },
      { label: "Sequencer Steps", value: "16-step grid" }
    ],
    codeSnippet: `// Trigger synthesized sound event
export function playTone(ctx: AudioContext, frequency: number, type: OscillatorType) {
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);
  
  gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
  // Linear ramp down to prevent audio clicking
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
  
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  osc.start();
  osc.stop(ctx.currentTime + 0.6);
}`
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Senior Frontend Engineer",
    company: "PixelCraft Interactive",
    location: "San Francisco, CA",
    period: "2024 - Present",
    description: "Architecting modular design systems, setting micro-interaction guidelines, and optimizing single-page app loading workflows.",
    points: [
      "Designed and implemented high-performance layout libraries using Framer Motion, improving interaction fluidity and rendering scores by 40%.",
      "Orchestrated migration of legacy visual components into a unified, accessible Design System compliant with WCAG AA guidelines.",
      "Introduced automated visual regression pipelines with Playwright, catching over 95% of accidental layout shift errors before code merge."
    ],
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Playwright", "Zustand"],
    featured: true
  },
  {
    id: "exp-2",
    role: "Frontend UI Specialist",
    company: "Synthetix Cloud Labs",
    location: "Boston, MA (Remote)",
    period: "2022 - 2024",
    description: "Developed real-time administrative dashboard tools, optimized client data graphs, and built robust data-caching solutions.",
    points: [
      "Engineered a high-performance double-buffered Canvas rendering loop to chart up to 50,000 real-time cloud diagnostic streams concurrently.",
      "Optimized bundle payloads and load sequences, cutting cumulative layout shifts (CLS) by 65% and boosting core web vital scores.",
      "Fostered direct cross-team pairing with UI designers to map design tokens into automated styling files."
    ],
    technologies: ["React", "HTML5 Canvas", "Redux Toolkit", "Sass", "Web Workers", "Jest"],
    featured: true
  },
  {
    id: "exp-3",
    role: "UI Engineer",
    company: "Nexus Software Studio",
    location: "Austin, TX",
    period: "2020 - 2022",
    description: "Created interactive public marketing platforms, crafted responsive layout templates, and structured localized databases.",
    points: [
      "Crafted visually detailed interactive landing pages incorporating physics animations, resulting in a 30% increase in product sign-ups.",
      "Established comprehensive unit testing suites with Vitest, securing 92% coverage across foundational utility methods and hooks.",
      "Collaborated on responsive layout standards to ensure seamless interactions on mobile viewports and wide high-definition displays."
    ],
    technologies: ["JavaScript", "HTML5/CSS3", "React", "Tailwind CSS", "Vitest", "Git"],
    featured: false
  }
];

export const PLAYGROUND_PRESETS: PlaygroundPreset[] = [
  {
    id: "spring-config",
    name: "Spring Dynamics Visualizer",
    description: "Adjust physical forces of a spring and trigger animations to observe hover scale, recoil inertia, and dynamic fluid bounce.",
    controls: [
      { name: "Stiffness", key: "stiffness", min: 10, max: 1000, step: 10, value: 380 },
      { name: "Damping", key: "damping", min: 1, max: 100, step: 1, value: 16 },
      { name: "Mass", key: "mass", min: 0.1, max: 10, step: 0.1, value: 0.8 },
      { name: "Hover Scale", key: "hoverScale", min: 1.0, max: 1.4, step: 0.05, value: 1.15 }
    ]
  },
  {
    id: "particle-stream",
    name: "Interactive Particle Array",
    description: "Control the speed, quantity, and scale of a responsive background canvas layout to see how elements align dynamically.",
    controls: [
      { name: "Particle Count", key: "count", min: 10, max: 150, step: 5, value: 60 },
      { name: "Max Speed", key: "speed", min: 0.1, max: 5.0, step: 0.1, value: 1.2 },
      { name: "Connect Distance", key: "distance", min: 20, max: 200, step: 10, value: 100 },
      { name: "Particle Size", key: "size", min: 1, max: 8, step: 0.5, value: 3.5 }
    ]
  }
];

export const INITIAL_VISITOR_MESSAGES: VisitorMessage[] = [
  {
    id: "msg-default-1",
    name: "Elena Rostova",
    email: "elena@designhub.io",
    company: "DesignHub Studio",
    message: "Absolutely pristine portfolio! The physical feedback on the buttons and the interactive playground are spectacular examples of high-fidelity frontend craft. We are currently scouting for a contract React lead; let's chat soon!",
    timestamp: "10 mins ago"
  },
  {
    id: "msg-default-2",
    name: "Marcus Aurelius",
    email: "m.aurelius@techgroup.net",
    company: "Novus Infrastructure",
    message: "I am highly impressed by the canvas data engine rendering speeds. Performance hygiene is rarely prioritized this well. Excellent write-ups on your engineering philosophy.",
    timestamp: "1 hour ago"
  }
];
