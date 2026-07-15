import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Menu, X, Github, Linkedin, Mail, LogOut } from "lucide-react";
import { DEVELOPER_PROFILE } from "../data";

interface NavigationProps {
  activeSection: string;
  onSectionClick: (sectionId: string) => void;
  onLogout?: () => void;
}

export default function Navigation({ activeSection, onSectionClick, onLogout }: NavigationProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "playground", label: "Sandbox" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Check if scrolled past threshold
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onSectionClick(id);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-neutral-950/85 backdrop-blur-md border-b border-white/5 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-neutral-900 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo/Identity */}
        <button
          id="logo-btn"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2.5 text-white font-mono font-semibold tracking-tight cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-indigo-500 transition-all duration-300">
            <Terminal size={16} />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-sm font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">
              {DEVELOPER_PROFILE.name}
            </span>
            <span className="text-[10px] text-neutral-400 mt-0.5 font-mono">
              creative_dev.ts
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium font-mono tracking-wide transition-all duration-200 cursor-pointer relative ${
                  isActive ? "text-indigo-400" : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-indigo-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Social Actions */}
        <div id="nav-actions" className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              id="github-link"
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer referrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all"
              title="GitHub Profile"
            >
              <Github size={16} />
            </a>
            <a
              id="linkedin-link"
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer referrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:text-indigo-400 hover:bg-indigo-500/5 border border-transparent hover:border-indigo-500/10 transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
          </div>
          <button
            id="hire-me-btn"
            onClick={() => handleNavClick("contact")}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white rounded-lg text-xs font-mono font-medium shadow-md shadow-indigo-600/10 hover:shadow-indigo-500/25 transition-all cursor-pointer border border-indigo-400/10"
          >
            let_chat()
          </button>
          {onLogout && (
            <button
              id="logout-btn"
              onClick={onLogout}
              className="p-2 bg-neutral-900 hover:bg-red-950/40 hover:text-red-400 text-neutral-400 border border-white/5 rounded-lg transition-all cursor-pointer"
              title="Sign Out / Lock Session"
            >
              <LogOut size={14} />
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-neutral-400 hover:text-white bg-white/5 cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-neutral-950 border-b border-white/5 py-6 px-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full py-2.5 px-4 rounded-lg text-left text-sm font-mono tracking-wide transition-all ${
                      isActive
                        ? "bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500"
                        : "text-neutral-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="h-px bg-white/5 my-2" />
              <div className="flex items-center justify-between px-4">
                <div className="flex gap-4">
                  <a
                    href={DEVELOPER_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer referrer"
                    className="text-neutral-400 hover:text-white"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={DEVELOPER_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer referrer"
                    className="text-neutral-400 hover:text-white"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="text-neutral-400 hover:text-white"
                  >
                    <Mail size={18} />
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    id="mobile-hire-me-btn"
                    onClick={() => handleNavClick("contact")}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-mono font-medium cursor-pointer"
                  >
                    let_chat()
                  </button>
                  {onLogout && (
                    <button
                      id="mobile-logout-btn"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onLogout();
                      }}
                      className="p-2 bg-neutral-900 hover:bg-red-950/40 text-neutral-400 hover:text-red-400 rounded-lg border border-white/5 cursor-pointer flex items-center justify-center"
                      title="Sign Out"
                    >
                      <LogOut size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
