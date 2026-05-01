'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Clock3, MapPin, Sparkles, Crown, Heart, Pen, Camera, Users } from 'lucide-react';

export default function CeremonyDetails() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const timelineItems = [
    { time: '3:00 PM', event: 'Guests arrival', icon: Users },
    { time: '3:15 PM', event: 'Ceremony begins', icon: Sparkles },
    { time: '3:30 PM', event: 'Vows & ring exchange', icon: Heart },
    { time: '3:45 PM', event: 'Signing moment', icon: Pen },
    { time: '4:00 PM', event: 'Photos & celebration', icon: Camera },
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F5F5DC_0%,#E0F2F1_45%,#B2DFDB_100%)] px-4 sm:px-6 lg:px-8 py-24 md:py-32"
    >
      {/* Background Ornaments */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-full w-full opacity-[0.12] mix-blend-multiply"
          style={{ backgroundImage: `radial-gradient(circle at 20px 20px, #5D8AA8 1.1px, transparent 1.1px)`, backgroundSize: '36px 36px' }} />
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#5D8AA8]/10 blur-[100px]" />
        <div className="absolute right-0 bottom-0 h-[40rem] w-[40rem] rounded-full bg-[#A8E4A0]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 md:gap-16 lg:gap-24">

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotate: -5 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative flex justify-center perspective-[1000px]"
          >
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative h-[420px] sm:h-[520px] md:h-[600px] w-full max-w-[420px] overflow-hidden rounded-[30px] md:rounded-t-[200px] md:rounded-b-[30px] border border-[#5D8AA8]/60 shadow-[0_20px_50px_rgba(93,138,168,0.2)] bg-[linear-gradient(180deg,#F5F5DC_0%,#E0F7FA_55%,#B2EBF2_100%)]"
            >
              <div className="absolute -inset-6 rounded-t-[220px] rounded-b-[40px] border border-[#5D8AA8]/20 hidden md:block" />
              <div className="absolute -inset-3 rounded-t-[210px] rounded-b-[35px] border border-[#5D8AA8]/40 hidden md:block" />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(93,138,168,0.12),transparent_48%)]" />
              <div className="absolute inset-0 opacity-[0.14]"
                style={{ backgroundImage: 'linear-gradient(rgba(93,138,168,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(93,138,168,0.55) 1px, transparent 1px)', backgroundSize: '38px 38px' }} />

              <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#5D8AA8]/40 bg-white/25 px-4 py-1.5 backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#5D8AA8]" />
                  <p className="text-[10px] uppercase tracking-[0.32em] text-[#5D8AA8] font-bold">Blessed Union</p>
                </div>
                <h3 className="mt-5 font-serif text-4xl text-[#2C3E50]">
                  LISHAN <span className="text-[#5D8AA8]">&amp;</span> OSHADHI
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#2C3E50]/70">
                  "Love is patient, love is kind." Join us as we exchange vows in faith, gratitude, and joy.
                </p>
                <div className="mt-8 h-px w-28 bg-[#5D8AA8]/50" />
                <p className="mt-5 text-xs uppercase tracking-[0.28em] text-[#5D8AA8]">May 23, 2026</p>
              </div>

              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-2 sm:-right-6 md:-right-10 top-20 md:top-40 flex h-24 w-24 md:h-28 md:w-28 items-center justify-center rounded-full border border-[#5D8AA8]/40 bg-white/80 shadow-[0_0_30px_rgba(93,138,168,0.3)] backdrop-blur-md"
              >
                <div className="text-center">
                  <Heart className="mx-auto h-6 w-6 md:h-8 md:w-8 text-[#5D8AA8] fill-[#5D8AA8]/20" />
                  <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#2C3E50]">Forever</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Details Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#5D8AA8]/30 bg-white/50 px-5 py-2 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-[#5D8AA8]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#5D8AA8] font-medium">
                The Beach Celebration
              </span>
            </div>

            <h2 className="mb-8 font-serif text-5xl font-light leading-snug text-[#2C3E50] md:text-7xl">
              Wedding <br />
              <span className="italic text-[#5D8AA8]">Ceremony</span>
            </h2>

            <div className="flex flex-col gap-6">
              {/* Event Timeline Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl border border-[#5D8AA8]/25 bg-[linear-gradient(120deg,rgba(255,255,255,0.95)_0%,rgba(224,247,250,0.85)_100%)] p-8 shadow-xl backdrop-blur-md transition-all cursor-default"
              >
                <div className="absolute left-0 top-0 w-1.5 h-full bg-[#5D8AA8]" />
                <div className="mb-6 flex items-center gap-3">
                  <Clock3 className="h-5 w-5 text-[#5D8AA8]" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#5D8AA8]">Event Timeline</h3>
                </div>

                <div className="relative space-y-6">
                  {/* Timeline track */}
                  <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[#5D8AA8]/20" />

                  {timelineItems.map((item, idx) => (
                    <div key={idx} className="relative flex items-center gap-6 pl-0">
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#5D8AA8]/30 bg-white shadow-sm transition-transform group-hover:scale-110">
                        <item.icon className="h-5 w-5 text-[#5D8AA8]" />
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                        <span className="text-sm font-bold text-[#5D8AA8] whitespace-nowrap">{item.time}</span>
                        <span className="text-base text-[#2C3E50]">{item.event}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Venue Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl border border-[#5D8AA8]/25 bg-[linear-gradient(120deg,rgba(255,255,255,0.95)_0%,rgba(224,247,250,0.85)_100%)] p-8 shadow-xl backdrop-blur-md transition-all cursor-default"
              >
                <div className="absolute left-0 top-0 w-1.5 h-full bg-[#5D8AA8]" />
                <div className="flex items-start gap-5">
                  <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#5D8AA8]/30 bg-white shadow-sm">
                    <MapPin className="h-6 w-6 text-[#5D8AA8]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#5D8AA8]/70 mb-1.5">Wedding Venue & Location</p>
                    <h3 className="font-serif text-2xl text-[#2C3E50]">Semaphore Beach</h3>
                    <p className="text-sm text-[#2C3E50]/60 mt-1 leading-relaxed">Semaphore Beach, South Australia</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-10 overflow-hidden rounded-2xl border border-[#5D8AA8]/15 bg-white/40 p-6 shadow-sm backdrop-blur-sm relative"
            >
              <div className="absolute right-0 top-0 opacity-5">
                <Crown className="w-24 h-24 -mt-6 -mr-6 text-[#5D8AA8]" />
              </div>

              <h4 className="text-[10px] uppercase tracking-widest text-[#5D8AA8] mb-3 font-bold flex items-center gap-2">
                <span className="w-6 h-[1px] bg-[#5D8AA8]"></span> Guest Notes
              </h4>
              <div className="space-y-1.5">
                <p className="text-[#2C3E50]/80 text-xs sm:text-sm"><span className="text-[#5D8AA8] font-medium">Dress Code:</span> Simple Romantic Beach Attire</p>
                <p className="text-[#2C3E50]/80 text-xs sm:text-sm"><span className="text-[#5D8AA8] font-medium">Timeline:</span> 3:00 PM Arrival | Ceremony & Celebration Following</p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}