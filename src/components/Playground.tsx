import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Sliders, Play, Code2, AlertCircle, RefreshCw } from "lucide-react";
import { PLAYGROUND_PRESETS } from "../data";

export default function Playground() {
  const [activePresetId, setActivePresetId] = useState<string>("spring-config");

  // Spring Settings State
  const [stiffness, setStiffness] = useState(380);
  const [damping, setDamping] = useState(16);
  const [mass, setMass] = useState(0.8);
  const [hoverScale, setHoverScale] = useState(1.15);
  const [triggerCount, setTriggerCount] = useState(0);

  // Particle Settings State
  const [particleCount, setParticleCount] = useState(60);
  const [particleSpeed, setParticleSpeed] = useState(1.2);
  const [connectDistance, setConnectDistance] = useState(100);
  const [particleSize, setParticleSize] = useState(3.5);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<any[]>([]);

  // Track canvas size with ResizeObserver
  useEffect(() => {
    if (activePresetId !== "particle-stream" || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: boxWidth, height: boxHeight } = entry.contentRect;
        width = boxWidth;
        height = boxHeight;
        
        // Scale canvas for high-DPI displays
        const dpr = window.devicePixelRatio || 1;
        canvas.width = boxWidth * dpr;
        canvas.height = boxHeight * dpr;
        ctx.scale(dpr, dpr);
        
        canvas.style.width = `${boxWidth}px`;
        canvas.style.height = `${boxHeight}px`;

        // Reset particles in bounds
        initParticles(boxWidth, boxHeight);
      }
    });

    resizeObserver.observe(container);

    // Initialize particles array
    const initParticles = (w: number, h: number) => {
      const arr = [];
      for (let i = 0; i < particleCount; i++) {
        arr.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * particleSpeed,
          vy: (Math.random() - 0.5) * particleSpeed,
          radius: Math.random() * (particleSize - 1) + 1
        });
      }
      particlesRef.current = arr;
    };

    // Render loop
    const render = () => {
      if (!ctx || width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;

      // Update and draw particles
      particles.forEach((p, idx) => {
        p.x += p.vx * (particleSpeed / 1.2);
        p.y += p.vy * (particleSpeed / 1.2);

        // Boundary collision
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Keep inside bounds if window resized down
        if (p.x < 0) p.x = 0;
        if (p.x > width) p.x = width;
        if (p.y < 0) p.y = 0;
        if (p.y > height) p.y = height;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99, 102, 241, 0.7)"; // Indigo
        ctx.fill();

        // Draw links to neighboring particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Fade opacity based on distance
            const alpha = (1 - dist / connectDistance) * 0.18;
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`; // Emerald links
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      animationRef.current = requestAnimationFrame(render);
    };

    // Begin loop
    animationRef.current = requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [activePresetId, particleCount, particleSpeed, connectDistance, particleSize]);

  // Handle particle count adjustments dynamically
  useEffect(() => {
    if (activePresetId !== "particle-stream" || particlesRef.current.length === 0 || !canvasRef.current) return;
    const w = canvasRef.current.clientWidth;
    const h = canvasRef.current.clientHeight;
    
    const currentLength = particlesRef.current.length;
    if (particleCount > currentLength) {
      // Add extra
      const extra = [];
      for (let i = 0; i < (particleCount - currentLength); i++) {
        extra.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * particleSpeed,
          vy: (Math.random() - 0.5) * particleSpeed,
          radius: Math.random() * (particleSize - 1) + 1
        });
      }
      particlesRef.current = [...particlesRef.current, ...extra];
    } else if (particleCount < currentLength) {
      // Crop array
      particlesRef.current = particlesRef.current.slice(0, particleCount);
    }
  }, [particleCount]);

  const handleTriggerBox = () => {
    setTriggerCount((prev) => prev + 1);
  };

  return (
    <section id="playground" className="py-24 bg-neutral-950 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="flex flex-col mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              [ 03 // PLAYGROUND ]
            </span>
            <div className="h-px w-16 bg-indigo-500/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Interactive UI Laboratory
          </h2>
        </div>

        {/* Preset Selector */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <button
            onClick={() => setActivePresetId("spring-config")}
            className={`flex-1 p-5 rounded-xl text-left border cursor-pointer transition-all ${
              activePresetId === "spring-config"
                ? "bg-indigo-600/5 border-indigo-500/30"
                : "bg-neutral-900/30 border-white/5 hover:border-white/10"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className={activePresetId === "spring-config" ? "text-indigo-400" : "text-neutral-500"} size={16} />
              <span className="text-sm font-bold text-white tracking-tight">Spring Physics Simulator</span>
            </div>
            <p className="text-xs text-neutral-400 leading-normal">
              Fine-tune standard Spring constants (stiffness, damping, mass) and tap to trigger live visual updates.
            </p>
          </button>

          <button
            onClick={() => setActivePresetId("particle-stream")}
            className={`flex-1 p-5 rounded-xl text-left border cursor-pointer transition-all ${
              activePresetId === "particle-stream"
                ? "bg-indigo-600/5 border-indigo-500/30"
                : "bg-neutral-900/30 border-white/5 hover:border-white/10"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Sliders className={activePresetId === "particle-stream" ? "text-emerald-400 animate-pulse" : "text-neutral-500"} size={16} />
              <span className="text-sm font-bold text-white tracking-tight">Interactive Particle Canvas</span>
            </div>
            <p className="text-xs text-neutral-400 leading-normal">
              Compute bounding node vectors on a responsive background canvas. Calibrate speeds and connection radii live.
            </p>
          </button>
        </div>

        {/* Sandbox Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Live Sandbox Display */}
          <div className="lg:col-span-7 rounded-2xl bg-neutral-900/40 border border-white/5 p-6 flex flex-col justify-between min-h-[360px] relative overflow-hidden">
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest font-bold">
                interactive_viewport.view
              </span>
            </div>

            {/* Simulated Stage */}
            <div className="flex-1 flex items-center justify-center py-10 relative">
              <AnimatePresence mode="wait">
                {activePresetId === "spring-config" ? (
                  <motion.div
                    key="spring-stage"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center gap-6"
                  >
                    <motion.button
                      id="spring-ball"
                      onClick={handleTriggerBox}
                      whileHover={{ scale: hoverScale }}
                      whileTap={{ scale: 0.92 }}
                      animate={{
                        y: triggerCount ? [0, -25, 0] : 0,
                        rotate: triggerCount ? [0, -8, 8, 0] : 0
                      }}
                      transition={{
                        type: "spring",
                        stiffness: stiffness,
                        damping: damping,
                        mass: mass
                      }}
                      className="w-24 h-24 rounded-2xl bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/20 shadow-xl shadow-indigo-600/15 cursor-pointer flex items-center justify-center text-white"
                    >
                      <Sparkles size={28} />
                    </motion.button>
                    <span className="font-mono text-[10px] text-neutral-500 text-center">
                      Hover, tap, or click to trigger custom recoil loops!
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="particle-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    ref={containerRef}
                    className="w-full h-64 bg-neutral-950 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center"
                  >
                    <canvas ref={canvasRef} className="absolute inset-0 block" />
                    <div className="absolute pointer-events-none z-10 font-mono text-[9px] text-neutral-500/60 bg-neutral-950/80 px-2.5 py-1.5 rounded-lg border border-white/5">
                      Nodes calculated: {particleCount} | Link threshold: {connectDistance}px
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Micro Details panel */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-neutral-500 font-mono text-[10px]">
                <AlertCircle size={12} className="text-indigo-400" />
                <span>Computed real-time on GPU layer</span>
              </div>
              
              {activePresetId === "spring-config" && (
                <button
                  onClick={() => {
                    setStiffness(380);
                    setDamping(16);
                    setMass(0.8);
                    setHoverScale(1.15);
                  }}
                  className="font-mono text-[9px] text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer bg-neutral-950 px-2 py-1 rounded border border-white/5"
                >
                  <RefreshCw size={10} />
                  reset()
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: Sliders Panel & Code Preview */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Sliders Area */}
            <div className="p-6 bg-neutral-900/30 border border-white/5 rounded-2xl space-y-6">
              <h3 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                <Sliders size={14} />
                Control Board
              </h3>

              <AnimatePresence mode="wait">
                {activePresetId === "spring-config" ? (
                  <motion.div
                    key="spring-sliders"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-4"
                  >
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Stiffness (Tension)</span>
                        <span className="text-white font-bold">{stiffness}</span>
                      </div>
                      <input
                        id="stiffness-slider"
                        type="range"
                        min="50"
                        max="800"
                        step="10"
                        value={stiffness}
                        onChange={(e) => setStiffness(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                      <p className="text-[10px] text-neutral-500 mt-1">High values increase acceleration and rebound energy.</p>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Damping (Friction)</span>
                        <span className="text-white font-bold">{damping}</span>
                      </div>
                      <input
                        id="damping-slider"
                        type="range"
                        min="2"
                        max="60"
                        step="1"
                        value={damping}
                        onChange={(e) => setDamping(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                      <p className="text-[10px] text-neutral-500 mt-1">Controls animation recoil. Low damping adds bouncy ripples.</p>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Mass (Weight)</span>
                        <span className="text-white font-bold">{mass}</span>
                      </div>
                      <input
                        id="mass-slider"
                        type="range"
                        min="0.1"
                        max="5.0"
                        step="0.1"
                        value={mass}
                        onChange={(e) => setMass(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                      <p className="text-[10px] text-neutral-500 mt-1">Heavier masses require stronger recoil limits to trigger.</p>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Hover Scale</span>
                        <span className="text-white font-bold">{hoverScale}x</span>
                      </div>
                      <input
                        id="hover-scale-slider"
                        type="range"
                        min="1.0"
                        max="1.4"
                        step="0.05"
                        value={hoverScale}
                        onChange={(e) => setHoverScale(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="particle-sliders"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-4"
                  >
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Particle Count</span>
                        <span className="text-white font-bold">{particleCount} nodes</span>
                      </div>
                      <input
                        id="particle-count-slider"
                        type="range"
                        min="10"
                        max="120"
                        step="5"
                        value={particleCount}
                        onChange={(e) => setParticleCount(Number(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Maximum Velocity</span>
                        <span className="text-white font-bold">{particleSpeed} px/f</span>
                      </div>
                      <input
                        id="particle-speed-slider"
                        type="range"
                        min="0.2"
                        max="4.0"
                        step="0.1"
                        value={particleSpeed}
                        onChange={(e) => setParticleSpeed(Number(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Connection Radius</span>
                        <span className="text-white font-bold">{connectDistance} px</span>
                      </div>
                      <input
                        id="connect-distance-slider"
                        type="range"
                        min="40"
                        max="180"
                        step="10"
                        value={connectDistance}
                        onChange={(e) => setConnectDistance(Number(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1.5">
                        <span className="text-neutral-400">Node Scale (Radius)</span>
                        <span className="text-white font-bold">{particleSize} px</span>
                      </div>
                      <input
                        id="particle-size-slider"
                        type="range"
                        min="1.0"
                        max="8.0"
                        step="0.5"
                        value={particleSize}
                        onChange={(e) => setParticleSize(Number(e.target.value))}
                        className="w-full accent-emerald-500"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dynamic Code Snippet panel */}
            <div className="rounded-2xl bg-neutral-950 p-5 border border-white/5">
              <div className="flex justify-between items-center mb-3">
                <span className="font-mono text-[10px] text-neutral-500 flex items-center gap-1.5">
                  <Code2 size={12} className="text-indigo-400" />
                  Dynamic_Props.json
                </span>
                <span className="font-mono text-[9px] bg-white/5 px-1.5 py-0.5 rounded text-neutral-400 border border-white/5 uppercase">
                  Reactive output
                </span>
              </div>

              <pre className="p-4 rounded bg-neutral-900 font-mono text-[11px] text-emerald-400 leading-relaxed overflow-x-auto border border-white/5">
                {activePresetId === "spring-config" ? (
                  <code>
{`// Animated Spring Config
<motion.button
  whileHover={{ scale: ${hoverScale} }}
  transition={{
    type: "spring",
    stiffness: ${stiffness},
    damping: ${damping},
    mass: ${mass}
  }}
/>`}
                  </code>
                ) : (
                  <code>
{`// Canvas Vector Engine
const config = {
  particleCount: ${particleCount},
  speedMultiplier: ${particleSpeed},
  connectionThreshold: ${connectDistance}px,
  radiusMax: ${particleSize}px
};`}
                  </code>
                )}
              </pre>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
