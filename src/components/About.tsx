import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2, Cpu, FileJson, Globe, Layers, Workflow, Palette, Grid, GitBranch, Terminal, ShieldCheck, Eye, Gauge, Activity, Sparkles } from "lucide-react";
import { DEVELOPER_PROFILE, SKILLS_DATA } from "../data";
import { Skill } from "../types";

// Mapping string names to Lucide icon components dynamically
const iconMap: Record<string, any> = {
  Code2, Cpu, FileJson, Globe, Layers, Workflow, Palette, Grid, GitBranch, Terminal, ShieldCheck, Eye, Gauge, Activity, Sparkles
};

export default function About() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "all", label: "All_Skills" },
    { id: "core", label: "Core_Languages" },
    { id: "frameworks", label: "Frameworks" },
    { id: "styling", label: "Styling_Motion" },
    { id: "tools", label: "Tools_Testing" },
    { id: "concepts", label: "Core_Concepts" }
  ];

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === "all" || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="about" className="py-24 bg-neutral-950 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              [ 01 // PROFILE ]
            </span>
            <div className="h-px w-16 bg-indigo-500/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Philosophy & Skill Matrix
          </h2>
        </div>

        {/* Top Grid: Bio + Core Philosophies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
          {/* Bio Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white font-sans tracking-tight">
              Bridging aesthetics and systems
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              I began my engineering journey with a simple query: Why should websites feel static? My work centers around making interfaces fluid, physics-based, and satisfying to navigate while maintaining meticulous architectural standards.
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Today, I specialize in engineering accessible design systems and fine-tuning React layout engines to keep repaint profiles clean. I believe a front-end developer's craft lies in the details that users feel, even if they can't explicitly name them.
            </p>
            
            {/* Visual Callout */}
            <div className="p-5 rounded-xl bg-neutral-900/60 border border-white/5 font-mono text-xs text-indigo-300 leading-normal flex items-start gap-3">
              <span className="text-indigo-500 font-bold">&gt;_</span>
              <span>
                "A perfect UI is not one with the most decorative ornaments, but one where every pixel, gesture, and event listener is placed with complete utility and elegance."
              </span>
            </div>
          </div>

          {/* Philosophies Column */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {DEVELOPER_PROFILE.philosophies.map((phil, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-xl bg-neutral-900/30 border border-white/5 hover:border-indigo-500/20 hover:bg-neutral-900/50 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[10px] text-neutral-500 mb-4 group-hover:text-indigo-400 transition-colors">
                    0{idx + 1} // POLICY
                  </div>
                  <h4 className="text-sm font-bold text-white font-sans tracking-tight mb-3">
                    {phil.title}
                  </h4>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed mt-2">
                  {phil.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section Divider */}
        <div className="h-px bg-white/5 w-full my-12" />

        {/* Skills Section Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h3 className="text-xl font-bold text-white font-sans tracking-tight mb-2">
              Capabilities Toolkit
            </h3>
            <p className="text-xs text-neutral-400 max-w-md">
              Filter my skills by category or input keywords to search specific technologies and practical applications.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-64">
            <input
              id="skill-search"
              type="text"
              placeholder="Search skills (e.g. React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-neutral-900 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`skill-filter-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-[10px] font-mono tracking-wider transition-all cursor-pointer border ${
                selectedCategory === cat.id
                  ? "bg-indigo-600/10 text-indigo-400 border-indigo-500/30 font-bold"
                  : "bg-neutral-900/50 text-neutral-400 border-white/5 hover:text-white hover:border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout 
          id="skills-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = iconMap[skill.iconName] || Code2;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={skill.name}
                  id={`skill-card-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                  className="p-5 rounded-xl bg-neutral-900/40 border border-white/5 flex flex-col justify-between hover:border-neutral-800 transition-all group"
                >
                  <div>
                    {/* Header: Icon + Name + Percentage */}
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-indigo-400 group-hover:bg-indigo-500/5 group-hover:border-indigo-500/20 transition-all">
                          <IconComponent size={14} />
                        </div>
                        <span className="text-sm font-semibold text-white tracking-tight">
                          {skill.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-neutral-500 font-bold">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-neutral-400 leading-relaxed mb-4 min-h-[40px]">
                      {skill.description}
                    </p>
                  </div>

                  {/* Progress track */}
                  <div className="w-full h-[3px] bg-neutral-950 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-indigo-500"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 bg-neutral-900/20 rounded-xl border border-dashed border-white/5">
            <span className="text-xs font-mono text-neutral-500">
              No_matching_skills_found.json
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
