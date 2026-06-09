"use client";

import { motion } from "framer-motion";
import { Terminal, Users, Trophy, Heart, Code2 } from "lucide-react";
import { useEffect, useState } from "react";

// Count Up helper for Achievements
const AchievementCounter = ({
  target,
  suffix = "",
}: {
  target: string;
  suffix?: string;
}) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target.replace(/\D/g, ""));
    if (isNaN(end)) return;

    const duration = 1.6;
    const steps = 50;
    const increment = end / steps;
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setVal(end);
        clearInterval(timer);
      } else {
        setVal(Math.floor(current));
      }
    }, (duration * 1000) / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
};

interface Milestone {
  metric: string;
  metricIsCount: boolean;
  suffix?: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  borderClass: string;
}

const milestones: Milestone[] = [
  {
    metric: "Expo Lead",
    metricIsCount: false,
    title: "Organized CYBERNIX’25 Project Expo",
    description: "Led and managed operations, security setups, and logistics for a university-level technical project exhibition.",
    icon: <Users className="w-5 h-5 text-cyber-cyan" />,
    borderClass: "glass-card-glow-blue",
  },
  {
    metric: "3",
    metricIsCount: true,
    suffix: "+ Hackathons",
    title: "Participated in Hackathons",
    description: "Collaborated in fast-paced sprints to design, prototype, and build full-stack solutions with security modules.",
    icon: <Trophy className="w-5 h-5 text-cyber-purple" />,
    borderClass: "glass-card-glow-purple",
  },
  {
    metric: "Volunteer",
    metricIsCount: false,
    title: "NSS CPC Volunteer",
    description: "Actively contributed to community welfare campaigns, technical literacy drives, and cybersecurity awareness programs.",
    icon: <Heart className="w-5 h-5 text-cyber-pink" />,
    borderClass: "glass-card-glow-pink",
  },
  {
    metric: "80",
    metricIsCount: true,
    suffix: "+ Solved",
    title: "Coding Competitions",
    description: "Regularly solved algorithmic and structural challenges on platforms like LeetCode and HackerRank under time constraints.",
    icon: <Code2 className="w-5 h-5 text-cyber-cyan" />,
    borderClass: "glass-card-glow-blue",
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden z-10">
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none" />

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
            <Terminal className="w-4 h-4" />
            <span>06 // KEY MILESTONES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            Key <span className="text-neon-gradient">Achievements</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
        </div>

        {/* Milestone Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`glass-card p-6 rounded-xl flex flex-col justify-between h-[280px] relative ${milestone.borderClass}`}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <div className="p-3 bg-gray-950/80 border border-white/5 rounded-lg flex items-center justify-center">
                  {milestone.icon}
                </div>
                <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">
                  // Milestone_{index + 1}
                </span>
              </div>

              {/* Title & Info */}
              <div className="space-y-2 flex-grow">
                <div className="text-2xl font-extrabold text-white font-futuristic">
                  {milestone.metricIsCount ? (
                    <AchievementCounter target={milestone.metric} suffix={milestone.suffix} />
                  ) : (
                    <span>{milestone.metric}</span>
                  )}
                </div>
                <h4 className="font-bold text-white text-sm sm:text-base font-futuristic leading-snug">
                  {milestone.title}
                </h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  {milestone.description}
                </p>
              </div>

              {/* High Tech Decoration Line */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent mt-4" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
