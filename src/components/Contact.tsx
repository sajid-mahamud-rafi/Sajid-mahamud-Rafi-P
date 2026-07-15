import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Mail, MapPin, MessageSquare, Trash2, CheckCircle, ArrowRight, Github, Linkedin, Calendar } from "lucide-react";
import { DEVELOPER_PROFILE, INITIAL_VISITOR_MESSAGES } from "../data";
import { VisitorMessage } from "../types";

export default function Contact() {
  const [messages, setMessages] = useState<VisitorMessage[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [messageText, setMessageText] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  // Load messages from localStorage on mount, fall back to initial dataset
  useEffect(() => {
    const saved = localStorage.getItem("alex_portfolio_messages");
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(INITIAL_VISITOR_MESSAGES);
      }
    } else {
      setMessages(INITIAL_VISITOR_MESSAGES);
      localStorage.setItem("alex_portfolio_messages", JSON.stringify(INITIAL_VISITOR_MESSAGES));
    }
  }, []);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim() || !email.trim() || !messageText.trim()) {
      setFormError("Please fill out Name, Email, and Message fields.");
      return;
    }

    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError("Please provide a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const newMessage: VisitorMessage = {
        id: `msg-custom-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        message: messageText.trim(),
        timestamp: "Just now",
        isCustom: true
      };

      const updated = [newMessage, ...messages];
      setMessages(updated);
      localStorage.setItem("alex_portfolio_messages", JSON.stringify(updated));

      // Reset form fields
      setName("");
      setEmail("");
      setCompany("");
      setMessageText("");
      
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Clear success prompt after 4s
      setTimeout(() => setSubmitSuccess(false), 4000);
    }, 1200);
  };

  const clearCustomMessages = () => {
    setMessages(INITIAL_VISITOR_MESSAGES);
    localStorage.setItem("alex_portfolio_messages", JSON.stringify(INITIAL_VISITOR_MESSAGES));
  };

  return (
    <section id="contact" className="py-24 bg-neutral-950 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              [ 05 // CONNECT ]
            </span>
            <div className="h-px w-16 bg-indigo-500/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Secure an Engagement
          </h2>
        </div>

        {/* Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Contact Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-white/5">
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                <Mail size={14} className="text-indigo-400" />
                Initialize Connection Thread
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-neutral-950 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>

                {/* Email & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-lg bg-neutral-950 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="E.g. Stripe"
                      className="w-full px-4 py-2.5 rounded-lg bg-neutral-950 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                    Message Body *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type your message details here..."
                    className="w-full px-4 py-2.5 rounded-lg bg-neutral-950 border border-white/10 text-xs font-mono text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                  />
                </div>

                {/* Status Indicator Messages */}
                <AnimatePresence mode="wait">
                  {formError && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs font-mono text-red-400 font-semibold"
                    >
                      Error: {formError}
                    </motion.div>
                  )}

                  {submitSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 p-3 bg-emerald-600/10 border border-emerald-500/20 rounded-lg text-xs font-mono text-emerald-400 font-semibold"
                    >
                      <CheckCircle size={14} />
                      Connection secured! Comment posted to Inbox.
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  id="submit-contact"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-mono font-medium text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 group"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      securing_handshake()...
                    </>
                  ) : (
                    <>
                      <Send size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      send_connection_request()
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

          {/* RIGHT: Live Inbox Guestbook */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-white/5 flex flex-col justify-between min-h-[460px]">
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <MessageSquare size={14} className="text-emerald-400" />
                    Reactive Visitor Inbox Feed
                  </h3>

                  {messages.some((m) => m.isCustom) && (
                    <button
                      id="clear-guestbook"
                      onClick={clearCustomMessages}
                      className="text-[9px] font-mono text-neutral-500 hover:text-red-400 flex items-center gap-1 cursor-pointer"
                      title="Reset board to default testimonials"
                    >
                      <Trash2 size={10} />
                      reset_board()
                    </button>
                  )}
                </div>

                {/* Scrollable messages area */}
                <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, x: -10, y: -10 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className={`p-4 rounded-xl border relative transition-all ${
                          msg.isCustom
                            ? "bg-indigo-600/5 border-indigo-500/20"
                            : "bg-neutral-950/60 border-white/5"
                        }`}
                      >
                        {msg.isCustom && (
                          <span className="absolute top-3.5 right-4 px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[8px] font-mono text-indigo-400 font-bold uppercase">
                            New Comment
                          </span>
                        )}

                        <div className="flex flex-col mb-2">
                          <span className="text-xs font-bold text-white tracking-tight">
                            {msg.name}
                          </span>
                          <span className="font-mono text-[9px] text-neutral-500 mt-0.5">
                            {msg.company ? `${msg.company} • ` : ""}{msg.timestamp}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                          {msg.message}
                        </p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Offline warning / information footer */}
              <div className="pt-4 border-t border-white/5 mt-4 flex items-center gap-2 text-neutral-500 font-mono text-[9px]">
                <Calendar size={11} className="text-neutral-600" />
                <span>Last updated session: July 2026</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
