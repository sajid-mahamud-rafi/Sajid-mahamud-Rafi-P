import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Shield, Lock, Mail, User, Eye, EyeOff, Sparkles, ArrowRight, AlertCircle, Key, CheckCircle } from "lucide-react";
import { DEVELOPER_PROFILE } from "../data";

interface AuthGateProps {
  onUnlock: () => void;
}

export default function AuthGate({ onUnlock }: AuthGateProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Auto-fill test credentials info banner
  useEffect(() => {
    // Check if user is already authenticated in this session
    const isAuthed = sessionStorage.getItem("alex_portfolio_authenticated");
    if (isAuthed === "true") {
      onUnlock();
    }
  }, [onUnlock]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (isLogin) {
      // Login Flow
      if (!email.trim() || !password.trim()) {
        setError("Please enter your email and password.");
        return;
      }

      setIsLoading(true);

      // Simulate authentication check
      setTimeout(() => {
        const usersRaw = localStorage.getItem("alex_portfolio_registered_users");
        const users = usersRaw ? JSON.parse(usersRaw) : [];

        // Check against registered users OR default demo credentials
        const matchedUser = users.find(
          (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        const isDemoUser = email.toLowerCase() === "demo@example.com" && password === "creative2026";

        if (matchedUser || isDemoUser) {
          sessionStorage.setItem("alex_portfolio_authenticated", "true");
          setSuccess("Handshake confirmed. Unlocking workspace...");
          setTimeout(() => {
            onUnlock();
          }, 800);
        } else {
          setError("Invalid email address or decryption key. Try the demo credentials below.");
          setIsLoading(false);
        }
      }, 1000);
    } else {
      // Signup Flow
      if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
        setError("All parameters are required to generate an identity profile.");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError("Please enter a syntactically valid email address.");
        return;
      }

      if (password.length < 6) {
        setError("Decryption key must be at least 6 characters long.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Verification keys do not match. Re-check passwords.");
        return;
      }

      setIsLoading(true);

      setTimeout(() => {
        const usersRaw = localStorage.getItem("alex_portfolio_registered_users");
        const users = usersRaw ? JSON.parse(usersRaw) : [];

        // Avoid duplicate emails
        const emailExists = users.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (emailExists || email.toLowerCase() === "demo@example.com") {
          setError("This identity parameters are already allocated.");
          setIsLoading(false);
          return;
        }

        const newUser = { username, email, password };
        users.push(newUser);
        localStorage.setItem("alex_portfolio_registered_users", JSON.stringify(users));

        setSuccess("Identity recorded successfully! Redirecting to login session...");
        setTimeout(() => {
          setIsLogin(true);
          setPassword("");
          setConfirmPassword("");
          setError("");
          setSuccess("");
          setIsLoading(false);
        }, 1200);
      }, 1000);
    }
  };

  const handleDemoBypass = () => {
    setEmail("demo@example.com");
    setPassword("creative2026");
    setIsLogin(true);
    setError("");
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-center items-center px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        <div className="absolute top-[20%] left-[30%] w-[200px] h-[200px] bg-indigo-600/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-[20%] right-[30%] w-[250px] h-[250px] bg-emerald-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-md z-10">
        {/* Identity Token Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4 shadow-lg shadow-indigo-600/5"
          >
            <Shield size={22} className="animate-pulse" />
          </motion.div>
          
          <h1 className="text-xl font-bold text-white tracking-tight font-sans">
            Secure Entry Protocol
          </h1>
          <p className="text-[11px] font-mono text-neutral-500 mt-1 uppercase tracking-widest">
            {DEVELOPER_PROFILE.name} // Portfolio Environment
          </p>
        </div>

        {/* Auth Panel */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-neutral-900/60 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl"
        >
          {/* Tabs switch */}
          <div className="flex border-b border-white/5 pb-4 mb-6">
            <button
              onClick={() => {
                setIsLogin(true);
                setError("");
                setSuccess("");
              }}
              className={`flex-1 py-1 text-center font-mono text-xs font-semibold tracking-wider uppercase cursor-pointer transition-all ${
                isLogin ? "text-indigo-400 border-b-2 border-indigo-500 pb-2" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              Sign_In
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                setError("");
                setSuccess("");
              }}
              className={`flex-1 py-1 text-center font-mono text-xs font-semibold tracking-wider uppercase cursor-pointer transition-all ${
                !isLogin ? "text-indigo-400 border-b-2 border-indigo-500 pb-2" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              Generate_Key
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {!isLogin && (
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                  Handle / Nickname
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-neutral-500">
                    <User size={14} />
                  </span>
                  <input
                    id="auth-username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="E.g. CodeCommander"
                    className="w-full pl-9 pr-4 py-2 bg-neutral-950 border border-white/10 rounded-lg text-xs font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500/40 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-neutral-500">
                  <Mail size={14} />
                </span>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-9 pr-4 py-2 bg-neutral-950 border border-white/10 rounded-lg text-xs font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                Decryption Key (Password)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-neutral-500">
                  <Lock size={14} />
                </span>
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2 bg-neutral-950 border border-white/10 rounded-lg text-xs font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500/40 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-neutral-500 hover:text-white transition-all cursor-pointer"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 font-bold">
                  Verify Decryption Key
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-neutral-500">
                    <Key size={14} />
                  </span>
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2 bg-neutral-950 border border-white/10 rounded-lg text-xs font-mono text-white placeholder-neutral-600 focus:outline-none focus:border-indigo-500/40 transition-all"
                  />
                </div>
              </div>
            )}

            {/* Error Message */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3 bg-red-600/10 border border-red-500/20 rounded-lg text-[11px] font-mono text-red-400 flex items-start gap-2"
                >
                  <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3 bg-emerald-600/10 border border-emerald-500/20 rounded-lg text-[11px] font-mono text-emerald-400 flex items-start gap-2"
                >
                  <CheckCircle size={14} className="mt-0.5 flex-shrink-0" />
                  <span>{success}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              id="auth-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded-xl font-mono text-xs font-semibold cursor-pointer transition-all flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  validating_hash()...
                </>
              ) : (
                <>
                  {isLogin ? "authenticate()" : "generate_profile()"}
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>

          </form>

          {/* Quick Demo Assist Banner */}
          {isLogin && (
            <div className="mt-6 pt-5 border-t border-white/5 text-center">
              <span className="text-[10px] font-mono text-neutral-500 block mb-2">
                Need direct credentials? Use demo access:
              </span>
              <button
                id="demo-bypass-btn"
                type="button"
                onClick={handleDemoBypass}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-900 border border-white/5 hover:border-indigo-500/20 text-[10px] font-mono text-indigo-400 cursor-pointer transition-all"
              >
                <Sparkles size={11} />
                auto_fill_demo_keys()
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
