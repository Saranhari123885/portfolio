"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, ShieldCheck, Database, Cpu, Activity, Lock, ScanLine } from "lucide-react";
import { useState } from "react";

// Types
interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  techStack: string[];
  features?: string[];
  achievements?: string[];
  liveLink?: string;
  githubLink?: string;
  icon: React.ReactNode;
  colorClass: string;
  glowClass: string;
}

const otherProjects: Project[] = [
  {
    id: "iot-predictive",
    title: "Cloud-Based IoT Predictive Maintenance System",
    description: "Developed an intelligent predictive maintenance solution for grain storage monitoring using IoT sensors and machine learning models to anticipate equipment failure.",
    techStack: ["Azure IoT Hub", "ESP32", "Python", "Gradient Boosting", "REST APIs"],
    icon: <Activity className="w-5 h-5 text-cyber-cyan" />,
    colorClass: "text-cyber-cyan",
    glowClass: "glass-card-glow-blue",
    githubLink: "https://github.com/Saranhari123885/seed-plant",
  },
  {
    id: "stegano-crypt",
    title: "Steganographic Cryptography System",
    subtitle: "Covert Communication Portal",
    description: "Built a secure platform combining advanced cryptography and image steganography to conceal confidential communication in plain digital files.",
    techStack: ["Java", "Spring Boot", "AES Encryption", "HTML", "CSS", "JavaScript"],
    icon: <Lock className="w-5 h-5 text-cyber-purple" />,
    colorClass: "text-cyber-purple",
    glowClass: "glass-card-glow-purple",
    githubLink: "https://github.com/Saranhari123885/Steganographic-Cryptography-system-for-communication",
  },
  {
    id: "forensics-segmentation",
    title: "Image Segmentation for Cyber Forensics",
    description: "Implemented machine learning-based forensic image segmentation for evidence extraction and cyber investigation, isolating manipulated regions in digital images.",
    techStack: ["Python", "Machine Learning", "Computer Vision", "OpenCV", "Flask"],
    icon: <ScanLine className="w-5 h-5 text-cyber-pink" />,
    colorClass: "text-cyber-pink",
    glowClass: "glass-card-glow-pink",
    githubLink: "https://github.com/Saranhari123885/Image-Segmentation-for-the-cyber-forensics",
  }
];

