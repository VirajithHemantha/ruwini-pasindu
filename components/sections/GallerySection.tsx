'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const galleryImages = [
  '/new/1.jpeg',
  '/new/2.jpeg',
  '/new/3.jpeg',
  '/new/4.jpeg',
  '/new/5.jpeg',
  '/new/6.jpeg',
  '/new/7.jpeg',
  '/new/8.jpeg',
  '/new/9.jpeg',
];

export default function GallerySection() {
  // Duplicate images for infinite scroll effect
  const extendedImages = [...galleryImages, ...galleryImages];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image (Using one of the theme images) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT%20Image%20May%2015,%202026,%2008_51_14%20PM.png"
          alt="Gallery Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 w-full">
        <div className="text-center mb-12">
          <span className="font-serif italic text-xl text-[#F67280]">Moments</span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5D4037] mt-2 tracking-widest uppercase">
            Our Gallery
          </h2>
        </div>

        {/* Marquee Effect (Right to Left) */}
        <div className="flex w-full overflow-hidden py-4">
          <motion.div
            className="flex gap-6 px-6"
            animate={{
              x: [0, "-50%"],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{ width: "max-content" }}
          >
            {extendedImages.map((src, index) => (
              <div
                key={index}
                className="relative h-[400px] w-[300px] sm:h-[500px] sm:w-[400px] flex-shrink-0 overflow-hidden rounded-[2rem] glass-card shadow-2xl group border border-white/20"
              >
                <Image
                  src={src}
                  alt={`Gallery Image ${index}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}