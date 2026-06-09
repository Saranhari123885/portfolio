"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Shield, Cpu } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-12 border-t border-white/5 bg-[#010204]/90 overflow-hidden z-10">
      {/* Drifting subtle particles in footer */}
      <div className="absolute inset-0 pointer-events-none opacity-45 overflow-hidden">
        <div className="absolute top-4 left-1/4 w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-float" style={{ animationDelay: "0s" }} />
        <div className="absolute top-10 left-2/3 w-1 h-1 rounded-full bg-cyber-purple animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-6 left-5/6 w-2 h-2 rounded-full bg-cyber-pink animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-16 left-1/12 w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-float" style={{ animationDelay: "3s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Branding & Quote */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <div
            onClick={handleScrollToTop}
            className="font-futuristic text-sm font-bold text-white hover:text-cyber-cyan transition-colors cursor-pointer select-none tracking-widest"
          >
            SAMUDRALA HARI SARAN
          </div>
          <p className="text-xs text-gray-500 italic font-light max-w-sm">
            "Building Secure, Scalable and Intelligent Digital Experiences."
          </p>
        </div>

        {/* Social channels shortcut */}
        <div className="flex items-center gap-4 text-gray-500">
          <a
            href="mailto:harisaran123456789@gmail.com"
            className="hover:text-cyber-cyan transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="tel:+916300608179"
            className="hover:text-cyber-cyan transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/hari-saran-18865a31b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyber-purple transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/Saranhari123885/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyber-pink transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright & Core Status */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-1">
          <div className="text-[10px] text-gray-500 font-mono">
            Samudrala Hari Saran &copy; 2026
          </div>
          <div className="text-[9px] text-cyber-cyan font-mono flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-cyber-cyan animate-pulse" />
            <span>SECURE_SESSION_ENCRYPTED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
