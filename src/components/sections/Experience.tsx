"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Code, ShieldCheck, CheckCircle2 } from "lucide-react";

interface TimelineItem {
  role: string;
  company: string;
  period: string;
  type: "dev" | "sec";
  details: string[];
  skills: string[];
  icon: React.ReactNode;
  colorClass: string;
  logStatus: string;
}

const experiences: TimelineItem[] = [
  {
    role: "Java Full Stack Development Intern",
    company: "Vaidsys / Tech Internship Project",
    period: "June 2025 - August 2025",
    type: "dev",
    details: [
      "Built production-ready, secure full stack applications with end-to-end routing.",
      "Developed enterprise REST APIs using Spring Boot, securing endpoints against injection attacks.",
      "Integrated React-based client interfaces with backend databases (MySQL) via JDBC and Servlets.",
      "Optimized query response times and data-binding flows for client applications."
    ],
    skills: ["Spring Boot", "React.js", "MySQL", "REST APIs", "JDBC", "Secure Routing"],
    icon: <Code className="w-5 h-5 text-cyber-cyan" />,
    colorClass: "text-cyber-cyan border-cyber-cyan/35 bg-cyber-cyan/10",
    logStatus: "VAIDSYS_SEC_LOG // COMPLETED",
  },
  {
    role: "Cybersecurity Intern",
    company: "Secure Tech / Academic Internship",
    period: "January 2025 - April 2025",
    type: "sec",
    details: [
      "Conducted detailed packet analysis using Wireshark to intercept and troubleshoot security bottlenecks.",
      "Performed structural vulnerability assessments to detect software configuration weaknesses.",
      "Analyzed threat telemetry logs and established network security alert systems.",
      "Implemented cryptography algorithms (AES encryption/decryption modules) for covert messaging."
    ],
    skills: ["Wireshark", "AES Encryption", "Vulnerability Analysis", "Threat Assessment", "Cryptography"],
    icon: <ShieldCheck className="w-5 h-5 text-cyber-purple" />,
    colorClass: "text-cyber-purple border-cyber-purple/35 bg-cyber-purple/10",
    logStatus: "SECURE_SYS_LOG // VERIFIED",
  }
];

