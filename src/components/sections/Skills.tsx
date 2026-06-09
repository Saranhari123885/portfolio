"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Cpu, Code, Database, Server, Cloud, ShieldCheck } from "lucide-react";

// 3D Tilt Wrapper
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX(-y / (rect.height / 2) * 12);
    setRotateY(x / (rect.width / 2) * 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card p-4 rounded-xl flex items-center justify-between transition-all duration-200 select-none ${className}`}
      style={{
        transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div style={{ transform: "translateZ(15px)" }} className="w-full flex items-center justify-between gap-4">
        {children}
      </div>
    </div>
  );
};

// Circular Progress Component
const CircularProgress = ({ value, colorClass = "stroke-cyber-cyan" }: { value: number; colorClass?: string }) => {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="24"
          cy="24"
          r={radius}
          className="stroke-gray-800/80 fill-none"
          strokeWidth="3"
        />
        <motion.circle
          cx="24"
          cy="24"
          r={radius}
          className={`fill-none ${colorClass}`}
          strokeWidth="3"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>
      <span className="absolute text-[10px] font-mono text-gray-300 font-bold">{value}%</span>
    </div>
  );
};

const skillCategories = [
  {
    title: "Programming",
    icon: <Cpu className="w-5 h-5 text-cyber-cyan" />,
    colorClass: "stroke-cyber-cyan",
    borderGlow: "glass-card-glow-blue",
    skills: [
      { name: "Java", level: 92 },
      { name: "Python", level: 82 },
      { name: "SQL", level: 85 },
      { name: "JavaScript", level: 80 }
    ]
  },
  {
    title: "Frontend Development",
    icon: <Code className="w-5 h-5 text-cyber-purple" />,
    colorClass: "stroke-cyber-purple",
    borderGlow: "glass-card-glow-purple",
    skills: [
      { name: "React.js", level: 82 },
      { name: "JavaScript", level: 80 },
      { name: "CSS", level: 85 },
      { name: "HTML", level: 90 }
    ]
  },
  {
    title: "Backend Development",
    icon: <Server className="w-5 h-5 text-cyber-pink" />,
    colorClass: "stroke-cyber-pink",
    borderGlow: "glass-card-glow-pink",
    skills: [
      { name: "Spring Boot", level: 88 },
      { name: "REST APIs", level: 90 },
      { name: "JDBC", level: 80 },
      { name: "Servlets", level: 75 }
    ]
  },
  {
    title: "Database System",
    icon: <Database className="w-5 h-5 text-cyber-cyan" />,
    colorClass: "stroke-cyber-cyan",
    borderGlow: "glass-card-glow-blue",
    skills: [
      { name: "MySQL", level: 86 }
    ]
  },
  {
    title: "Cloud & Deployment",
    icon: <Cloud className="w-5 h-5 text-cyber-purple" />,
    colorClass: "stroke-cyber-purple",
    borderGlow: "glass-card-glow-purple",
    skills: [
      { name: "Azure", level: 78 },
      { name: "Vercel", level: 85 },
      { name: "Render", level: 80 },
      { name: "Aiven", level: 75 }
    ]
  },
  {
    title: "Cybersecurity & Forensic",
    icon: <ShieldCheck className="w-5 h-5 text-cyber-pink" />,
    colorClass: "stroke-cyber-pink",
    borderGlow: "glass-card-glow-pink",
    skills: [
      { name: "Cryptography", level: 84 },
      { name: "Secure Coding", level: 86 },
      { name: "Network Security", level: 80 },
      { name: "Wireshark", level: 78 }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden z-10">
      <div className="absolute top-[10%] left-[5%] w-[250px] h-[250px] rounded-full bg-cyber-blue/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Section Title */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest"
          >
            <Code className="w-4 h-4" />
            <span>02 // SKILLSET INTELLIGENCE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            Skills & <span className="text-neon-gradient">Proficiencies</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 border-b border-white/5 pb-2">
                <div className="p-2 rounded-lg bg-gray-950/80 border border-white/5">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold font-futuristic text-white">
                  {category.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.skills.map((skill, i) => (
                  <TiltCard key={i} className={category.borderGlow}>
                    <div className="flex flex-col">
                      <span className="font-semibold text-white text-sm sm:text-base font-futuristic">
                        {skill.name}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono mt-1 uppercase">
                        LEVEL: {skill.level >= 85 ? "Expert" : "Intermediate"}
                      </span>
                    </div>
                    <CircularProgress value={skill.level} colorClass={category.colorClass} />
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
