'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Navigation } from 'lucide-react';
import Image from 'next/image';

export default function HeroSinhala() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col items-center justify-start sm:justify-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_42_29 PM.png"
          alt="Sunset Beach"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-[#F8B195]/20" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-start sm:justify-center px-4 pb-16 pt-10 sm:pt-12 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-6 mt-2 sm:mt-20"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#5D4037]/80 sm:text-xs">
            Together with their families
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.1 }}
          className="font-serif text-5xl font-light leading-none tracking-[0.05em] text-[#5D4037] sm:text-7xl md:text-8xl flex flex-col sm:block items-center"
        >
          LISHAN
          <span className="text-2xl sm:text-4xl italic mx-2 text-[#F67280]">&amp;</span>
          OSHADHI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.25 }}
          className="mt-6 max-w-2xl text-sm leading-relaxed text-[#5D4037]/70"
        >
          ආදරයෙන් පිරුණු අපගේ හදවත් සමඟ,අපේ ජීවිතයේ අලුත්ම හා ලස්සනම ආරම්භය වන විවාහ මංගල්‍යය ඔබත් එක්ක බෙදාගන්න අපි හදවතින්ම ආරාධනා කරනවා. අපි දෙන්නාගේ ආදර කතාවේ මේ විශේෂම මොහොත,අපගේ ආදරණීය පවුල් සහ අපිට ආදරේ කරන ඔබ සමඟ සැමරීමට අපි බලාගෙන ඉන්නවා.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-6 border-y border-[#5D4037]/20 py-4 px-8">
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-widest text-[#8D6E63]">Saturday</p>
              <p className="font-serif text-3xl text-[#5D4037]">23</p>
            </div>
            <div className="h-10 w-px bg-[#5D4037]/20" />
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-widest text-[#8D6E63]">May</p>
              <p className="font-serif text-3xl text-[#5D4037]">2026</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#8D6E63] text-sm mt-2">
            <Navigation className="h-3 w-3" />
            <span className="tracking-widest uppercase text-[10px]">Semaphore Beach, South Australia</span>
          </div>
        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 glass px-10 py-3 rounded-full text-[#5D4037] text-xs uppercase tracking-[0.3em] font-semibold border-white/60 shadow-lg flex items-center gap-3 whitespace-nowrap"
      >
        You are invited <Heart className="h-3 w-3 fill-current text-[#F67280]" />
      </motion.div>
    </section>
  );
}
