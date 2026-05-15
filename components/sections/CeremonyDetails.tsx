'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function CeremonyDetails() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-background"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="w-full h-auto"
      >
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_45_54 PM.png"
          alt="Our Celebration"
          width={1080}
          height={1920}
          className="w-full h-auto object-contain"
          priority
        />
      </motion.div>
    </section>
  );
}