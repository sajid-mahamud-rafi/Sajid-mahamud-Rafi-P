import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Code2, Sparkles, Cpu, ChevronDown } from "lucide-react";
import { DEVELOPER_PROFILE } from "../data";

interface HeroProps {
  onExploreClick: (sectionId: string) => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    "Computer Science Specialist",
    "Govt. Graphic Arts Student",
    "Responsive Web Developer",
    "Logical Systems Engineer"
  ];

  // Typing effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = roles[roleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length - 1));
      }, 35);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFullText.substring(0, typedText.length + 1));
      }, 70);
    }

    if (!isDeleting && typedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-neutral-950 flex flex-col justify-center items-center px-6 pt-24 overflow-hidden"
    >
      {/* Dynamic Background Grid and Orbs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        {/* Soft decorative blur nodes */}
        <div className="absolute top-[25%] left-[20%] w-[250px] h-[250px] bg-indigo-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[30%] right-[15%] w-[350px] h-[350px] bg-emerald-600/5 rounded-full blur-[120px] animate-pulse duration-5000" />
      </div>

      <div className="max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Greet Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <Sparkles className="text-indigo-400 w-3.5 h-3.5 animate-spin-slow" />
          <span className="text-[11px] font-mono font-medium tracking-wider uppercase text-neutral-300">
            Available_for_contracts_2026.json
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-white mb-6 leading-none"
        >
          Crafting Flawless <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">
            UI Experiences
          </span>
        </motion.h1>

        {/* Subtitle with dynamic typing visualizer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-8 mb-6 flex items-center justify-center font-mono text-sm sm:text-lg text-neutral-400"
        >
          <span className="text-indigo-400 mr-2">&gt;</span>
          <span>{typedText}</span>
          <span className="w-1.5 h-5 bg-indigo-500 ml-1.5 animate-pulse" />
        </motion.div>

        {/* Bio summary */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl text-neutral-400 text-sm sm:text-base leading-relaxed mb-12 text-center"
        >
          {DEVELOPER_PROFILE.bio}
        </motion.p>

        {/* Interactive Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-20"
        >
          <button
            id="view-projects-hero"
            onClick={() => onExploreClick("projects")}
            className="w-full sm:w-auto px-8 py-3.5 bg-white text-neutral-950 font-mono font-medium text-xs rounded-xl hover:bg-neutral-200 transition-all shadow-xl hover:shadow-white/5 cursor-pointer flex items-center justify-center gap-2 group"
          >
            view_work()
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          
          <button
            id="playground-sandbox-hero"
            onClick={() => onExploreClick("playground")}
            className="w-full sm:w-auto px-8 py-3.5 bg-neutral-900 text-white font-mono font-medium text-xs rounded-xl hover:bg-neutral-800 transition-all border border-white/10 hover:border-indigo-500/30 cursor-pointer flex items-center justify-center gap-2 group"
          >
            <Cpu size={14} className="text-indigo-400 group-hover:rotate-12 transition-transform" />
            interactive_sandbox()
          </button>
        </motion.div>

        {/* Quantifiable Micro Metric Panel */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="grid grid-cols-3 gap-4 sm:gap-12 py-6 px-8 sm:px-16 rounded-2xl bg-neutral-900/40 border border-white/5 backdrop-blur-sm max-w-3xl w-full"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl font-extrabold font-mono text-white mb-1">
              {DEVELOPER_PROFILE.experienceYears}+
            </span>
            <span className="text-[10px] font-mono text-neutral-500 tracking-wider uppercase text-center">
              Years_Exp
            </span>
          </div>
          
          <div className="flex flex-col items-center border-x border-white/10 px-4 sm:px-12">
            <span className="text-2xl sm:text-4xl font-extrabold font-mono text-indigo-400 mb-1">
              {DEVELOPER_PROFILE.projectsCompleted}
            </span>
            <span className="text-[10px] font-mono text-neutral-500 tracking-wider uppercase text-center">
              Shipped_Apps
            </span>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-2xl sm:text-4xl font-extrabold font-mono text-white mb-1">
              {DEVELOPER_PROFILE.coffeeConsumed}
            </span>
            <span className="text-[10px] font-mono text-neutral-500 tracking-wider uppercase text-center">
              Coffee_Log
            </span>
          </div>
        </motion.div>
      </div>

      {/* Floating bottom scroll icon */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">
          scroll_down
        </span>
        <motion.button
          onClick={() => onExploreClick("about")}
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/5 cursor-pointer"
        >
          <ChevronDown size={14} />
        </motion.button>
      </div>
    </section>
  );
}
