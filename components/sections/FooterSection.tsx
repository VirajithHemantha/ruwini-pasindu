'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Image from 'next/image';

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-[#5D4037]/10 pt-20 pb-12 text-[#5D4037]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_47_54 PM.png"
          alt="Footer Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/30" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="mb-4 font-serif text-4xl font-light tracking-widest text-[#5D4037] sm:text-5xl">
              RUWINI <span className="text-2xl text-[#F67280]">&amp;</span> PASINDU
            </h2>
            <p className="text-[10px] font-bold tracking-[0.4em] text-[#8D6E63] uppercase mb-8">
              July 2, 2026 | Monarch Imperial, Sri Jayawardanapura
            </p>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#5D4037]/20 to-transparent" />
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-[#5D4037]/10 pt-10 text-[10px] font-bold tracking-[0.2em] text-[#8D6E63] md:flex-row">
          <p className="uppercase">
            &copy; {new Date().getFullYear()} RUWINI &amp; PASINDU. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-3">
            <Heart className="h-3 w-3 fill-[#F67280] text-[#F67280]" />
            <span className="uppercase tracking-[0.3em]">Built With Love</span>
            <Heart className="h-3 w-3 fill-[#F67280] text-[#F67280]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
