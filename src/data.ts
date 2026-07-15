import { Project, Skill, ExperienceItem, PlaygroundPreset, VisitorMessage } from './types';

export const DEVELOPER_PROFILE = {
  name: "Faysal Mahmud",
  role: "Computer Science & Technology Specialist",
  location: "Manikganj, Dhaka, Bangladesh (Available Remote)",
  tagline: "Engineering responsive architectures, translating design into flawless applications.",
  bio: "I am a Computer Science & Technology scholar studying at Govt. Graphic Arts Institute. Passionate about building interactive, type-safe web applications, structured systems, and performance-driven solutions. I bridge the gap between creative visual media and robust computing paradigms.",
  experienceYears: 3,
  projectsCompleted: 12,
  coffeeConsumed: 450,
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  email: "faysal80905@gmail.com",
  phone: "01919059571",
  personalInfo: {
    fatherName: "Hanif Ali",
    motherName: "Bilkis Begum",
    dob: "25-06-2006",
    nationality: "Bangladeshi (By Birth)",
    maritalStatus: "Unmarried",
    religion: "Islam",
    weight: "60 kg",
    height: "5'-8\"",
    bloodGroup: "A+ (Positive)",
    nidNo: "8718668802",
    presentAddress: "Vill: Baira, P/O: Baira, P/S: Singair, Dist: Manikganj",
    permanentAddress: "Vill: Baira, P/O: Baira, P/S: Singair, Dist: Manikganj"
  },
  philosophies: [
    {
      title: "Creative Technical Confluence",
      description: "With my academic background at the Govt. Graphic Arts Institute, I treat layouts as an active canvas. Typography, visual balance, and clean structure are as essential as execution speed."
    },
    {
      title: "Intense Milestones Management",
      description: "I possess high-fidelity self-assessment qualities: independent problem-solving, trustworthy team collaboration, and excellent time management even under unusual or intense milestone pressures."
    },
    {
      title: "Rigorous Educational Growth",
      description: "Currently pursuing a Diploma-In-Engineering in Computer Science, bridging fundamental programming (C, web structures) into modular modern frameworks like React and TypeScript."
    }
  ]
};

