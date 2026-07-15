import { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Playground from "./components/Playground";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import AuthGate from "./components/AuthGate";
import { DEVELOPER_PROFILE } from "./data";
import { ArrowUp, Terminal, Heart, Github, Linkedin, Mail } from "lucide-react";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show/hide scroll-to-top button
  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  // IntersectionObserver to sync scrolling with active nav item
  useEffect(() => {
    if (!isAuthenticated) return;
    const sections = ["home", "about", "projects", "playground", "experience", "contact"];
    const observers = sections.map((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        {
          rootMargin: "-25% 0px -60% 0px" // Trigger when section occupies the active zone
        }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.element);
      });
    };
  }, [isAuthenticated]);

  const handleSectionScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("alex_portfolio_authenticated");
    setIsAuthenticated(false);
    window.scrollTo({ top: 0 });
  };

  if (!isAuthenticated) {
    return <AuthGate onUnlock={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="bg-neutral-950 min-h-screen text-white font-sans antialiased selection:bg-indigo-500/30 selection:text-white">
      {/* Dynamic Header / Navigation */}
      <Navigation activeSection={activeSection} onSectionClick={handleSectionScroll} onLogout={handleLogout} />

      {/* Main Sections */}
      <main>
        {/* Hero Landing */}
        <Hero onExploreClick={handleSectionScroll} />

        {/* Profile & Skills */}
        <About />

        {/* Portfolios & Apps */}
        <Projects />

        {/* Sandbox Playground Lab */}
        <Playground />

        {/* Milestones History */}
        <Experience />

        {/* Contact Form */}
        <Contact />
      </main>

      {/* Modern Studio Footer */}
      <footer className="py-12 border-t border-white/5 bg-neutral-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Terminal size={14} />
            </div>
            <div className="flex flex-col text-left leading-none">
              <span className="text-xs font-bold tracking-tight text-white">{DEVELOPER_PROFILE.name}</span>
              <span className="text-[9px] text-neutral-500 mt-0.5 font-mono">portfolio_v2.6_shipped</span>
            </div>
          </div>

          {/* Credits */}
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500 text-center">
            <span>Created with</span>
            <Heart size={10} className="text-red-500 animate-pulse fill-red-500" />
            <span>by Alex Rivera © 2026. All rights preserved.</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer referrer"
              className="text-neutral-500 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github size={15} />
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer referrer"
              className="text-neutral-500 hover:text-indigo-400 transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              className="text-neutral-500 hover:text-white transition-colors"
              title="Email"
            >
              <Mail size={15} />
            </a>
          </div>

        </div>

        {/* Floating Scroll to Top button */}
        {showScrollTop && (
          <button
            id="scroll-to-top-btn"
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 backdrop-blur-md border border-white/10 text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer transition-all hover:scale-105 hover:border-indigo-500/20"
            title="Scroll to Top"
          >
            <ArrowUp size={16} />
          </button>
        )}
      </footer>
    </div>
  );
}
