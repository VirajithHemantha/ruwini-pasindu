'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, User, Check, X, Utensils, Info, Send } from 'lucide-react';
import { submitToGoogleSheets } from '@/lib/googleSheets';
import Image from 'next/image';

export default function BlessingsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const [name, setName] = useState('');
  const [attending, setAttending] = useState<boolean | null>(null);
  const [meal, setMeal] = useState('');
  const [dietary, setDietary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (attending === null) {
      setError('Please select if you will be attending.');
      return;
    }
    
    setIsSubmitting(true);
    setError('');

    try {
      await submitToGoogleSheets({
        formType: 'rsvp',
        name,
        guests: attending ? 'Yes' : 'No',
        message: `Meal: ${meal} | Dietary: ${dietary}`,
      });
      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 md:py-32"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/new/ChatGPT Image May 15, 2026, 08_51_14 PM.png"
          alt="RSVP Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="font-serif italic text-xl text-[#F67280]">Kindly</span>
          <h2 className="font-serif text-5xl md:text-6xl text-[#5D4037] mt-2 tracking-widest uppercase">
            RSVP
          </h2>
          <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-[#8D6E63]">
            We hope you can join us! <br /> Please reply by May 10, 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          className="glass-card rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="rsvp-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* Guest Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D4037] flex items-center gap-2">
                    <User className="h-3 w-3" /> Guest Name(s)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe & Guest"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/50 border border-white/60 rounded-2xl px-6 py-4 outline-none focus:bg-white/80 transition-all text-[#5D4037]"
                  />
                </div>

                {/* Attending Selection */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D4037]">
                    Will you be attending?
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setAttending(true)}
                      className={`flex items-center justify-center gap-2 py-4 rounded-2xl border transition-all ${
                        attending === true
                          ? 'bg-[#F67280] text-white border-[#F67280] shadow-lg'
                          : 'bg-white/40 border-white/60 text-[#5D4037] hover:bg-white/60'
                      }`}
                    >
                      <Check className="h-4 w-4" /> Yes, can't wait!
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending(false)}
                      className={`flex items-center justify-center gap-2 py-4 rounded-2xl border transition-all ${
                        attending === false
                          ? 'bg-[#8D6E63] text-white border-[#8D6E63] shadow-lg'
                          : 'bg-white/40 border-white/60 text-[#5D4037] hover:bg-white/60'
                      }`}
                    >
                      <X className="h-4 w-4" /> Sorry, can't make it
                    </button>
                  </div>
                </div>

                {attending && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-8 overflow-hidden"
                  >
                    {/* Meal Preference */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D4037] flex items-center gap-2">
                        <Utensils className="h-3 w-3" /> Meal Preference
                      </label>
                      <select
                        value={meal}
                        onChange={(e) => setMeal(e.target.value)}
                        className="w-full bg-white/50 border border-white/60 rounded-2xl px-6 py-4 outline-none focus:bg-white/80 transition-all text-[#5D4037] appearance-none"
                      >
                        <option value="">Please select an option</option>
                        <option value="Standard">Standard Menu</option>
                        <option value="Vegetarian">Vegetarian Menu</option>
                        <option value="Vegan">Vegan Menu</option>
                      </select>
                    </div>

                    {/* Dietary Restrictions */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D4037] flex items-center gap-2">
                        <Info className="h-3 w-3" /> Dietary Restrictions (Optional)
                      </label>
                      <textarea
                        placeholder="Let us know..."
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        className="w-full bg-white/50 border border-white/60 rounded-2xl px-6 py-4 outline-none focus:bg-white/80 transition-all text-[#5D4037] h-24 resize-none"
                      />
                    </div>
                  </motion.div>
                )}

                {error && <p className="text-red-500 text-xs text-center">{error}</p>}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="w-full py-5 rounded-full bg-gradient-to-r from-[#F8B195] to-[#F67280] text-white font-bold uppercase tracking-[0.4em] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Submit RSVP'} <Send className="h-4 w-4" />
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-500 mb-6">
                  <Heart className="h-10 w-10 fill-current" />
                </div>
                <h3 className="font-serif text-3xl text-[#5D4037] mb-2">Thank You!</h3>
                <p className="text-[#8D6E63]">Your RSVP has been sent successfully. We can't wait to celebrate with you!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 text-center"
        >
          <Heart size={20} className="text-[#F67280] mx-auto mb-4 animate-pulse fill-current" />
          <p className="font-serif italic text-xl text-[#5D4037]">Can't wait to celebrate this special day with you!</p>
        </motion.div>
      </div>
    </section>
  );
}
