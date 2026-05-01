'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#E0F7FA_100%)] border-t border-[#5D8AA8]/25 pt-20 pb-12 text-[#2C3E50]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(93,138,168,0.14),transparent_52%)]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="mb-4 font-serif text-4xl font-light tracking-widest text-[#5D8AA8] sm:text-5xl">
              LISHAN <span className="text-2xl text-[#2C3E50]">&amp;</span> OSHADHI
            </h2>
            <p className="text-xs font-light tracking-[0.3em] text-[#2C3E50]/60 uppercase mb-8 sm:text-sm">
              May 23, 2026 | Semaphore Beach
            </p>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#5D8AA8]/30 to-transparent" />
          </motion.div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-[#5D8AA8]/10 pt-10 text-[10px] font-light tracking-[0.2em] text-[#5D8AA8]/70 md:flex-row">
          <p className="uppercase">
            &copy; {new Date().getFullYear()} LISHAN &amp; OSHADHI. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-3">
            <Heart className="h-3 w-3 fill-[#5D8AA8]/20" />
            <span className="uppercase tracking-[0.3em]">Built With Love</span>
            <Heart className="h-3 w-3 fill-[#5D8AA8]/20" />
          </div>
        </div>
      </div>
    </footer>
  );
}
