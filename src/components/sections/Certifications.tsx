"use client";

import { motion } from "framer-motion";
import { Award, Shield, Cloud, FileCode, CheckCircle, ExternalLink } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  type: "sec" | "cloud" | "dev";
  tags: string[];
  certId: string;
  icon: React.ReactNode;
  borderHoverClass: string;
  glowColor: string;
}

const certifications: Certification[] = [
  {
    title: "Cisco Cyber Security & Networking",
    issuer: "Cisco Networking Academy",
    type: "sec",
    tags: ["Networking", "Threat Hunting", "OSI Model", "Firewalls"],
    certId: "CS-NET-9812A",
    icon: <Shield className="w-5 h-5 text-cyber-pink" />,
    borderHoverClass: "group-hover:border-cyber-pink/40",
    glowColor: "rgba(255, 0, 127, 0.15)",
  },
  {
    title: "IBM Cloud Computing Fundamentals",
    issuer: "IBM / Cognitive Class",
    type: "cloud",
    tags: ["IaaS / PaaS", "Microservices", "DevOps", "Cloud Security"],
    certId: "IBM-CL-5501B",
    icon: <Cloud className="w-5 h-5 text-cyber-cyan" />,
    borderHoverClass: "group-hover:border-cyber-cyan/40",
    glowColor: "rgba(0, 229, 255, 0.15)",
  },
  {
    title: "Java Full Stack Development",
    issuer: "Vaidsys Technology Hub",
    type: "dev",
    tags: ["Java SE/EE", "Spring Framework", "Hibernate", "React Integration"],
    certId: "V-FSD-3341C",
    icon: <FileCode className="w-5 h-5 text-cyber-purple" />,
    borderHoverClass: "group-hover:border-cyber-purple/40",
    glowColor: "rgba(189, 0, 255, 0.15)",
  },
  {
    title: "Teachnook Cyber Security",
    issuer: "Teachnook EdTech",
    type: "sec",
    tags: ["Ethical Hacking", "Penetration Testing", "Linux Forensics"],
    certId: "TN-SEC-4409E",
    icon: <Shield className="w-5 h-5 text-cyber-pink" />,
    borderHoverClass: "group-hover:border-cyber-pink/40",
    glowColor: "rgba(255, 0, 127, 0.15)",
  },
  {
    title: "Vaidsys Internship Credential",
    issuer: "Vaidsys IT Services",
    type: "dev",
    tags: ["API Development", "Backend Auditing", "Secure Code Delivery"],
    certId: "V-INT-5502F",
    icon: <CheckCircle className="w-5 h-5 text-cyber-purple" />,
    borderHoverClass: "group-hover:border-cyber-purple/40",
    glowColor: "rgba(189, 0, 255, 0.15)",
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden z-10">
      {/* Background radial overlays */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-cyber-cyan/5 blur-[120px] pointer-events-none" />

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
            <Award className="w-4 h-4" />
            <span>05 // CREDENTIAL VERIFICATION</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            Certifications & <span className="text-neon-gradient">Credentials</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ 
                y: -6,
                rotateX: 2,
                rotateY: -2,
                z: 5,
                boxShadow: `0 15px 35px rgba(0, 0, 0, 0.4), 0 0 25px ${cert.glowColor}`
              }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className={`group relative glass-card border border-white/5 p-6 rounded-xl flex flex-col justify-between min-h-[230px] transition-all duration-350 cursor-pointer overflow-hidden ${cert.borderHoverClass}`}
            >
              {/* Cyber Card Corner brackets */}
              <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10 group-hover:border-white/30 transition-colors duration-300`} />
              <div className={`absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10 group-hover:border-white/30 transition-colors duration-300`} />
              <div className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/10 group-hover:border-white/30 transition-colors duration-300`} />
              <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/10 group-hover:border-white/30 transition-colors duration-300`} />

              {/* Holographic Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none translate-x-[-100%] group-hover:translate-x-[100%] ease-out duration-1000 transform" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

              {/* Top Banner decoration */}
              <div className="flex justify-between items-start relative z-10">
                <motion.div 
                  whileHover={{ scale: 1.08 }}
                  className="p-3 bg-gray-950/80 border border-white/5 rounded-lg flex items-center justify-center shadow-inner"
                >
                  {cert.icon}
                </motion.div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">
                    // AUTH_ID
                  </span>
                  <span className="text-[10px] font-mono text-cyber-cyan font-bold tracking-wider">
                    {cert.certId}
                  </span>
                </div>
              </div>

              {/* Title & Issuer Info */}
              <div className="mt-4 relative z-10 flex-grow">
                <h3 className="text-white font-extrabold font-futuristic text-sm sm:text-base leading-snug line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                  {cert.title}
                </h3>
                <p className="text-[10px] text-gray-400 font-mono mt-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  ISSUER: <span className="text-gray-300">{cert.issuer}</span>
                </p>
              </div>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-1 mt-4 relative z-10">
                {cert.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded text-[8px] sm:text-[9px] font-mono bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Interactive Link */}
              <div className="absolute bottom-4 right-4 text-gray-500 group-hover:text-white group-hover:scale-110 transition-all cursor-pointer z-10">
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
