"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Shield, Cpu, ChevronRight, Download, Send } from "lucide-react";

// Count-up helper component
const Counter = ({
  target,
  duration = 1.5,
  decimals = 0,
  suffix = "",
}: {
  target: string;
  duration?: number;
  decimals?: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseFloat(target);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const stepTime = 30;
    const numSteps = totalMiliseconds / stepTime;
    const increment = (end - start) / numSteps;

    let current = start;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <span>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
};

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10">
      {/* Glow Rings background styling */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-cyber-blue/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-purple/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full text-center md:text-left relative z-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Main Hero Header Info */}
          <div className="lg:col-span-7 space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 backdrop-blur-md text-xs font-mono text-cyber-cyan"
            >
              <Shield className="w-3.5 h-3.5 animate-pulse" />
              <span>SECURE PORTS STABLE // v2.0.26</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none"
            >
              <span className="block text-gray-400 text-lg sm:text-xl font-futuristic font-medium mb-3 tracking-widest uppercase">
                Hello, I am
              </span>
              <span className="text-white block font-futuristic">
                Samudrala
              </span>
              <span className="text-neon-gradient font-futuristic">
                Hari Saran
              </span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-lg sm:text-2xl font-semibold text-gray-300 flex flex-wrap justify-center md:justify-start items-center gap-2"
            >
              <span className="text-cyber-cyan font-mono">&lt;</span>
              <span>Java Full Stack Developer</span>
              <span className="text-gray-500 font-mono">/</span>
              <span className="text-cyber-purple">Cybersecurity Enthusiast</span>
              <span className="text-cyber-cyan font-mono">&gt;</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed"
            >
              "Passionate about developing intelligent applications, secure systems, and cloud-powered solutions that solve real-world problems."
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full justify-center md:justify-start pt-4"
            >
              <button
                onClick={() => handleScrollTo("projects")}
                className="group relative px-6 py-3 rounded-lg overflow-hidden font-medium text-white flex items-center justify-center gap-2 bg-gradient-to-r from-cyber-cyan to-cyber-indigo shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] hover:scale-105"
              >
                <span>View Projects</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => handleScrollTo("contact")}
                className="group px-6 py-3 rounded-lg border border-cyber-purple/40 hover:border-cyber-purple bg-cyber-purple/5 hover:bg-cyber-purple/15 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
              >
                <span>Contact Me</span>
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#resume"
                className="group px-6 py-3 rounded-lg border border-gray-800 bg-gray-900/50 hover:bg-gray-900 hover:border-gray-700 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Stats Box Right Grid */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
              className="w-full max-w-[420px] glass-card border border-white/5 rounded-2xl p-6 sm:p-8 relative overflow-hidden"
            >
              {/* Floating tech nodes */}
              <div className="absolute -right-12 -top-12 w-24 h-24 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/10 animate-spin-slow" />
              <div className="absolute -left-12 -bottom-12 w-32 h-32 rounded-full bg-cyber-purple/10 border border-cyber-purple/10 animate-spin-reverse" />

              <h3 className="font-futuristic text-xs text-cyber-cyan tracking-widest mb-6 border-b border-white/5 pb-3 flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 animate-pulse" />
                SYSTEM_METRICS.LOG
              </h3>

              <div className="grid grid-cols-2 gap-6 relative z-10">
                <div className="space-y-1">
                  <div className="text-3xl font-extrabold text-white font-futuristic">
                    <Counter target="9.01" decimals={2} />
                  </div>
                  <div className="text-xs text-gray-500 font-mono">B.Tech CGPA</div>
                </div>

                <div className="space-y-1">
                  <div className="text-3xl font-extrabold text-white font-futuristic">
                    <Counter target="5" suffix="+" />
                  </div>
                  <div className="text-xs text-gray-500 font-mono">Projects Built</div>
                </div>

                <div className="space-y-1">
                  <div className="text-xl font-bold text-cyber-cyan font-futuristic leading-snug">
                    Full Stack
                  </div>
                  <div className="text-xs text-gray-500 font-mono">Java Developer</div>
                </div>

                <div className="space-y-1">
                  <div className="text-xl font-bold text-cyber-purple font-futuristic leading-snug">
                    Cybersecurity
                  </div>
                  <div className="text-xs text-gray-500 font-mono">Enthusiast</div>
                </div>
              </div>

              {/* Decorative terminal outputs */}
              <div className="mt-8 pt-4 border-t border-white/5 font-mono text-[10px] text-gray-500 space-y-1.5">
                <div>&gt; DECRYPTING PROFILE METADATA: OK</div>
                <div>&gt; HOSTNAME: VEL_TECH_UNIVERSITY_IP</div>
                <div className="text-cyber-cyan">&gt; STACK_STATUS: READY_FOR_DEPLOYMENT</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
