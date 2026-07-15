import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Briefcase, ChevronDown, ChevronUp, MapPin, CheckSquare } from "lucide-react";
import { EXPERIENCE_DATA } from "../data";

export default function Experience() {
  // Store expanded state per item (initialize featured ones as true)
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    "exp-1": true,
    "exp-2": true,
    "exp-3": false
  });

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="experience" className="py-24 bg-neutral-900/20 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              [ 04 // MILESTONES ]
            </span>
            <div className="h-px w-16 bg-indigo-500/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Professional Timeline
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 md:pl-12 space-y-12">
          
          {EXPERIENCE_DATA.map((exp, idx) => {
            const isExpanded = !!expandedItems[exp.id];
            
            return (
              <div key={exp.id} className="relative group">
                
                {/* Timeline Circle Bullet */}
                <span className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-neutral-950 border-2 border-indigo-500/50 group-hover:border-indigo-400 flex items-center justify-center transition-colors z-10">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 group-hover:bg-indigo-400 animate-pulse" />
                </span>

                {/* Left Side Floating Period (Desktop only) */}
                <div className="hidden md:block absolute -left-44 top-1.5 w-28 text-right font-mono text-xs text-neutral-500 group-hover:text-neutral-400 transition-colors">
                  {exp.period}
                </div>

                {/* Card block */}
                <div 
                  id={`experience-card-${exp.id}`}
                  className="rounded-xl bg-neutral-900/40 border border-white/5 overflow-hidden hover:border-indigo-500/10 hover:bg-neutral-900/60 transition-all duration-300"
                >
                  
                  {/* Card Header (Toggle Action) */}
                  <div 
                    onClick={() => toggleExpand(exp.id)}
                    className="p-6 cursor-pointer flex items-start justify-between gap-4"
                  >
                    <div>
                      {/* Mobile Period */}
                      <div className="md:hidden font-mono text-[10px] text-indigo-400 font-bold mb-1.5">
                        {exp.period}
                      </div>

                      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                        {exp.role}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-1 font-mono text-xs text-neutral-400">
                        <span className="font-semibold text-neutral-300 flex items-center gap-1">
                          <Briefcase size={12} className="text-neutral-500" />
                          {exp.company}
                        </span>
                        <span className="text-neutral-500">•</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={11} className="text-neutral-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <button
                      id={`exp-toggle-btn-${exp.id}`}
                      className="w-8 h-8 rounded-lg bg-neutral-950 border border-white/5 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer transition-all"
                    >
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>

                  {/* Core Content (Collapsible) */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-white/5 space-y-6">
                          <p className="text-sm text-neutral-300 leading-relaxed font-sans">
                            {exp.description}
                          </p>

                          {/* Achievements Bullets */}
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                              Key Contributions & Successes
                            </h4>
                            <ul className="space-y-3">
                              {exp.points.map((pt, pIdx) => (
                                <li key={pIdx} className="flex items-start gap-3 text-xs text-neutral-400">
                                  <CheckSquare size={13} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                                  <span className="leading-relaxed font-sans">{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technologies tags for the role */}
                          <div className="pt-2">
                            <div className="flex flex-wrap gap-1.5">
                              {exp.technologies.map((tech) => (
                                <span 
                                  key={tech}
                                  className="px-2 py-0.5 bg-neutral-950 border border-white/5 text-[9px] font-mono text-neutral-500 rounded"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
