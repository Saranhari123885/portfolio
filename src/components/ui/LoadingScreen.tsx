"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadingSteps = [
  "ESTABLISHING DECRYPTED SECURE PORTAL...",
  "INITIALIZING THREE.JS WEBGL RENDERER...",
  "COMPILING 3D COGNITIVE SHAPES...",
  "LOADING JAVA SPRING BOOT CONTROLLERS...",
  "CONFIGURING CRYPTOGRAPHY SYSTEMS...",
  "MOUNTING 9.01 CGPA DATABASE DATA...",
  "ACCESS GRANTED. DECOMPRESSING HARISARAN.EXE"
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [glitchText, setGlitchText] = useState("00");

  useEffect(() => {
    const totalDuration = 3200; // 3.2 seconds
    const intervalTime = 30; // Update speed
    const increment = 100 / (totalDuration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const step = Math.min(
      Math.floor((progress / 100) * loadingSteps.length),
      loadingSteps.length - 1
    );
    setStepIndex(step);

    if (progress < 100) {
      const chars = "0123456789ABCDEF!@#$%^&*()_+X#";
      const randomChar = () => chars[Math.floor(Math.random() * chars.length)];
      setGlitchText(`${randomChar()}${randomChar()}`);
    } else {
      setGlitchText("OK");
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 700);
      return () => clearTimeout(finishTimer);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-[#010204] z-50 flex flex-col items-center justify-center p-4 font-mono select-none"
        exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Subtle grid styling overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,229,255,0.12),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[size:100%_4px] pointer-events-none opacity-40" />

        <div className="w-full max-w-md glass-card border border-cyber-blue/20 p-8 rounded-lg relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          {/* Laser Glow Bar */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan to-transparent animate-pulse" />

          {/* Header */}
          <div className="flex justify-between items-center text-[10px] text-cyber-blue mb-6">
            <span>[ SECURE SHELL SYSTEM v1.0 ]</span>
            <span>SHS_PORTAL: ONLINE</span>
          </div>

          {/* Large percentage */}
          <div className="text-center mb-8 relative">
            <span className="text-6xl font-extrabold font-futuristic text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-purple">
              {Math.floor(progress)}%
            </span>
            <div className="text-[10px] text-cyber-pink mt-2 tracking-widest font-mono">
              DECRYPT_TOKEN: [ {glitchText} ]
            </div>
          </div>

          {/* Terminal output */}
          <div className="h-20 text-[11px] text-gray-400 mb-6 font-mono flex flex-col justify-end">
            <div className="text-cyber-cyan select-none opacity-40">&gt; systemctl start harisaran.service</div>
            {stepIndex > 0 && (
              <div className="opacity-50 text-gray-500 overflow-hidden text-ellipsis whitespace-nowrap">
                {loadingSteps[stepIndex - 1]}
              </div>
            )}
            <div className="text-cyber-purple font-semibold animate-pulse overflow-hidden text-ellipsis whitespace-nowrap">
              &gt; {loadingSteps[stepIndex]}
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full h-[6px] bg-gray-900/90 rounded-full overflow-hidden border border-gray-800/80 p-[1px]">
            <motion.div
              className="h-full bg-gradient-to-r from-cyber-blue via-cyber-indigo to-cyber-purple rounded-full shadow-[0_0_15px_#00e5ff]"
              style={{ width: `${progress}%` }}
              layout
            />
          </div>

          {/* Footer inside loader */}
          <div className="mt-6 flex justify-between items-center text-[10px] text-gray-500 font-mono">
            <span>VEL TECH UNIVERSITY</span>
            <span className="text-cyber-cyan animate-pulse">CRYPT_PORT_CONNECTED</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
