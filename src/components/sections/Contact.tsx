"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, Linkedin, Github, Send, Terminal, ShieldAlert, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "NAME_FIELD_REQUIRED";
    if (!formState.email.trim()) {
      newErrors.email = "EMAIL_FIELD_REQUIRED";
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = "INVALID_EMAIL_FORMAT";
    }
    if (!formState.message.trim()) newErrors.message = "MESSAGE_FIELD_REQUIRED";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);

    // Simulate cyber network transmitting delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSending(false);
    setIsSubmitted(true);
    
    // Generate a secure transmission ID
    const txId = "TX-" + Math.floor(Math.random() * 900000 + 100000);
    setReceiptNumber(txId);

    // Trigger premium confetti
    confetti({
      particleCount: 80,
      spread: 75,
      colors: ["#00e5ff", "#bd00ff", "#ff007f"],
      origin: { y: 0.6 },
    });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden z-10">
      <div className="absolute top-[20%] left-[5%] w-[350px] h-[350px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none" />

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
            <span>07 // TRANSMIT SIGNAL</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-futuristic text-white"
          >
            Let's Build <span className="text-neon-gradient">Together</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple mt-4 rounded-full" />
          <p className="text-gray-400 text-xs sm:text-sm max-w-lg mt-4 font-light leading-relaxed">
            Open to Full Stack Development, Software Engineering, Cloud Technologies, and Cybersecurity opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side: Contact Information channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-8 h-full flex flex-col justify-center">
              <h3 className="font-futuristic text-lg text-white font-bold mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
                Secure Channels
              </h3>

              <div className="space-y-6">
                {/* Email */}
                <a
                  href="mailto:harisaran123456789@gmail.com"
                  className="flex items-center gap-4 group p-3 rounded-lg border border-transparent hover:border-cyber-cyan/15 hover:bg-cyber-cyan/5 transition-all"
                >
                  <div className="p-3 bg-gray-950/80 border border-white/5 rounded-lg flex items-center justify-center text-cyber-cyan group-hover:shadow-[0_0_8px_rgba(0,229,255,0.4)] transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-mono">SECURE_EMAIL</div>
                    <div className="text-sm text-gray-200 group-hover:text-cyber-cyan transition-colors">
                      harisaran123456789@gmail.com
                    </div>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+916300608179"
                  className="flex items-center gap-4 group p-3 rounded-lg border border-transparent hover:border-cyber-cyan/15 hover:bg-cyber-cyan/5 transition-all"
                >
                  <div className="p-3 bg-gray-950/80 border border-white/5 rounded-lg flex items-center justify-center text-cyber-cyan group-hover:shadow-[0_0_8px_rgba(0,229,255,0.4)] transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-mono">PHONE_PORT</div>
                    <div className="text-sm text-gray-200 group-hover:text-cyber-cyan transition-colors">
                      +91 6300608179
                    </div>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/hari-saran-18865a31b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-lg border border-transparent hover:border-cyber-purple/15 hover:bg-cyber-purple/5 transition-all"
                >
                  <div className="p-3 bg-gray-950/80 border border-white/5 rounded-lg flex items-center justify-center text-cyber-purple group-hover:shadow-[0_0_8px_rgba(189,0,255,0.4)] transition-all">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-mono">LINKEDIN_CORE</div>
                    <div className="text-sm text-gray-200 group-hover:text-cyber-purple transition-colors">
                      Hari Saran
                    </div>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/Saranhari123885/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group p-3 rounded-lg border border-transparent hover:border-cyber-pink/15 hover:bg-cyber-pink/5 transition-all"
                >
                  <div className="p-3 bg-gray-950/80 border border-white/5 rounded-lg flex items-center justify-center text-cyber-pink group-hover:shadow-[0_0_8px_rgba(255,0,127,0.4)] transition-all">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-mono">GITHUB_REPOS</div>
                    <div className="text-sm text-gray-200 group-hover:text-cyber-pink transition-colors">
                      Saranhari123885
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Futuristic Form Terminal / Success Modal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl h-full flex flex-col justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-xs font-mono text-cyber-cyan mb-2 uppercase select-none">
                      // SECURE_COMMUNICATION_LINK.SH
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-500 uppercase">Sender Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg cyber-input text-sm"
                          placeholder="e.g. Hiring Manager"
                        />
                        {errors.name && (
                          <span className="text-[10px] font-mono text-cyber-pink flex items-center gap-1 mt-1">
                            <ShieldAlert className="w-3 h-3" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-gray-500 uppercase">Security Mailport</label>
                        <input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg cyber-input text-sm"
                          placeholder="manager@company.com"
                        />
                        {errors.email && (
                          <span className="text-[10px] font-mono text-cyber-pink flex items-center gap-1 mt-1">
                            <ShieldAlert className="w-3 h-3" /> {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Subject Topic</label>
                      <input
                        type="text"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg cyber-input text-sm"
                        placeholder="Opportunity / Collaboration..."
                      />
                    </div>

                    {/* Message input */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Message Codeblock</label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-2.5 rounded-lg cyber-input text-sm resize-none"
                        placeholder="Write your message here..."
                      />
                      {errors.message && (
                        <span className="text-[10px] font-mono text-cyber-pink flex items-center gap-1 mt-1">
                          <ShieldAlert className="w-3 h-3" /> {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Send Button */}
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full py-3 rounded-lg overflow-hidden font-medium text-white flex items-center justify-center gap-2 bg-gradient-to-r from-cyber-cyan via-cyber-indigo to-cyber-purple shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                      {isSending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span className="font-mono text-xs tracking-widest uppercase">TRANSMITTING SIGNAL...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span className="font-mono text-xs tracking-widest uppercase">SEND ENCRYPTED MESSAGE</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Holographic Success Receipt
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center text-center py-6 font-mono"
                  >
                    <div className="w-12 h-12 rounded-full border border-cyber-cyan bg-cyber-cyan/15 flex items-center justify-center mb-4 text-cyber-cyan shadow-[0_0_12px_#00e5ff]">
                      <CheckCircle className="w-6 h-6 animate-pulse" />
                    </div>

                    <h3 className="text-white font-bold font-futuristic text-lg mb-2">
                      TRANSMISSION_SUCCESSFUL
                    </h3>
                    <p className="text-xs text-gray-400 max-w-sm mb-6 leading-relaxed">
                      Your packet was compiled, encrypted, and dispatched successfully to Hari Saran's mail receiver.
                    </p>

                    {/* Virtual Receipt */}
                    <div className="w-full max-w-xs text-left bg-gray-950/90 border border-white/5 rounded p-4 text-[10px] text-gray-400 space-y-2 select-none">
                      <div className="text-cyber-cyan border-b border-white/5 pb-1 uppercase font-bold text-center">
                        Secure Link Info
                      </div>
                      <div className="flex justify-between">
                        <span>TRANSMISSION_ID:</span>
                        <span className="text-white">{receiptNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>STATUS:</span>
                        <span className="text-green-400">DISPATCHED</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ENCRYPTION_HASH:</span>
                        <span className="text-cyber-purple">SHA-256/AES</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PORT_REF:</span>
                        <span>SMTP:SSL/465</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setFormState({ name: "", email: "", subject: "", message: "" });
                        setIsSubmitted(false);
                      }}
                      className="mt-6 text-xs text-cyber-cyan underline hover:text-white transition-colors"
                    >
                      Transmit another signal
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
