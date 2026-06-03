'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Sparkles, MousePointer2 } from 'lucide-react';

interface IntroVideoProps {
  onComplete: () => void;
}

export default function IntroVideo({ onComplete }: IntroVideoProps) {
  interface Particle {
    width: number;
    height: number;
    left: number;
    top: number;
    duration: number;
    delay: number;
  }

  const [isMuted, setIsMuted] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [guestName, setGuestName] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 800);

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const guest = params.get('g');
      if (guest) {
        setGuestName(guest);
      }
    }

    setParticles(
      Array.from({ length: 6 }).map(() => ({
        width: Math.random() * 200 + 100,
        height: Math.random() * 200 + 100,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 20 + 20,
        delay: Math.random() * -20,
      }))
    );

    // Explicitly play video to handle mobile auto-play policies
    if (videoRef.current) {
      // Attempt to play with sound first
      videoRef.current.play().catch(error => {
        console.log("Audio auto-play blocked, falling back to muted playback.");
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(e => console.error("Playback failed even when muted:", e));
        }
      });
    }

    return () => clearTimeout(timer);
  }, []);

  const handleEnter = () => {
    onComplete();
  };

  // Animation variants for premium feel
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 1.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const nameVariants = {
    hidden: { opacity: 0, letterSpacing: '0.4em', scale: 1.05 },
    visible: {
      opacity: 1,
      letterSpacing: '0.15em',
      scale: 1,
      transition: {
        duration: 2.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#0a0a0a]">
      {/* Background Video with Cinematic Treatment - Restored Quality */}
      <video
        ref={videoRef}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-2000 opacity-80 scale-100"
        style={{ filter: 'brightness(0.9) contrast(1.1)' }}
      >
        <source src="/new/Luxury_tropical_wedding_intro_an…_202605152054.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Overlays - Dark & Moody to make text pop */}
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)]" />

      {/* Premium Content Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <AnimatePresence>
          {showContent && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center max-w-5xl"
            >
              {/* Personalized Greeting */}
              {guestName && (
                <motion.div
                  variants={itemVariants}
                  className="mb-8"
                >
                  <p className="font-serif italic text-2xl sm:text-4xl text-[#F8B195] tracking-wide font-light drop-shadow-md">
                    Dear {guestName},
                  </p>
                </motion.div>
              )}

              {/* Minimal Top Detail */}
              <motion.div
                variants={itemVariants}
                className="mb-16 flex flex-col items-center gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="h-[0.5px] w-8 sm:w-16 bg-white/30" />
                  <span className="text-[9px] sm:text-[11px] font-light uppercase tracking-[0.8em] text-white/90">
                    The Wedding of
                  </span>
                  <div className="h-[0.5px] w-8 sm:w-16 bg-white/30" />
                </div>
              </motion.div>

              {/* Names - Ultra Elegant / High-End Style */}
              <div className="mb-16 space-y-6 w-full relative">
                <motion.div
                  variants={nameVariants}
                  className="flex flex-col items-center"
                >
                  <h1 className="font-serif text-[clamp(2.5rem,10vw,8rem)] font-extralight text-white leading-tight tracking-[0.2em] drop-shadow-2xl">
                    RUWINI
                  </h1>
                  <div className="flex items-center gap-4 -my-2 sm:-my-4">
                    <div className="h-[0.5px] w-12 sm:w-24 bg-white/20" />
                    <span className="font-serif italic text-2xl sm:text-5xl text-white/60 font-light">&amp;</span>
                    <div className="h-[0.5px] w-12 sm:w-24 bg-white/20" />
                  </div>
                  <h1 className="font-serif text-[clamp(2.5rem,10vw,8rem)] font-extralight text-white leading-tight tracking-[0.2em] drop-shadow-2xl">
                    PASINDU
                  </h1>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="flex flex-col items-center w-full"
                >
                  <div className="h-20 w-[0.5px] bg-gradient-to-b from-transparent via-white/40 to-transparent my-4" />

                  <p className="font-serif text-2xl sm:text-4xl tracking-[0.4em] text-white/90 mb-8 font-light">
                    02 . 07 . 2026
                  </p>

                  <div className="flex items-center justify-center gap-4 text-white/50 px-4 py-2 border-y border-white/5 backdrop-blur-sm bg-white/5">
                    <Sparkles className="h-3 w-3 text-white/40" />
                    <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.5em] text-white/70">Monarch Imperial, Sri Jayawardanapura</span>
                    <Sparkles className="h-3 w-3 text-white/40" />
                  </div>
                </motion.div>
              </div>

              {/* View Invitation Button - Premium Interactive CTA */}
              <motion.div
                variants={itemVariants}
                className="mt-8"
              >
                <button
                  onClick={handleEnter}
                  className="group relative px-12 py-5 overflow-hidden transition-all duration-700 hover:scale-105 active:scale-95"
                >
                  {/* Glassmorphism Button Background */}
                  <div className="absolute inset-0 border border-white/20 group-hover:border-white/50 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-md opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Moving Gradient Border */}
                  <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />

                  <span className="relative z-10 text-[10px] sm:text-[11px] font-light uppercase tracking-[0.6em] text-white flex items-center gap-3">
                    View Invitation
                    <MousePointer2 className="w-3 h-3 opacity-50 group-hover:translate-x-1 transition-transform" />
                  </span>

                  {/* Subtle Inner Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-white transition-opacity duration-500" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Discrete Audio Toggle */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-8 right-8 z-20 flex items-center gap-3 rounded-full bg-black/20 p-4 text-white/50 backdrop-blur-2xl border border-white/10 transition-all hover:text-white hover:bg-white/10 hover:border-white/30 shadow-sm"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#5D8AA8]" />}
      </motion.button>

      {/* Aesthetic Frame - More Subtle and Responsive */}
      <div className="pointer-events-none absolute inset-6 sm:inset-12 border border-white/5 z-0" />

      {/* Animated Floating Particles Background Effect (CSS only) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-30">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/20 blur-xl animate-float"
            style={{
              width: `${particle.width}px`,
              height: `${particle.height}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
