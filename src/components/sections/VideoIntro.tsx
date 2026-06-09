"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, Play, Pause, ChevronDown, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import styles from "./VideoIntro.module.css";

// Dynamic import of the WebGL Cinematic Bokeh Layer to prevent Next.js SSR crashes
const CinematicLayer = dynamic(() => import("../canvas/CinematicLayer"), { ssr: false });

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);

  const heroRef = useRef<HTMLDivElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const fgVideoRef = useRef<HTMLVideoElement>(null);
  
  const tagRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Synchronize play/pause across both video elements
  const togglePlay = () => {
    if (!fgVideoRef.current || !bgVideoRef.current) return;
    
    if (isPlaying) {
      fgVideoRef.current.pause();
      bgVideoRef.current.pause();
      setIsPlaying(false);
    } else {
      fgVideoRef.current.play().catch(() => {});
      bgVideoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  // Toggle audio on foreground video only (background stays muted)
  const toggleMute = () => {
    if (!fgVideoRef.current) return;
    
    const newMuted = !isMuted;
    fgVideoRef.current.muted = newMuted;
    setIsMuted(newMuted);
    if (!newMuted) {
      setShowSoundHint(false);
    }
  };

  useEffect(() => {
    // Auto-hide sound hint after 5 seconds
    const timer = setTimeout(() => {
      setShowSoundHint(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // GSAP Entrance Animations
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Set initial states
    gsap.set(heroRef.current, { opacity: 0 });
    gsap.set([tagRef.current, title1Ref.current, title2Ref.current, subtitleRef.current], { 
      opacity: 0, 
      y: 45 
    });
    gsap.set(cardRef.current, { opacity: 0, scale: 0.92, rotateY: 5 });
    gsap.set(scrollRef.current, { opacity: 0, y: 15 });

    // Play reveal timeline
    tl.to(heroRef.current, { opacity: 1, duration: 1.5 })
      .to(tagRef.current, { opacity: 1, y: 0, duration: 1 }, "-=0.8")
      .to(title1Ref.current, { opacity: 1, y: 0, duration: 1.2 }, "-=0.8")
      .to(title2Ref.current, { opacity: 1, y: 0, duration: 1.2 }, "-=1.05")
      .to(subtitleRef.current, { opacity: 1, y: 0, duration: 1 }, "-=0.9")
      .to(cardRef.current, { opacity: 1, scale: 1, rotateY: 0, duration: 1.5 }, "-=1.1")
      .to(scrollRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6");
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById("about");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={heroRef} className={styles.heroContainer}>
      {/* 1. ambient background video (blurred duplicate) */}
      <div className={styles.ambientVideoWrapper}>
        <video
          ref={bgVideoRef}
          src="/talking-head.mp4"
          loop
          muted
          playsInline
          autoPlay
          className={styles.videoElement}
        />
      </div>

      {/* 2. cinematic black overlays */}
      <div className={styles.cinematicOverlay} />
      <div className={styles.orangeGlow} />
      <div className={styles.blueGlow} />

      {/* 3. Three.js Bokeh Layer */}
      <CinematicLayer />

      {/* 4. Main content overlay */}
      <div className={`${styles.contentContainer} max-w-7xl mx-auto px-6 w-full`}>
        <div className={styles.contentWrapper}>
          
          {/* Left Text Block */}
          <div className={`${styles.textBlock} space-y-4 md:space-y-6 z-20`}>
            <div
              ref={tagRef}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/20 bg-cyber-cyan/5 backdrop-blur-md text-[10px] sm:text-xs font-mono text-cyber-cyan tracking-widest uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>SAMUDRALA_CORE_LOG v3.0</span>
            </div>

            <div className="space-y-2">
              <h1
                ref={title1Ref}
                className="text-5xl sm:text-7xl lg:text-8xl font-black font-futuristic text-white leading-none tracking-tight uppercase"
              >
                Samudrala
              </h1>
              <h1
                ref={title2Ref}
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-futuristic text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-purple leading-none tracking-tight uppercase"
              >
                Hari Saran
              </h1>
            </div>

            <div ref={subtitleRef} className="space-y-2">
              <p className="text-gray-200 text-sm sm:text-lg lg:text-xl font-futuristic font-medium">
                Java Full Stack Developer & Cybersecurity Specialist
              </p>
              <p className="text-gray-400 text-xs sm:text-sm max-w-lg leading-relaxed font-light">
                "Passionate about developing intelligent applications, secure systems, and cloud-powered solutions that solve real-world problems."
              </p>
            </div>
          </div>

          {/* Right Video Block */}
          <div ref={cardRef} className={`${styles.videoContainer} z-20 mt-8 lg:mt-0`}>
            <div className={styles.foregroundCard}>
              <div className={styles.videoCardScrim} />
              
              <video
                ref={fgVideoRef}
                src="/talking-head.mp4"
                loop
                muted
                playsInline
                autoPlay
                className={styles.foregroundVideo}
              />

              {/* Mute/Play controls overlay */}
              <div className={styles.videoControls}>
                <button 
                  onClick={togglePlay} 
                  className={styles.controlButton}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button 
                  onClick={toggleMute} 
                  className={styles.controlButton}
                  aria-label={isMuted ? "Unmute sound" : "Mute sound"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              {/* Sound alert banner */}
              {showSoundHint && (
                <div className={`${styles.soundHint} animate-pulse`}>
                  <div className={styles.soundHintPulse} />
                  <span>TAP FOR SOUND</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* 5. Scroll Indicator bottom center */}
      <div ref={scrollRef} onClick={scrollToNext} className={styles.scrollIndicator}>
        <span className={styles.scrollText}>SCROLL</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollLineDot} />
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-gray-500 animate-bounce" />
      </div>
    </section>
  );
}
