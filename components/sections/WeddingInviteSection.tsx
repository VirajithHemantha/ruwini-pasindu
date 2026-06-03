'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MailOpen, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function WeddingInviteSection() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const guest = params.get('g');
      if (guest) {
        setGuestName(guest);
      }
    }
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 md:py-32"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_43_46 PM.png"
          alt="Invitation Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Title and Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F67280]/20 bg-white/50 px-4 py-2 backdrop-blur-sm">
            <MailOpen className="h-4 w-4 text-[#F67280]" />
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#5D4037]/80">
              The Invitation
            </span>
          </div>

          <h2 className="font-serif text-4xl font-light tracking-[0.04em] text-[#5D4037] md:text-6xl">
            Our Wedding <span className="text-[#F67280] font-serif italic">Invitation</span>
          </h2>

          <div className="mt-6 flex justify-center gap-3">
            <span className="h-px w-12 bg-[#5D4037]/20" />
            <Sparkles className="h-4 w-4 text-[#F8B195] animate-pulse" />
            <span className="h-px w-12 bg-[#5D4037]/20" />
          </div>
        </motion.div>

        {/* Personalized Guest Invitation Card */}
        {guestName && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mx-auto max-w-2xl mb-16 text-center"
          >
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#F8B195]/35 bg-white/70 p-8 sm:p-10 shadow-[0_20px_45px_rgba(93,64,55,0.08)] backdrop-blur-md">
              {/* Luxury Borders */}
              <div className="absolute inset-3 rounded-[2.1rem] border border-[#F8B195]/20 pointer-events-none" />
              <div className="absolute inset-4 rounded-[1.9rem] border border-[#5D4037]/5 pointer-events-none" />
              
              {/* Corner Ornaments */}
              <div className="absolute left-6 top-6 h-6 w-6 rounded-tl-md border-l border-t border-[#F8B195]/40 pointer-events-none" />
              <div className="absolute right-6 top-6 h-6 w-6 rounded-tr-md border-r border-t border-[#F8B195]/40 pointer-events-none" />
              <div className="absolute bottom-6 left-6 h-6 w-6 rounded-bl-md border-b border-l border-[#F8B195]/40 pointer-events-none" />
              <div className="absolute bottom-6 right-6 h-6 w-6 rounded-br-md border-b border-r border-[#F8B195]/40 pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#8D6E63] flex items-center justify-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#F8B195] animate-pulse" />
                  A Personal Invitation
                  <Sparkles className="h-3.5 w-3.5 text-[#F8B195] animate-pulse" />
                </span>
                
                <h3 className="font-serif text-2xl sm:text-3xl text-[#5D4037] font-light leading-snug">
                  We Cordially Invite
                </h3>
                
                <div className="inline-block relative my-2">
                  {/* Subtle Glowing Background behind name */}
                  <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#F8B195]/30 via-[#F67280]/20 to-[#F8B195]/30 blur-lg opacity-75 animate-pulse" />
                  <p className="relative font-serif italic text-3xl sm:text-4xl font-semibold text-[#F67280] bg-white/95 px-8 py-3 rounded-full border border-[#F8B195]/50 shadow-md">
                    {guestName}
                  </p>
                </div>
                
                <p className="text-sm leading-relaxed text-[#8D6E63] max-w-md mx-auto pt-2">
                  to share in our happiness as we exchange vows and begin our new life together.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Invitation Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Elegant Text Invitation details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <span className="font-serif italic text-xl text-[#F67280]">Save the Date</span>
              <h3 className="font-serif text-3xl text-[#5D4037] leading-tight">
                Please Join Us in Celebrating Our Love
              </h3>
              <p className="text-sm leading-relaxed text-[#8D6E63]">
                Together with our families, we invite you to share in our happiness as we exchange vows and begin our new life together.
              </p>
            </div>

            {/* Quick Details Cards */}
            <div className="space-y-4 pt-4 border-t border-[#5D4037]/10">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0EE] text-[#F67280]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5D4037]">Date</h4>
                  <p className="text-sm text-[#8D6E63]">Thursday, July 2, 2026</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0EE] text-[#F67280]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5D4037]">Time</h4>
                  <p className="text-sm text-[#8D6E63]">Poruwa Ceremony: 5:14 PM</p>
                  <p className="text-sm text-[#8D6E63]">Reception to follow</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0EE] text-[#F67280]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5D4037]">Venue</h4>
                  <p className="text-sm text-[#8D6E63]">Monarch Imperial, Sri Jayawardanapura</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: The Digital Invitation Card Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-7 flex justify-center"
          >
            <div className="relative group w-full max-w-[480px] aspect-[3/4] rounded-[2rem] p-4 bg-white shadow-[0_20px_50px_rgba(93,64,55,0.12)] border border-[#5D4037]/5 transition-transform duration-700 hover:scale-[1.02]">
              {/* Inner Decorative Border */}
              <div className="absolute inset-6 rounded-[1.6rem] border border-[#F8B195]/20 pointer-events-none z-10" />
              <div className="absolute inset-8 rounded-[1.4rem] border border-[#5D4037]/5 pointer-events-none z-10" />

              {/* Digital Invitation Card Image Container */}
              <div className="relative w-full h-full overflow-hidden rounded-[1.5rem] bg-[#FAFAF8]">
                <Image
                  src="/new/WhatsApp Image 2026-05-15 at 20.33.51.jpeg"
                  alt="Wedding Invitation Card"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Corner Ornaments */}
              <div className="absolute left-8 top-8 h-8 w-8 rounded-tl-lg border-l border-t border-[#F8B195]/40 pointer-events-none z-10" />
              <div className="absolute right-8 top-8 h-8 w-8 rounded-tr-lg border-r border-t border-[#F8B195]/40 pointer-events-none z-10" />
              <div className="absolute bottom-8 left-8 h-8 w-8 rounded-bl-lg border-b border-l border-[#F8B195]/40 pointer-events-none z-10" />
              <div className="absolute bottom-8 right-8 h-8 w-8 rounded-br-lg border-b border-r border-[#F8B195]/40 pointer-events-none z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