export default function Projects() {
  const [atsScore, setAtsScore] = useState(85);

  return (
    <section id="projects" className="py-24 relative overflow-hidden z-10">
      {/* Visual background grids */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] rounded-full bg-cyber-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest"
          >
            <Database className="w-4 h-4" />
            <span>03 // PORTFOLIO SHOWCASE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            Featured <span className="text-neon-gradient">Projects</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
        </div>

        {/* 1. FEATURED PROJECT: RESUME ANALYSER (SPOTLIGHT CARD) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full glass-card border border-cyber-cyan/25 rounded-2xl p-6 sm:p-10 mb-12 relative overflow-hidden"
          style={{
            boxShadow: "0 0 30px rgba(0, 229, 255, 0.08)",
          }}
        >
          {/* Neon laser glow background edge */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-purple" />
          
          {/* Badge */}
          <div className="absolute top-6 right-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyber-cyan bg-cyber-cyan/10 text-[10px] font-mono text-cyber-cyan uppercase tracking-widest font-semibold select-none animate-pulse">
            <Sparkles className="w-3 h-3" />
            <span>Most Recent Project</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-6 lg:mt-0">
            {/* Left side: Project Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono text-cyber-cyan uppercase tracking-wider">
                  SPRING BOOT & REACT CLOUD ARCHITECTURE
                </div>
                <h3 className="text-2xl sm:text-4xl font-extrabold font-futuristic text-white">
                  Resume Analyser
                </h3>
                <p className="text-sm text-gray-400 font-light">
                  AI-Powered Resume Analysis Platform
                </p>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                Developed a full-stack, cloud-hosted web application that parses resumes, calculates ATS scoring, maps skills gaps, and provides personalized, actionable recommendations for candidate improvements.
              </p>

              {/* Key Features */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-white uppercase tracking-widest">Key Engine Features:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                    <span>ATS Resume Scoring Engine</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                    <span>Resume Parsing & Extraction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                    <span>Semantic Skill Gap Analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                    <span>Smart Recommendations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                    <span>Google OAuth Security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                    <span>Automated Cloud Deployment</span>
                  </div>
                </div>
              </div>

              {/* Stack & Achievements */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  {["React.js", "Spring Boot", "MySQL", "Google OAuth", "Vercel", "Render", "Aiven"].map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-gray-900/95 border border-white/5 text-[10px] font-mono text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="border-l-2 border-cyber-cyan/30 pl-4 py-1 text-xs text-gray-400 space-y-1">
                  <p><strong>Cloud Scaling:</strong> Built and hosted secure cloud database & runtime instances.</p>
                  <p><strong>ATS Insights:</strong> Improved optimization processes using structured parser outputs.</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex gap-4 pt-2">
                <a
                  href="https://resume-analyser-eight-tau.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-4 py-2 rounded-lg bg-cyber-cyan text-gray-950 font-semibold text-xs flex items-center gap-1.5 transition-all hover:bg-cyber-cyan/80 hover:scale-105"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
                <a
                  href="https://github.com/Saranhari123885/Resume-analyser"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-4 py-2 rounded-lg border border-gray-700 bg-gray-950/40 text-white font-medium text-xs flex items-center gap-1.5 transition-all hover:bg-gray-900 hover:border-gray-600 hover:scale-105"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub Code</span>
                </a>
              </div>
            </div>

            {/* Right side: Mock Interactive Visualization */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[320px] rounded-xl bg-gray-950/80 border border-white/5 p-6 flex flex-col items-center justify-center font-mono relative">
                {/* Background scanning laser effect */}
                <div className="absolute top-0 bottom-0 left-0 right-0 bg-[linear-gradient(to_bottom,transparent_45%,rgba(0,229,255,0.06)_50%,transparent_55%)] bg-[size:100%_20px] animate-pulse pointer-events-none" />

                <div className="text-[10px] text-cyber-cyan self-start mb-4 uppercase tracking-wider">
                  // ATS_PARSER_CORE.EXE
                </div>

                {/* Score Visual Circle */}
                <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="65"
                      className="stroke-gray-900 fill-none"
                      strokeWidth="8"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="65"
                      className="stroke-cyber-cyan/20 fill-none"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="65"
                      className="stroke-cyber-cyan fill-none"
                      strokeWidth="8"
                      strokeDasharray={2 * Math.PI * 65}
                      initial={{ strokeDashoffset: 2 * Math.PI * 65 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 65 - (atsScore / 100) * (2 * Math.PI * 65) }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.8, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-3xl font-extrabold text-white tracking-tighter">{atsScore}</span>
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">ATS MATCH</span>
                  </div>
                </div>

                {/* Live Analyzer Log Outputs */}
                <div className="w-full bg-[#030712] border border-white/5 rounded p-3 text-[10px] text-gray-400 space-y-1.5 select-none">
                  <div className="flex justify-between">
                    <span>KEYWORDS:</span>
                    <span className="text-green-400 font-bold">MATCH (14/16)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>FORMATTING:</span>
                    <span className="text-green-400 font-bold">STANDARD_PASS</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CRITICAL_GAP:</span>
                    <span className="text-cyber-purple font-semibold">DOCKER_CONTAINER</span>
                  </div>
                  <div className="w-full bg-gray-900 h-1.5 rounded overflow-hidden mt-1">
                    <div className="bg-cyber-cyan h-full rounded w-[85%]" />
                  </div>
                </div>

                <div className="text-[9px] text-gray-500 mt-4 self-end flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-green-400" />
                  <span>PARSER_VERIFIED_SECURE</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. GRID OF OTHER PROJECTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`glass-card p-6 rounded-xl flex flex-col justify-between ${project.glowClass} relative overflow-hidden group`}
            >
              {/* Thin colored edge border top */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-current to-transparent opacity-20" style={{ color: `var(--color-cyber-${project.id === "iot-predictive" ? "cyan" : project.id === "stegano-crypt" ? "purple" : "pink"})` }} />
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="w-10 h-10 rounded-lg bg-gray-950/80 border border-white/5 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold font-futuristic text-white leading-tight min-h-[44px]">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-[10px] text-cyber-purple font-mono uppercase tracking-widest">
                      {project.subtitle}
                    </p>
                  )}
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-6 mt-auto">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-gray-950 border border-white/5 text-[9px] font-mono text-gray-400 group-hover:text-white transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
