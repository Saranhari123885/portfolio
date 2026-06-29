"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { User, Terminal, Code2, Cloud, Eye } from "lucide-react";

// Dynamically import 3D workspace with no SSR to avoid server rendering differences
const Workspace3D = dynamic(() => import("../canvas/Workspace3D"), { ssr: false });

const highlights = [
  {
    icon: <Terminal className="w-5 h-5 text-cyber-cyan" />,
    title: "Problem Solver",
    desc: "Analytical thinker focused on algorithm optimization and secure structures.",
    borderClass: "glass-card-glow-blue",
  },
  {
    icon: <Code2 className="w-5 h-5 text-cyber-purple" />,
    title: "Full Stack Developer",
    desc: "Proficient in end-to-end development with Java, Spring Boot, and React.js.",
    borderClass: "glass-card-glow-purple",
  },
  {
    icon: <Cloud className="w-5 h-5 text-cyber-cyan" />,
    title: "Cloud Enthusiast",
    desc: "Familiar with Azure, Vercel, Render, Aiven, and CI/CD pipelines.",
    borderClass: "glass-card-glow-blue",
  },
  {
    icon: <Eye className="w-5 h-5 text-cyber-pink" />,
    title: "Cybersecurity Learner",
    desc: "Focused on secure coding, steganography, and cyber forensic tools.",
    borderClass: "glass-card-glow-pink",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden z-10">
      {/* Background Gradients */}
      <div className="absolute top-[30%] right-[5%] w-[250px] h-[250px] rounded-full bg-cyber-pink/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-mono text-cyber-cyan mb-2 uppercase tracking-widest"
          >
            <User className="w-4 h-4" />
            <span>01 // IDENTITY PROFILE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            About <span className="text-neon-gradient">Me</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Cyber Portrait Card with 3D Hologram background */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-center items-center relative min-h-[460px] py-6"
          >
            {/* Interactive 3D rotating core shield floating behind the photo */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 scale-[1.2] opacity-70">
              <div className="w-[500px] h-[500px]">
                <Workspace3D />
              </div>
            </div>

            {/* Cyber Portrait Card */}
            <div className="relative group w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-cyber-cyan/30 bg-[#060b19]/75 backdrop-blur-md shadow-[0_0_35px_rgba(0,242,254,0.15)] transition-all duration-500 hover:shadow-[0_0_45px_rgba(0,242,254,0.3)] hover:border-cyber-cyan/60 z-10 select-none">
              
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan z-20 pointer-events-none" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan z-20 pointer-events-none" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyber-cyan z-20 pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan z-20 pointer-events-none" />

              {/* Scanline animation overlay */}
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-75 z-20 pointer-events-none animate-scanline" />
              
              {/* Digital Grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,242,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,242,254,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-10" />

              {/* The Profile Image */}
              <img
                src="/cyber-profile.png"
                alt="Samudrala Hari Saran"
                className="w-full h-full object-cover grayscale-[25%] brightness-[92%] contrast-100 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />

              {/* Cyber Badges overlay */}
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 pointer-events-none">
                <span className="px-2 py-0.5 rounded bg-black/60 border border-cyber-cyan/30 text-[9px] font-mono text-cyber-cyan tracking-wider uppercase backdrop-blur-sm">
                  SYS.LOC // VEL_TECH
                </span>
              </div>

              <div className="absolute top-4 right-4 z-20 pointer-events-none">
                <span className="px-2 py-0.5 rounded bg-cyber-pink/20 border border-cyber-pink/40 text-[9px] font-mono text-cyber-pink tracking-wider uppercase backdrop-blur-sm animate-pulse">
                  SECURE_AUTH
                </span>
              </div>

              {/* Bottom Metadata Panel */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/90 to-transparent p-5 z-20 flex flex-col gap-1 border-t border-white/5">
                <div className="flex justify-between items-center text-[9px] font-mono text-gray-400">
                  <span>ID: SHS-2026</span>
                  <span className="text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
                    ONLINE
                  </span>
                </div>
                <div className="text-sm font-mono text-cyber-cyan font-bold tracking-widest uppercase">
                  SAMUDRALA HARI SARAN
                </div>
                <div className="text-[9px] font-mono text-gray-500 flex justify-between">
                  <span>SYS_CORE_SECURE v2.4</span>
                  <span>CGPA: 9.05</span>
                </div>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 font-mono mt-4 flex items-center gap-1.5 select-none z-10">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              BIOMETRIC_IDENTITY_LNK
            </p>
          </motion.div>

          {/* Right Side: Information Bio & Glass Cards */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="space-y-4 text-gray-300"
            >
              <p className="text-base sm:text-lg leading-relaxed font-light">
                I am a passionate <strong className="text-cyber-cyan font-normal">Java Full Stack Developer</strong> who graduated with a B.Tech in Computer Science and Engineering (<strong className="text-cyber-purple font-normal">Cyber Security</strong>) from <span className="text-white font-medium">Vel Tech University</span> (2026 Batch), holding an outstanding academic standing with a CGPA of <strong className="text-white font-semibold">9.05</strong>.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-gray-400">
                My technical capability spans from building complex enterprise backends using Java and Spring Boot to crafting interactive, responsive client applications using React. I heavily incorporate cybersecurity principles in software engineering, prioritizing secure coding techniques, data confidentiality, and robust systems architecture.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-gray-400">
                Driven by continuous learning, I enjoy solving algorithmic challenges, automating processes, and deploying services onto cloud infrastructures. I aim to create technology that is not only highly scalable and feature-rich but also fundamentally secure against modern web threats.
              </p>
            </motion.div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`glass-card p-5 rounded-xl flex flex-col gap-3 ${card.borderClass}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-900/80 border border-white/5 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm sm:text-base font-futuristic">
                      {card.title}
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed mt-1">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