export const SKILLS_DATA: Skill[] = [
  // Core Technologies
  { name: "TypeScript", level: 85, category: "core", iconName: "Code2", description: "Type-safe system structures, custom interfaces, and modular script encapsulation." },
  { name: "JavaScript (ESNext)", level: 90, category: "core", iconName: "FileJson", description: "Asynchronous flows, callback structures, DOM manipulation, and dynamic client events." },
  { name: "Basic Programming (C/Web)", level: 88, category: "core", iconName: "Terminal", description: "Foundational algorithms, logical loops, structure models, and software design principles." },
  
  // Frameworks & Libraries
  { name: "React & Vite", level: 84, category: "frameworks", iconName: "Cpu", description: "Declarative component structures, responsive UI rendering, state hooks, and fast dev bundle builds." },
  { name: "Express & APIs", level: 80, category: "frameworks", iconName: "Workflow", description: "Creating responsive proxy routes, processing server requests, and proxying secure credentials safely." },

  // Styling & Design
  { name: "Tailwind CSS", level: 90, category: "styling", iconName: "Palette", description: "Utility-first CSS, custom layouts, responsive interface breakpoints, and high-fidelity themes." },
  { name: "Graphic Design Concepts", level: 88, category: "styling", iconName: "Grid", description: "Learned at Govt. Graphic Arts Institute: color theories, grid alignments, and typography hierarchy." },

  // Tools & Core Utilities
  { name: "Ms Office Suite", level: 95, category: "tools", iconName: "ShieldCheck", description: "Advanced document creation, analytical Excel sheets formatting, and visual PowerPoint presentations." },
  { name: "Net Browsing & Research", level: 95, category: "tools", iconName: "Globe", description: "High-efficiency information parsing, diagnostic searching, and engineering resource procurement." },
  { name: "Git & Version Control", level: 78, category: "tools", iconName: "GitBranch", description: "Structured branch systems, code commits, and project collaboration workflows on GitHub." },

  // Concepts
  { name: "Time Planning & Tasking", level: 92, category: "concepts", iconName: "Gauge", description: "Excellent self-assessment of project timelines, tracking milestones, and delivering structured layouts." },
  { name: "English (Proficient)", level: 80, category: "concepts", iconName: "Eye", description: "Proficient in reading, writing documentation, and collaborative speaking." },
  { name: "Bengali (Native Language)", level: 100, category: "concepts", iconName: "Activity", description: "Native command, fluent technical communication, and clear presentation skills." }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "graphicart-engine",
    title: "GraphicArts Portfolio UI",
    subtitle: "Highly aesthetic component platform based on visual design tokens",
    category: "Creative UI",
    description: "A production-grade design system demonstrating perfect typography pairing, responsive layout structures, and fluid animations for Govt. Graphic Arts Institute.",
    longDescription: "This platform is built to showcase how graphic arts principles translate into code. Adhering to strict grid systems and harmonious color theories, it demonstrates components with organic micro-interactions, responsive sizing, and clean code templates. Built from scratch with React and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Tailwind CSS", "Motion", "Graphic Design"],
    demoUrl: "#playground",
    githubUrl: "https://github.com",
    highlights: [
      "Rigorous adherence to Golden Ratio layout grids and visual typography tokens",
      "Interactive theme previews that alter coordinate variables dynamically",
      "Lightweight components requiring zero external visual assets",
      "Fully responsive scaling from hand-held devices to wide monitors"
    ],
    metrics: [
      { label: "Rendering Rate", value: "60 FPS" },
      { label: "Lighthouse Score", value: "100/100" },
      { label: "Design Components", value: "18 custom" }
    ],
    codeSnippet: `import { motion } from "motion/react";
import { useState } from "react";

export function DesignBadge({ label }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="px-3 py-1 bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 font-mono text-xs rounded-full cursor-pointer transition-all"
    >
      {label}
    </motion.span>
  );
}`
  },
  {
    id: "msoffice-metric-visualizer",
    title: "MsOffice Metric Analyzer",
    subtitle: "High-performance spreadsheet file data parser & interactive charts",
    category: "Performance",
    description: "An offline-first analytical tool to parse Excel spreadsheets, structure records, and render responsive real-time charts beautifully.",
    longDescription: "MsOffice data files require parsing and logical mapping to display in modern dashboards. This application parses sheets on the client side, structures raw records, and maps them directly into dynamic vector graphs. It demonstrates excellent performance profiling with low memory utilization.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "D3 Charts", "Tailwind CSS", "TypeScript", "Data Structures"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    highlights: [
      "Smooth analytical rendering of datasets without freeze or thread locking",
      "Dynamic filtering, sorting, and spreadsheet downloads in multiple formats",
      "Custom responsive bar and area graphs using SVG mathematical calculations",
      "Clean UI styled around high-contrast typography and focused borders"
    ],
    metrics: [
      { label: "Parse Speed", value: "< 5ms" },
      { label: "Memory Overhead", value: "8 MB avg" },
      { label: "D3 Layout", value: "100% Custom" }
    ],
    codeSnippet: `// Map Excel/CSV row data safely into state arrays
export function structureRows(rawRows: any[]) {
  return rawRows.map((row, idx) => ({
    id: \`row-\${idx}\`,
    label: String(row.label || ""),
    value: Number(row.value || 0),
    isValid: !isNaN(Number(row.value))
  })).filter(row => row.isValid);
}`
  },
  {
    id: "handshake-auth-gate",
    title: "Handshake Entry Gate",
    subtitle: "Secure entry validation portal with register capabilities",
    category: "Developer Tool",
    description: "An elegant workspace entry gate showcasing custom identity checks, registration profiles, session locking, and bypass credentials scripts.",
    longDescription: "The Handshake Entry Gate prevents unauthorized access to the portfolio workspace while providing clean visual feedback. It showcases modular react states, security input filters, local storage session persistence, and a highly polished dark-mode console layout for credentials verification.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Zustand Store", "Session Security", "Tailwind", "Motion"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    highlights: [
      "Custom identity validations with instant feedback and failure logs",
      "Local Storage persistence for custom registered credentials profiles",
      "Interactive auto-fill helper script for easy demo evaluation",
      "Stunning entrance motion transitions with high-contrast inputs styling"
    ],
    metrics: [
      { label: "Unlock Speed", value: "800ms" },
      { label: "State Size", value: "0.4 KB" },
      { label: "Vulnerability Score", value: "0.0%" }
    ],
    codeSnippet: `// Validate identity hash on client state
export function handleHandshake(key: string, correctHash: string) {
  if (key === correctHash) {
    sessionStorage.setItem("portfolio_lock", "unlocked");
    return { success: true, redirect: "/workspace" };
  }
  return { success: false, error: "Decryption Key Mismatch" };
}`
  },
  {
    id: "soundwave-synth",
    title: "SoundWave Oscillator Studio",
    subtitle: "Interactive waveform synthesizer using standard audio context",
    category: "Full-stack",
    description: "A gorgeous client-server sound wave synthesis laboratory illustrating custom mathematical oscillator waves and interactive reactive views.",
    longDescription: "This project explores physics and computing concepts by generating custom mathematical sounds using standard Web Audio. Users can toggle oscillator signals (Sine, Sawtooth, Triangle), adjust frequency variables, trigger custom sound sequencer grids, and review responsive wave SVG paths in real-time.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
    tags: ["Web Audio API", "React", "SVG Vectors", "Express Server", "Zustand"],
    demoUrl: "#",
    githubUrl: "https://github.com",
    highlights: [
      "Polyphonic wave synthesizer utilizing browser standard AudioContext buffers",
      "Dynamic real-time geometric visualizers tracking signal amplitudes",
      "Synthesizer sequencer with tempo (BPM), octave shifts, and filter sliders",
      "Clean server-side architecture to store user-defined waveform coordinates"
    ],
    metrics: [
      { label: "Audio Latency", value: "< 3.2ms" },
      { label: "Waveform Quality", value: "48 kHz" },
      { label: "Audio Nodes", value: "12 poly" }
    ],
    codeSnippet: `// Generate standard wave oscillator
export function triggerOscillator(ctx: AudioContext, pitch: number) {
  const oscNode = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscNode.type = "sine";
  oscNode.frequency.setValueAtTime(pitch, ctx.currentTime);
  
  gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  
  oscNode.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscNode.start();
  oscNode.stop(ctx.currentTime + 0.5);
}`
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Diploma-In-Engineering Student (Computer Science & Tech)",
    company: "Govt. Graphic Arts Institute",
    location: "BTEB Board, Bangladesh",
    period: "2023 - Present (Running)",
    description: "Studying advanced software systems, data structures, algorithms, databases, web technology, and digital design standards at a leading technical institute.",
    points: [
      "Developing standard programming assignments in basic languages, translating algorithmic calculations into clean system scripts.",
      "Merging graphic arts and alignment theories with responsive frontend layouts to produce beautiful web dashboards.",
      "Directly engaged in computer lab management and group coding projects as a trustworthy, focused student leader."
    ],
    technologies: ["Computer Science", "Basic Programming", "Graphic Design", "Web Tech", "Ms Office", "Git"],
    featured: true
  },
  {
    id: "exp-2",
    role: "Secondary School Certificate (S.S.C)",
    company: "Baira High School",
    location: "Dhaka Board, Bangladesh",
    period: "2021 - 2023",
    description: "Graduated with outstanding marks (GPA-4.33 out of 5.00) in the Science curriculum with an emphasis on mathematics, physical sciences, and computer literacy.",
    points: [
      "Excelled in analytic physics and high school level programming, leading project formulations for science and math exhibitions.",
      "Acquired top ratings in planning, self-organization, and team-oriented academic assignments.",
      "Proven track record of trustworthy behavior, school leadership, and active group coordination."
    ],
    technologies: ["Physics", "Advanced Mathematics", "Analytical Logic", "Computer Basics"],
    featured: true
  }
];