export default function Experience() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="py-24 relative overflow-hidden z-10">
      {/* Background Gradients */}
      <div className="absolute top-[25%] left-[-5%] w-[350px] h-[350px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[60%] right-[-5%] w-[350px] h-[350px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest"
          >
            <Briefcase className="w-4 h-4" />
            <span>04 // CAREER PATHWAY</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            Work <span className="text-neon-gradient">Experience</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
        </div>

        {/* Timeline Path Container */}
        <div className="relative">
          {/* Timeline Line (Glowing vertical track) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-indigo to-cyber-purple opacity-20 transform -translate-x-1/2 hidden md:block animate-pulse" />
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan via-cyber-indigo to-cyber-purple opacity-20 md:hidden animate-pulse" />

          {/* Cards Loop */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const isHovered = hoveredIndex === index;

              return (
                <div key={index} className="relative flex flex-col md:flex-row items-stretch">
                  {/* Outer connection point */}
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.25 : 1,
                      borderColor: isHovered 
                        ? (exp.type === "dev" ? "#00e5ff" : "#bd00ff")
                        : "rgba(255, 255, 255, 0.15)",
                      boxShadow: isHovered
                        ? (exp.type === "dev" ? "0 0 15px rgba(0, 229, 255, 0.5)" : "0 0 15px rgba(189, 0, 255, 0.5)")
                        : "0 0 0px rgba(0, 0, 0, 0)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border border-white/10 bg-[#020408] flex items-center justify-center transform -translate-x-1/2 top-6 z-10 cursor-pointer"
                  >
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.2 : 1,
                        backgroundColor: exp.type === "dev" ? "#00e5ff" : "#bd00ff",
                        boxShadow: isHovered
                          ? (exp.type === "dev" ? "0 0 10px #00e5ff" : "0 0 10px #bd00ff")
                          : (exp.type === "dev" ? "0 0 5px rgba(0,229,255,0.4)" : "0 0 5px rgba(189,0,255,0.4)")
                      }}
                      className="w-3.5 h-3.5 rounded-full"
                    />
                  </motion.div>

                  {/* Left Side spacer / content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 flex justify-end ${isEven ? "md:order-1" : "md:order-2 md:col-start-2"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      animate={{
                        opacity: isHovered ? 1 : 0.6
                      }}
                      transition={{ duration: 0.5 }}
                      className={`w-full text-left md:text-right space-y-2 hidden md:flex flex-col justify-center select-none pointer-events-none mt-4`}
                    >
                      <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">{exp.period}</span>
                      <div className={`text-xs font-mono font-bold tracking-widest ${exp.type === "dev" ? "text-cyber-cyan" : "text-cyber-purple"}`}>
                        {exp.logStatus}
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Side spacer / content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-12 flex justify-start ${isEven ? "md:order-2" : "md:order-1"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className={`group relative w-full glass-card border border-white/5 p-6 rounded-xl hover:border-${exp.type === "dev" ? "cyber-cyan/40" : "cyber-purple/40"} hover:shadow-[0_0_25px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer overflow-hidden`}
                    >
                      {/* Cyber Card brackets */}
                      <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10 group-hover:border-${exp.type === "dev" ? "cyber-cyan" : "cyber-purple"} transition-colors duration-300`} />
                      <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10 group-hover:border-${exp.type === "dev" ? "cyber-cyan" : "cyber-purple"} transition-colors duration-300`} />
                      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/10 group-hover:border-${exp.type === "dev" ? "cyber-cyan" : "cyber-purple"} transition-colors duration-300`} />
                      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/10 group-hover:border-${exp.type === "dev" ? "cyber-cyan" : "cyber-purple"} transition-colors duration-300`} />

                      {/* Scanline overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

                      {/* Mobile time period tag */}
                      <span className="inline-block md:hidden text-[10px] font-mono text-gray-500 mb-2">{exp.period}</span>

                      <div className="flex gap-4 items-start mb-4 relative z-10">
                        <motion.div 
                          animate={{ 
                            scale: isHovered ? 1.08 : 1,
                            boxShadow: isHovered 
                              ? (exp.type === "dev" ? "0 0 15px rgba(0, 229, 255, 0.3)" : "0 0 15px rgba(189, 0, 255, 0.3)") 
                              : "0 0 0px rgba(0,0,0,0)"
                          }}
                          className={`p-2.5 rounded-lg border flex-shrink-0 transition-all ${exp.colorClass}`}
                        >
                          {exp.icon}
                        </motion.div>
                        <div className="flex-grow">
                          <h3 className="font-extrabold text-white text-base sm:text-lg font-futuristic leading-snug">
                            {exp.role}
                          </h3>
                          <p className="text-xs text-cyber-cyan font-mono mt-0.5 uppercase tracking-wider">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      {/* Detail points */}
                      <ul className="space-y-3 mt-4 text-xs sm:text-sm text-gray-400 font-light relative z-10">
                        {exp.details.map((detail, idx) => (
                          <motion.li 
                            key={idx} 
                            animate={{ x: isHovered ? 2 : 0 }}
                            className="flex items-start gap-2.5"
                          >
                            <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${exp.type === "dev" ? "text-cyber-cyan" : "text-cyber-purple"}`} />
                            <span className="leading-relaxed group-hover:text-gray-300 transition-colors">{detail}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-white/5 relative z-10">
                        {exp.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className={`px-2.5 py-0.5 rounded text-[10px] font-mono border backdrop-blur-sm transition-all duration-300 ${
                              exp.type === "dev"
                                ? "bg-cyber-cyan/5 border-cyber-cyan/20 text-cyber-cyan/80 hover:border-cyber-cyan/50 hover:bg-cyber-cyan/10 hover:shadow-[0_0_8px_rgba(0,229,255,0.15)]"
                                : "bg-cyber-purple/5 border-cyber-purple/20 text-cyber-purple/80 hover:border-cyber-purple/50 hover:bg-cyber-purple/10 hover:shadow-[0_0_8px_rgba(189,0,255,0.15)]"
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
