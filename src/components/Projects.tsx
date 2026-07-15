import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Sparkles, Code2, Play, Volume2, Cpu, Check, Layers, AlertCircle, X } from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<"overview" | "sandbox" | "code">("overview");

  // Sandbox states for each project
  const [springStiffness, setSpringStiffness] = useState(380);
  const [springDamping, setSpringDamping] = useState(16);
  const [springScale, setSpringScale] = useState(1);
  const [triggerRebound, setTriggerRebound] = useState(false);

  const [canvasDots, setCanvasDots] = useState<any[]>([]);
  const [dotsCount, setDotsCount] = useState(500);

  const [synthesizerType, setSynthesizerType] = useState<"sine" | "sawtooth" | "triangle">("sine");
  const [synthPlaying, setSynthPlaying] = useState(false);

  const [customSpacing, setCustomSpacing] = useState(16);
  const [customBorderRadius, setCustomBorderRadius] = useState(8);
  const [customBgColor, setCustomBgColor] = useState("indigo");

  const categories = [
    { id: "all", label: "All" },
    { id: "Creative UI", label: "Creative UI" },
    { id: "Performance", label: "Performance" },
    { id: "Developer Tool", label: "Dev Tools" },
    { id: "Full-stack", label: "Full-Stack" }
  ];

  const filteredProjects = PROJECTS_DATA.filter(
    (project) => selectedCategory === "all" || project.category === selectedCategory
  );

  // Trigger spring bounce animation
  const handleSpringTrigger = () => {
    setTriggerRebound(true);
    setSpringScale(1.25);
    setTimeout(() => {
      setSpringScale(1);
      setTriggerRebound(false);
    }, 450);
  };

  // Generate dots for Canvas simulation
  const handleGenerateDots = () => {
    const dots = [];
    for (let i = 0; i < dotsCount; i++) {
      dots.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        color: Math.random() > 0.5 ? "bg-indigo-500" : "bg-emerald-400"
      });
    }
    setCanvasDots(dots);
  };

  // Web Audio trigger for Tone synthesis
  const handlePlayTone = (freq: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = synthesizerType;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
      
      setSynthPlaying(true);
      setTimeout(() => setSynthPlaying(false), 500);
    } catch (e) {
      console.error("Audio block:", e);
    }
  };

  const openProjectModal = (project: Project) => {
    setActiveProject(project);
    setModalTab("overview");
  };

  return (
    <section id="projects" className="py-24 bg-neutral-900/20 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              [ 02 // CURATED WORK ]
            </span>
            <div className="h-px w-16 bg-indigo-500/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Curated Shipped Applications
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-indigo-600/10 text-indigo-400 font-bold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group rounded-2xl bg-neutral-900/40 border border-white/5 overflow-hidden flex flex-col justify-between hover:border-indigo-500/10 hover:bg-neutral-900/60 transition-all duration-300"
            >
              <div>
                {/* Image Showcase */}
                <div className="relative h-48 overflow-hidden bg-neutral-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 rounded-md bg-neutral-950/80 backdrop-blur-md border border-white/10 text-[9px] font-mono font-bold tracking-wider uppercase text-indigo-300">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[10px] text-neutral-500 font-bold">
                      {project.metrics[0].value}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Highlights/Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-neutral-950 border border-white/5 text-[10px] font-mono text-neutral-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-white/5 mt-4 flex items-center justify-between">
                <button
                  id={`view-details-${project.id}`}
                  onClick={() => openProjectModal(project)}
                  className="px-4 py-2 bg-neutral-950 hover:bg-neutral-900 border border-white/10 hover:border-indigo-500/30 text-[10px] font-mono font-semibold text-neutral-300 hover:text-white rounded-lg cursor-pointer flex items-center gap-1.5 transition-all"
                >
                  <Cpu size={12} className="text-indigo-400" />
                  explore_sandbox()
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer referrer"
                    className="w-8 h-8 rounded-lg flex items-center justify-center border border-white/5 text-neutral-400 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <Github size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Modal Overlay */}
        <AnimatePresence>
          {activeProject && (
            <div
              id="project-details-overlay"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md overflow-y-auto"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="bg-neutral-900 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase">
                      {activeProject.category}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight mt-1">
                      {activeProject.title}
                    </h3>
                  </div>
                  <button
                    id="close-modal-btn"
                    onClick={() => setActiveProject(null)}
                    className="w-8 h-8 rounded-lg border border-white/10 hover:border-white/20 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer hover:bg-white/5 transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Navigation Tabs inside Modal */}
                <div className="px-6 border-b border-white/5 flex gap-4 bg-neutral-900/60">
                  <button
                    onClick={() => setModalTab("overview")}
                    className={`py-3 text-xs font-mono font-medium border-b-2 transition-all cursor-pointer ${
                      modalTab === "overview"
                        ? "border-indigo-500 text-indigo-400"
                        : "border-transparent text-neutral-400 hover:text-white"
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setModalTab("sandbox")}
                    className={`py-3 text-xs font-mono font-medium border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                      modalTab === "sandbox"
                        ? "border-indigo-500 text-indigo-400"
                        : "border-transparent text-neutral-400 hover:text-white"
                    }`}
                  >
                    <Sparkles size={12} className="text-indigo-400" />
                    Interactive Sandbox
                  </button>
                  <button
                    onClick={() => setModalTab("code")}
                    className={`py-3 text-xs font-mono font-medium border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                      modalTab === "code"
                        ? "border-indigo-500 text-indigo-400"
                        : "border-transparent text-neutral-400 hover:text-white"
                    }`}
                  >
                    <Code2 size={12} className="text-neutral-500" />
                    Source Snippet
                  </button>
                </div>

                {/* Content body */}
                <div className="p-6 overflow-y-auto flex-1">
                  {modalTab === "overview" && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                      {/* Left Column: Description & Highlights */}
                      <div className="md:col-span-8 space-y-6">
                        <p className="text-sm text-neutral-300 leading-relaxed">
                          {activeProject.longDescription}
                        </p>

                        <div className="space-y-3">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold">
                            Key Core Highlights
                          </h4>
                          <ul className="space-y-2">
                            {activeProject.highlights.map((high, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-400">
                                <Check size={12} className="text-indigo-400 mt-1 flex-shrink-0" />
                                <span className="leading-relaxed">{high}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right Column: Performance Stats & Tags */}
                      <div className="md:col-span-4 space-y-6">
                        {/* Metrics Panel */}
                        <div className="p-4 rounded-xl bg-neutral-950 border border-white/5 space-y-4">
                          <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                            Audit Benchmarks
                          </h4>
                          <div className="space-y-3.5">
                            {activeProject.metrics.map((metric, idx) => (
                              <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                                <span className="text-[11px] text-neutral-400 font-mono">{metric.label}</span>
                                <span className="text-xs font-bold text-white font-mono">{metric.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies Tags */}
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                            Architecture Stack
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {activeProject.tags.map((tag) => (
                              <span key={tag} className="px-2.5 py-1 rounded-md bg-neutral-950 border border-white/5 text-[10px] font-mono text-neutral-400">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {modalTab === "sandbox" && (
                    <div className="space-y-6">
                      <div className="p-4 rounded-xl bg-neutral-950/60 border border-white/5 flex items-start gap-3">
                        <AlertCircle size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-neutral-400 leading-normal font-mono">
                          This is a dynamic, in-browser simulator demonstrating the core engineering of this project. Toggle and play with the interactive controls below.
                        </p>
                      </div>

                      {/* 1. Sandbox for Aether UI */}
                      {activeProject.id === "aether-ui" && (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-neutral-950 p-6 rounded-xl border border-white/5">
                          {/* Left: Controls */}
                          <div className="md:col-span-5 space-y-4">
                            <h4 className="text-xs font-mono font-bold uppercase text-neutral-400 mb-2">Spring Configurations</h4>
                            
                            <div>
                              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-1">
                                <span>Stiffness ({springStiffness})</span>
                              </div>
                              <input
                                type="range"
                                min="100"
                                max="800"
                                step="10"
                                value={springStiffness}
                                onChange={(e) => setSpringStiffness(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-1">
                                <span>Damping ({springDamping})</span>
                              </div>
                              <input
                                type="range"
                                min="5"
                                max="50"
                                step="1"
                                value={springDamping}
                                onChange={(e) => setSpringDamping(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            <button
                              onClick={handleSpringTrigger}
                              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-mono font-medium cursor-pointer"
                            >
                              trigger_spring_bounce()
                            </button>
                          </div>

                          {/* Right: Sandbox Preview */}
                          <div className="md:col-span-7 flex flex-col items-center justify-center py-8 bg-neutral-900 rounded-lg border border-white/5 min-h-[220px]">
                            <motion.div
                              animate={{
                                scale: springScale,
                                rotate: triggerRebound ? [0, -3, 3, -1, 0] : 0
                              }}
                              transition={{
                                type: "spring",
                                stiffness: springStiffness,
                                damping: springDamping
                              }}
                              className="w-32 h-32 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex flex-col items-center justify-center text-white p-4 shadow-xl cursor-pointer"
                              onClick={handleSpringTrigger}
                            >
                              <Cpu size={28} className="mb-2 animate-pulse" />
                              <span className="font-mono text-[10px] tracking-wide uppercase">Spring Box</span>
                            </motion.div>
                          </div>
                        </div>
                      )}

                      {/* 2. Sandbox for Veloce Canvas */}
                      {activeProject.id === "veloce-analytics" && (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-neutral-950 p-6 rounded-xl border border-white/5">
                          {/* Left: Controls */}
                          <div className="md:col-span-5 space-y-4">
                            <h4 className="text-xs font-mono font-bold uppercase text-neutral-400 mb-2">Scatter Node Parameters</h4>
                            
                            <div>
                              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-1">
                                <span>Simulated Points ({dotsCount})</span>
                              </div>
                              <input
                                type="range"
                                min="50"
                                max="1500"
                                step="50"
                                value={dotsCount}
                                onChange={(e) => setDotsCount(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            <button
                              onClick={handleGenerateDots}
                              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-mono font-medium cursor-pointer"
                            >
                              populate_coordinates()
                            </button>
                          </div>

                          {/* Right: Sandbox Preview */}
                          <div className="md:col-span-7 bg-neutral-900 rounded-lg border border-white/5 p-4 min-h-[220px] relative flex flex-wrap items-center justify-center">
                            {canvasDots.length === 0 ? (
                              <div className="text-center py-10">
                                <p className="text-xs font-mono text-neutral-500 mb-2">Click Populate coordinates to generate arrays.</p>
                                <span className="text-[10px] font-mono text-indigo-400">0 elements drawn currently</span>
                              </div>
                            ) : (
                              <div className="w-full h-44 relative bg-neutral-950 rounded border border-white/5 overflow-hidden">
                                {canvasDots.map((dot, idx) => (
                                  <div
                                    key={idx}
                                    className={`absolute rounded-full ${dot.color}`}
                                    style={{
                                      left: `${dot.x}%`,
                                      top: `${dot.y}%`,
                                      width: `${dot.size}px`,
                                      height: `${dot.size}px`
                                    }}
                                  />
                                ))}
                                <div className="absolute bottom-2 right-2 bg-neutral-900/80 backdrop-blur px-2 py-0.5 rounded border border-white/5 font-mono text-[8px] text-neutral-400">
                                  Coordinates: {canvasDots.length} | Status: Drawn
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* 3. Sandbox for DevDeck Code Studio */}
                      {activeProject.id === "devdeck-studio" && (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-neutral-950 p-6 rounded-xl border border-white/5">
                          {/* Left: Controls */}
                          <div className="md:col-span-5 space-y-4">
                            <h4 className="text-xs font-mono font-bold uppercase text-neutral-400 mb-2">Token Config</h4>
                            
                            <div>
                              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-1">
                                <span>Padding spacing ({customSpacing}px)</span>
                              </div>
                              <input
                                type="range"
                                min="8"
                                max="32"
                                step="2"
                                value={customSpacing}
                                onChange={(e) => setCustomSpacing(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-1">
                                <span>Border Radius ({customBorderRadius}px)</span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="24"
                                step="2"
                                value={customBorderRadius}
                                onChange={(e) => setCustomBorderRadius(Number(e.target.value))}
                                className="w-full accent-indigo-500"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-[11px] font-mono text-neutral-500 mb-2">
                                <span>Accent Color Theme</span>
                              </div>
                              <div className="flex gap-2">
                                {["indigo", "emerald", "rose", "purple"].map((col) => (
                                  <button
                                    key={col}
                                    onClick={() => setCustomBgColor(col)}
                                    className={`w-6 h-6 rounded-full cursor-pointer border ${
                                      customBgColor === col ? "border-white" : "border-transparent"
                                    } ${
                                      col === "indigo" ? "bg-indigo-500" :
                                      col === "emerald" ? "bg-emerald-500" :
                                      col === "rose" ? "bg-rose-500" : "bg-purple-500"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Right: Sandbox Preview */}
                          <div className="md:col-span-7 bg-neutral-900 rounded-lg border border-white/5 p-6 min-h-[220px] flex items-center justify-center">
                            <div
                              style={{
                                padding: `${customSpacing}px`,
                                borderRadius: `${customBorderRadius}px`
                              }}
                              className={`w-full max-w-[280px] bg-neutral-950 border border-white/5 shadow-2xl transition-all`}
                            >
                              <div className="flex gap-1.5 mb-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                              </div>
                              <div className={`h-8 w-12 rounded mb-3 ${
                                customBgColor === "indigo" ? "bg-indigo-600" :
                                customBgColor === "emerald" ? "bg-emerald-600" :
                                customBgColor === "rose" ? "bg-rose-600" : "bg-purple-600"
                              }`} />
                              <div className="h-2 w-full bg-neutral-800 rounded mb-1.5" />
                              <div className="h-2 w-3/4 bg-neutral-800 rounded" />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 4. Sandbox for Helix Audio */}
                      {activeProject.id === "helix-music" && (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-neutral-950 p-6 rounded-xl border border-white/5">
                          {/* Left: Controls */}
                          <div className="md:col-span-5 space-y-4">
                            <h4 className="text-xs font-mono font-bold uppercase text-neutral-400 mb-2">Oscillator Waveform</h4>
                            
                            <div className="flex gap-2 mb-4">
                              {["sine", "sawtooth", "triangle"].map((type) => (
                                <button
                                  key={type}
                                  onClick={() => setSynthesizerType(type as any)}
                                  className={`flex-1 py-1 px-2 rounded font-mono text-[10px] uppercase border cursor-pointer transition-all ${
                                    synthesizerType === type
                                      ? "bg-indigo-600/10 border-indigo-500 text-indigo-400 font-bold"
                                      : "bg-neutral-900 border-white/5 text-neutral-400 hover:text-white"
                                  }`}
                                >
                                  {type}
                                </button>
                              ))}
                            </div>

                            <div className="grid grid-cols-4 gap-2">
                              {[261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25].map((freq, idx) => {
                                const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
                                return (
                                  <button
                                    key={idx}
                                    onClick={() => handlePlayTone(freq)}
                                    className="p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 hover:border-indigo-500/30 rounded text-center cursor-pointer transition-all flex flex-col items-center"
                                  >
                                    <Volume2 size={12} className="text-neutral-500 hover:text-indigo-400 mb-1" />
                                    <span className="font-mono text-[10px] font-bold text-white">{notes[idx]}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Right: Sandbox Preview */}
                          <div className="md:col-span-7 bg-neutral-900 rounded-lg border border-white/5 p-4 min-h-[220px] flex flex-col justify-center items-center">
                            <div className="flex items-center gap-2 mb-4">
                              <Volume2 className={synthPlaying ? "text-indigo-400 animate-bounce" : "text-neutral-600"} size={18} />
                              <span className="font-mono text-xs text-neutral-300">
                                {synthPlaying ? "Oscillator Synthesizing Node..." : "Click notes to trigger synthesized Audio"}
                              </span>
                            </div>

                            {/* Simulated waveform canvas */}
                            <div className="w-full h-24 bg-neutral-950 border border-white/5 rounded-lg overflow-hidden relative flex items-center justify-center">
                              {synthPlaying ? (
                                <div className="flex items-center gap-[3px] h-12">
                                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((idx) => (
                                    <motion.span
                                      key={idx}
                                      animate={{ height: [8, Math.random() * 32 + 10, 8] }}
                                      transition={{ repeat: Infinity, duration: 0.6, delay: idx * 0.05 }}
                                      className="w-[3px] bg-gradient-to-t from-indigo-500 to-purple-500 rounded-full"
                                    />
                                  ))}
                                </div>
                              ) : (
                                <div className="h-[2px] w-4/5 bg-neutral-800 rounded" />
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {modalTab === "code" && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-neutral-950 px-4 py-2 rounded-t-lg border-t border-x border-white/5">
                        <span className="font-mono text-[10px] text-neutral-500">React_Component.tsx</span>
                        <span className="font-mono text-[9px] text-indigo-400 uppercase font-bold">TypeScript Code</span>
                      </div>
                      <pre className="p-5 rounded-b-lg bg-neutral-950 border border-white/5 overflow-x-auto text-[11px] font-mono text-indigo-200 leading-relaxed max-h-[400px]">
                        <code>{activeProject.codeSnippet}</code>
                      </pre>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/5 bg-neutral-950/60 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-neutral-500">
                    Press ESC or Click Outside to close
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveProject(null)}
                      className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded-lg text-xs font-mono border border-white/5 cursor-pointer"
                    >
                      close_modal()
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
