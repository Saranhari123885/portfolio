"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-[#020408]/65 backdrop-blur-md border-b border-white/5"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 font-futuristic text-sm font-bold tracking-widest text-white cursor-pointer select-none group"
          >
            <div className="p-1.5 rounded bg-cyber-blue/10 border border-cyber-blue/20 group-hover:shadow-[0_0_10px_#00e5ff] transition-all">
              <Shield className="w-4 h-4 text-cyber-cyan animate-pulse" />
            </div>
            <span className="hidden sm:inline">HARISARAN<span className="text-cyber-cyan">.EXE</span></span>
            <span className="sm:hidden text-cyber-cyan">SHS.EXE</span>
          </div>

          {/* Desktop Nav links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className="text-xs font-mono text-gray-400 hover:text-cyber-cyan uppercase tracking-wider transition-colors py-1 relative group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-cyber-cyan transition-all group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Connect Terminal Call Action */}
          <div className="hidden md:block">
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-4 py-1.5 rounded border border-cyber-purple/40 hover:border-cyber-purple bg-cyber-purple/5 hover:bg-cyber-purple/20 text-xs font-mono text-cyber-purple font-bold tracking-widest uppercase transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Connect</span>
            </button>
          </div>

          {/* Mobile Menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded border border-white/5 bg-gray-900/50 text-gray-400 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-30 bg-[#020408]/95 backdrop-blur-lg border-b border-white/5 flex flex-col p-6 space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className="w-full text-left py-2 font-mono text-sm text-gray-300 hover:text-cyber-cyan uppercase tracking-widest"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleScrollTo("contact")}
              className="w-full py-2.5 rounded border border-cyber-cyan/35 bg-cyber-cyan/5 text-center font-mono text-sm text-cyber-cyan tracking-widest uppercase font-bold"
            >
              CONNECT_TERMINAL
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
