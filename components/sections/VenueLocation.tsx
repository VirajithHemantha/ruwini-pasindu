'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, MapPin, Navigation, Sparkles } from 'lucide-react';
import Image from 'next/image';

const LIVE_LOCATION_URL = 'https://maps.app.goo.gl/BjUab8eb6j9J87Xe7';

export default function VenueLocation() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 md:py-32"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_47_54 PM.png"
          alt="Venue Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/30" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-14 text-center md:mb-20"
        >
          <span className="font-serif italic text-xl text-[#F67280]">Where</span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5D4037] mt-2 tracking-widest uppercase">
            The Venue
          </h2>
          <div className="mt-6 flex justify-center">
            <MapPin className="h-4 w-4 text-[#F67280] fill-current animate-bounce" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Map Placeholder/Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="relative h-[320px] w-full overflow-hidden rounded-[2.5rem] glass-card shadow-2xl lg:col-span-8 group"
          >
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
               <Image 
                  src="https://monarchimperial.lk/wp-content/uploads/2024/04/DSC_5518-scaled.jpg"
                  alt="Monarch Imperial"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
               />
               <div className="absolute inset-0 bg-black/40" />
               <MapPin className="relative h-16 w-16 text-[#F67280] drop-shadow-lg z-10" />
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5D4037]/80 to-transparent p-8">
              <div className="flex items-center justify-between gap-4 glass rounded-2xl p-6 border-white/30">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F8B195]">Wedding Celebration</p>
                  <h4 className="mt-1 font-serif text-xl md:text-2xl text-white">Monarch Imperial, Sri Jayawardanapura</h4>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F67280] text-white shadow-xl group-hover:scale-110 transition-all">
                  <Navigation className="h-6 w-6" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Details Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="lg:col-span-4"
          >
            <div className="h-full rounded-[2.5rem] glass-card p-8 md:p-10 shadow-xl border-white/40 flex flex-col justify-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 border-white/30">
                <Sparkles className="h-4 w-4 text-[#F67280]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D4037]">Location Details</span>
              </div>

              <h3 className="font-serif text-3xl leading-tight text-[#5D4037]">
                Monarch Imperial,<br />Sri Jayawardanapura
              </h3>

              <p className="mt-6 text-sm leading-relaxed text-[#8D6E63]">
                Join us for a beautiful evening of celebration at Monarch Imperial. We can't wait to share our special day with you.
              </p>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={LIVE_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F8B195] to-[#F67280] px-6 py-4 text-xs font-bold uppercase tracking-[0.3em] text-white shadow-xl hover:shadow-2xl transition-all"
              >
                Get Directions
                <ExternalLink className="h-4 w-4" />
              </motion.a>

              <div className="mt-8 pt-8 border-t border-[#5D4037]/10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8D6E63]">Ceremony & Reception</p>
                <p className="mt-2 text-sm text-[#5D4037] font-medium">Thursday, July 2, 2026</p>
                <p className="text-sm text-[#5D4037] font-medium">Poruwa Ceremony: 5:14 PM</p>
                <p className="text-sm text-[#5D4037] font-medium">Reception: 6:00 PM - 11:30 PM</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
