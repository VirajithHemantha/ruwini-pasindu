'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useMemo, useState } from 'react';
import { Heart, Stars, Sparkles } from 'lucide-react';
import Image from 'next/image';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownSection() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const targetDate = useMemo(() => new Date('2026-07-02T17:14:00').getTime(), []);

  const getTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const countdownItems = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  const floatingHearts = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: 8 + Math.random() * 14,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 8,
  }));

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 md:py-32"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_51_14 PM.png"
          alt="Countdown Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/15" />
      </div>

      {/* Premium Atmosphere (Removed the gradients to let bg shine) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12px 12px, var(--sunset-gold) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, type: "spring", stiffness: 100 }}
          className="mx-auto mb-16 max-w-4xl text-center md:mb-20"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/30 px-5 py-2.5 shadow-lg backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-[#F67280]" />
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#5D4037] sm:text-sm">
              The Big Day Approaches
            </span>
            <Sparkles className="h-4 w-4 text-[#F67280]" />
          </motion.div>

          <h2 className="font-serif text-4xl font-medium tracking-tight text-[#5D4037] sm:text-5xl md:text-7xl uppercase">
            Counting Down to <br />
            <span className="relative inline-block text-[#F67280]">
              OUR BIG DAY
              <motion.svg className="absolute -bottom-4 md:-bottom-6 left-0 w-full h-3 md:h-4"
                viewBox="0 0 100 20" preserveAspectRatio="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              >
                <motion.path
                  d="M0 10 Q 25 20, 50 10 T 100 10"
                  fill="none"
                  stroke="var(--sunset-peach)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-xs uppercase tracking-[0.35em] text-[#5D4037]/70">
            We can't wait to celebrate with you!
          </p>
        </motion.div>

        <div className="rounded-[2.5rem] border border-white/40 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:p-6 md:p-10">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {countdownItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15 + index * 0.1,
                type: "spring",
                bounce: 0.35
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-white/40 p-6 shadow-xl transition-all duration-300 md:p-10">
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                  <div className="relative flex h-[64px] w-full items-center justify-center overflow-hidden sm:h-[78px] md:h-[96px]">
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={item.value}
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -40, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute font-serif text-5xl font-light text-[#5D4037] sm:text-6xl md:text-7xl"
                      >
                        {String(item.value).padStart(2, '0')}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 border-t border-[#5D4037]/10 pt-4 w-full">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8D6E63] md:text-xs">
                      {item.label}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          </div>
        </div>

        <motion.div
          className="mt-14 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="flex flex-col items-center gap-4">
            <Heart size={24} className="text-[#F67280] animate-pulse fill-current" />
            <span className="font-serif italic text-xl text-[#5D4037] sm:text-2xl text-center max-w-md leading-relaxed px-4">
              "Love, laughter & a lifetime of adventures together"
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}