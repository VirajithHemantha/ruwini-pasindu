'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Stars, BookHeart, PartyPopper, Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const storyItems = [
  {
    id: 0,
    chapter: "Chapter I",
    title: "The Beginning",
    subtitle: "February 2020",
    content: "එක් කෙටි පණිවිඩයකින් ඇරඹුණු අපේ ආදර කතාව, සෙනෙහසින් පිරුණු උතුම් බැඳීමක් දක්වා ගලා ගිය අයුරු සුන්දරය. මිතුදමකින් ඇරඹි ඒ සෙනෙහස, නොදැනුවත්වම අරුත්බර ආදරයකට මග පෑදුවේය.",
    icon: Stars,
    color: "#F67280",
    gradient: "from-[#F8B195]/10 to-[#F67280]/20",
    accentBg: "bg-[#F67280]",
    tag: "2020",
  },
  {
    id: 1,
    chapter: "Chapter II",
    title: "Falling in Love",
    subtitle: "April 6th, 2020",
    content: "ගෙවෙන දවස් හමුවේ දිනෙන් දින අප බැඳීම සවිමත් විය... 2020 අප්‍රේල් 6 වනදා, අපේ දිවි මග සදාකාලිකවම වෙනස් කරමින්, අපි අපේ ඒ සුන්දර ගමන් ඇරඹුම සනිටුහන් කළෙමු.",
    icon: BookHeart,
    color: "#E3A869",
    gradient: "from-[#E3A869]/10 to-[#F8B195]/20",
    accentBg: "bg-[#E3A869]",
    tag: "Journey",
  },
  {
    id: 2,
    chapter: "Chapter III",
    title: "Journey Together",
    subtitle: "Growing Together",
    content: "සිනහවන් බෙදාගෙන, මතක මල් අරගෙන, සෑම මොහොතකම එකට ජීවිතය නිරූපණය කළෙමු අපි. ආදරය, විශ්වාසය හා අවබෝධයෙන් පිරුණු බැඳීමක් තුළ, හදවත් දෙකක් එකම සොඳුරු සිහිනයක සැරිසරන්නට එක්වුණි.",
    icon: Camera,
    color: "#66D2D6",
    gradient: "from-[#66D2D6]/10 to-[#F8B195]/20",
    accentBg: "bg-[#66D2D6]",
    tag: "Growth",
  },
  {
    id: 3,
    chapter: "Chapter IV",
    title: "Staying Strong",
    subtitle: "Distance & Challenges",
    content: "දුරස් බව අපේ ගමන් මගෙහි තවත් එක නැවතුමක් වුවද, ඉන් අපේ බැඳීම කිසිදා දුර්වල වූයේ නැත... ඇමතුම්, පණිවිඩ සහ නිමක් නැති සෙනෙහසේ දිරිගැන්වීම් මැද, අපි ශක්තිමත්ව එකිනෙකාගේ අත් අල්ලාගෙන සිටියෙමු.",
    icon: Heart,
    color: "#F67280",
    gradient: "from-[#F67280]/10 to-[#F8B195]/20",
    accentBg: "bg-[#F67280]",
    tag: "Strong",
  },
  {
    id: 4,
    chapter: "Chapter V",
    title: "Australia",
    subtitle: "A New Chapter",
    content: "ජීවිතය අපිව ඕස්ට්‍රේලියාවට රැගෙන ආවා, ඒක අපේ කතාවේ අලුත් පරිච්ඡේදයක ඇරඹුමක් වුණා. මොනතරම් දුරක් සහ වෙනස්කම් තිබුණත්, අපේ ආදරය එලෙසම තිබුණා පමණක් නොවෙයි, එය දිනෙන් දින තවත් ශක්තිමත් වුණා.",
    icon: PartyPopper,
    color: "#E3A869",
    gradient: "from-[#E3A869]/10 to-[#F8B195]/20",
    accentBg: "bg-[#E3A869]",
    tag: "Home",
  },
];

export default function StorySinhala() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const go = (next: number) => {
    setDir(next > active ? 1 : -1);
    setActive(next);
  };

  const prev = () => go(active === 0 ? storyItems.length - 1 : active - 1);
  const next = () => go(active === storyItems.length - 1 ? 0 : active + 1);

  const item = storyItems[active];
  const Icon = item.icon;

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, scale: 0.95 }),
  };

  return (
    <section
      ref={ref}
      className="relative px-4 sm:px-6 lg:px-8 py-16 md:py-24 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_47_54 PM.png"
          alt="Love Story Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/10" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="font-serif italic text-xl text-[#F67280]">Our Journey</span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5D4037] mt-2 tracking-widest uppercase">
            Our Love Story
          </h2>
          <div className="mt-6 flex justify-center">
            <Heart className="h-4 w-4 text-[#F67280] fill-current animate-pulse" />
          </div>
        </motion.div>

        {/* ── Main Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col md:flex-row gap-8 items-stretch"
        >
          {/* Navigator */}
          <div className="hidden md:flex flex-col justify-center gap-4 w-40 shrink-0">
            {storyItems.map((s, i) => (
              <button
                key={s.id}
                onClick={() => go(i)}
                className={`group relative flex items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-300 ${active === i
                  ? 'glass-card border-white shadow-lg scale-105'
                  : 'bg-white/20 border-white/20 border hover:bg-white/40'
                  }`}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0 transition-all"
                  style={{ backgroundColor: active === i ? s.color : '#8D6E63' }}
                />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#8D6E63]">{s.chapter}</p>
                  <p className={`text-[11px] font-semibold leading-tight transition-colors ${active === i ? 'text-[#5D4037]' : 'text-[#8D6E63]'}`}>
                    {s.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Card Content */}
          <div className="relative flex-1 overflow-hidden rounded-[2.5rem] glass-card shadow-2xl min-h-[400px] flex flex-col justify-center">
            <AnimatePresence custom={dir} mode="wait">
              <motion.div
                key={`content-${active}`}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="p-10 md:p-14 flex flex-col gap-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/50 shadow-inner">
                    <Icon className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8D6E63]">{item.chapter}</span>
                    <h3 className="font-serif text-3xl md:text-4xl text-[#5D4037] mt-1">{item.title}</h3>
                    <p className="text-xs font-semibold text-[#F67280] mt-1 italic">{item.subtitle}</p>
                  </div>
                </div>

                <p className="text-[#5D4037]/80 text-lg leading-relaxed italic">
                  "{item.content}"
                </p>

                <div className="mt-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-6 py-2 rounded-full text-white shadow-lg" style={{ backgroundColor: item.color }}>
                    {item.tag}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Arrow nav */}
            <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-all">
              <ChevronLeft className="h-5 w-5 text-[#5D4037]" />
            </button>
            <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-all">
              <ChevronRight className="h-5 w-5 text-[#5D4037]" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
