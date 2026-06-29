"use client";

import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ShieldAlert, Sparkles, Volume2, VolumeX } from "lucide-react";

// Import layout components
import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";

// Import sections
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

// Dynamic loading of WebGL Particle Universe to optimize performance
const ParticleUniverse = dynamic(() => import("@/components/canvas/ParticleUniverse"), {
  ssr: false,
});

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Synchronize state with video element properties
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch((err) => {
        console.warn("Audio playback interrupted or blocked by browser:", err);
        // Fallback to muted autoplay if browser blocks audio autoplay
        if (!isMuted) {
          setIsMuted(true);
        }
      });
    }
  }, [isMuted]);

  const handleEnterPortfolio = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setIntroFinished(true);
  };

  const handleUnmute = () => {
    setIsMuted(false);
    if (!hasInteracted) {
      setHasInteracted(true);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
    }
  };

  const handlePageClick = () => {
    if (isMuted) {
      handleUnmute();
    }
  };

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMuted) {
      handleUnmute();
    } else {
      setIsMuted(true);
    }
  };

  return (
    <>
      {/* Custom cursor follower */}
      <CustomCursor />

      <AnimatePresence mode="wait">
        {!introFinished ? (
          <motion.div
            key="intro-video-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            onClick={handlePageClick}
            className="fixed inset-0 w-screen h-screen z-50 overflow-hidden bg-[#010204] cursor-pointer"
          >
            {/* Fullscreen Video Element */}
            <video
              ref={videoRef}
              src="/talking-head.mp4"
              autoPlay
              muted={isMuted}
              playsInline
              onEnded={() => handleEnterPortfolio()}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Subtle Dark Vignette Overlay (35%) */}
            <div className="absolute inset-0 bg-black/35 z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#010204]/40 via-transparent to-[#010204]/80 z-10 pointer-events-none" />

            {/* Centered Typography Overlay Content */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center select-none">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="space-y-6 max-w-3xl"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-cyan/35 bg-[#020408]/60 backdrop-blur-md text-xs font-mono text-cyber-cyan tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>SECURE_IDENTITY_FEED // ACTIVE</span>
                </div>

                <div className="space-y-1">
                  <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black font-futuristic text-white leading-none tracking-tight uppercase">
                    Samudrala
                  </h1>
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-futuristic text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-purple leading-none tracking-tight uppercase">
                    Hari Saran
                  </h1>
                </div>

                <div className="space-y-1">
                  <p className="text-gray-200 text-sm sm:text-lg lg:text-xl font-futuristic font-medium">
                    Java Full Stack Developer & Cybersecurity Specialist
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-light font-mono opacity-80">
                    VEL TECH UNIVERSITY // 2026 BATCH // CGPA: 9.05
                  </p>
                </div>

                {/* Enter Portfolio Action Button */}
                <div className="pt-6">
                  <button
                    onClick={(e) => handleEnterPortfolio(e)}
                    className="group relative px-8 py-3 rounded-lg overflow-hidden font-medium text-white flex items-center gap-2.5 mx-auto bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-purple shadow-[0_0_25px_rgba(0,229,255,0.25)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,229,255,0.45)] hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-white text-white group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-xs tracking-widest uppercase font-bold">ENTER PORTFOLIO</span>
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Mute/Unmute Control Toggle (Bottom-Right) */}
            <div className="absolute bottom-8 right-8 z-30 flex items-center gap-3">
              <button
                onClick={handleToggleSound}
                className="w-12 h-12 rounded-full bg-[#020408]/65 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 transition-all cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
              >
                {isMuted ? <VolumeX className="w-5 h-5 animate-pulse" /> : <Volume2 className="w-5 h-5" />}
              </button>

              {isMuted && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-3 py-1.5 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/40 text-cyber-cyan text-[10px] font-mono tracking-widest uppercase select-none pointer-events-none animate-pulse"
                >
                  TAP TO UNMUTE
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          /* 2. PORTFOLIO LAYOUT CONTENTS */
          <motion.div
            key="portfolio-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative min-h-screen bg-[#020408] overflow-hidden flex flex-col"
          >
            {/* Full screen ambient 3D Background */}
            <ParticleUniverse />

            {/* Static Grid overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40 z-[1]" />
            <div className="absolute inset-0 bg-radial-gradient(circle_at_center,transparent_20%,#020408_90%) pointer-events-none z-[1]" />

            {/* Sticky glassmorphic navbar */}
            <Navbar />

            {/* Section wrapping */}
            <main className="relative flex-grow z-10">
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Certifications />
              <Achievements />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