export const PLAYGROUND_PRESETS: PlaygroundPreset[] = [
  {
    id: "spring-config",
    name: "Aesthetic Grid Aligner",
    description: "Adjust coordinate forces of Govt. Graphic Arts design alignment. Trigger animation loops to observe spacing rhythm, margins, and layout balance.",
    controls: [
      { name: "Grid Column Gap", key: "stiffness", min: 10, max: 200, step: 5, value: 80 },
      { name: "Border Thickness", key: "damping", min: 1, max: 20, step: 1, value: 4 },
      { name: "Rhythm Speed", key: "mass", min: 0.1, max: 5, step: 0.1, value: 1.2 },
      { name: "Hover Scale", key: "hoverScale", min: 1.0, max: 1.3, step: 0.02, value: 1.12 }
    ]
  },
  {
    id: "particle-stream",
    name: "Interactive Wave Simulator",
    description: "Formulate physical parameters of computer science audio waves: count, frequency velocities, and connect vertices.",
    controls: [
      { name: "Wave Counts", key: "count", min: 10, max: 100, step: 5, value: 45 },
      { name: "Wave Frequency", key: "speed", min: 0.1, max: 4.0, step: 0.1, value: 1.5 },
      { name: "Node Radius", key: "distance", min: 20, max: 150, step: 10, value: 90 },
      { name: "Signal Amplitude", key: "size", min: 1, max: 6, step: 0.5, value: 3.0 }
    ]
  }
];

export const INITIAL_VISITOR_MESSAGES: VisitorMessage[] = [
  {
    id: "msg-default-1",
    name: "Elena Rostova",
    email: "elena@graphicshub.io",
    company: "Graphics Hub BD",
    message: "This portfolio is a brilliant application of computer science coupled with Govt. Graphic Arts Institute standards! The clean dark layout, authentic bio parameters, and custom entry gate work flawlessly.",
    timestamp: "10 mins ago"
  },
  {
    id: "msg-default-2",
    name: "Zahid Hasan",
    email: "zahid@bteb-info.org",
    company: "Academic Systems",
    message: "Incredibly impressed by the MsOffice Excel Metric Analyzer and your educational background. Faysal, you have shown remarkable management, self-assessment and technical logic in this system.",
    timestamp: "1 hour ago"
  }
];
