'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Users, Utensils, MessageSquare, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { submitToGoogleSheets } from '@/lib/googleSheets';
import Image from 'next/image';

export default function RSVPSection() {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const [name, setName] = useState('');
  const [isAttending, setIsAttending] = useState<boolean | null>(null);
  const [guests, setGuests] = useState('1');
  const [dietary, setDietary] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isAttending === null) {
      setError('Please select if you will be attending.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await submitToGoogleSheets({
        formType: 'rsvp',
        name: name.trim(),
        guests: isAttending ? guests : '0',
        dietary: isAttending ? (dietary.trim() || 'None') : 'N/A',
        message: `${isAttending ? 'Accepted' : 'Declined'} - ${message.trim()}`,
      });

      setSubmitted(true);
      // Reset form
      setName('');
      setIsAttending(null);
      setGuests('1');
      setDietary('');
      setMessage('');
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try submitting again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={ref}
      id="rsvp"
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
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />
      </div>
      {/* Decorative Ornaments */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full border border-[#F8B195]/15"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-28 -top-28 h-96 w-96 rounded-full border border-[#F67280]/10"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-12"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F67280]/20 bg-white/60 px-5 py-2 shadow-sm backdrop-blur-md">
            <Heart className="h-4 w-4 text-[#F67280]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5D4037]/80">
              Kindly Respond
            </span>
          </div>

          <h2 className="font-serif text-5xl md:text-6xl text-[#5D4037] tracking-wide uppercase">
            RSVP
          </h2>
          <p className="mt-4 text-sm text-[#8D6E63] tracking-widest uppercase">
            Please respond by June 15, 2026
          </p>
        </motion.div>

        {/* RSVP Card Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-[#F8B195]/30 bg-white/70 p-8 shadow-2xl backdrop-blur-xl md:p-12"
        >
          <div className="absolute inset-4 rounded-[1.6rem] border border-[#F67280]/10 pointer-events-none" />

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="rsvp-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Name field */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-14 px-5 rounded-2xl border border-[#F8B195]/30 bg-white/60 text-[#5D4037] placeholder-[#8D6E63]/40 outline-none transition-all focus:border-[#F67280] focus:bg-white focus:shadow-md"
                  />
                </div>

                {/* Attendance selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-3">
                    Will you be attending?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAttending(true);
                        setError('');
                      }}
                      className={`h-14 rounded-2xl border flex items-center justify-center font-medium tracking-wider transition-all duration-300 ${
                        isAttending === true
                          ? 'bg-[#F67280] border-[#F67280] text-white shadow-lg'
                          : 'border-[#F8B195]/30 bg-white/40 text-[#5D4037] hover:bg-white/70'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAttending(false);
                        setError('');
                      }}
                      className={`h-14 rounded-2xl border flex items-center justify-center font-medium tracking-wider transition-all duration-300 ${
                        isAttending === false
                          ? 'bg-[#8D6E63] border-[#8D6E63] text-white shadow-lg'
                          : 'border-[#F8B195]/30 bg-white/40 text-[#5D4037] hover:bg-white/70'
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {/* Conditional Fields if attending */}
                <AnimatePresence>
                  {isAttending === true && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 overflow-hidden"
                    >
                      {/* Number of Guests */}
                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-2">
                          <Users className="h-4 w-4 text-[#F67280]" />
                          Number of Guests
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full h-14 px-5 rounded-2xl border border-[#F8B195]/30 bg-white/60 text-[#5D4037] outline-none transition-all focus:border-[#F67280] focus:bg-white focus:shadow-md"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="5+">5+ Guests</option>
                        </select>
                      </div>

                      {/* Dietary Restrictions */}
                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-2">
                          <Utensils className="h-4 w-4 text-[#F67280]" />
                          Dietary Restrictions
                        </label>
                        <input
                          type="text"
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          placeholder="e.g. Vegetarian, Vegan, Gluten Free, None"
                          className="w-full h-14 px-5 rounded-2xl border border-[#F8B195]/30 bg-white/60 text-[#5D4037] placeholder-[#8D6E63]/40 outline-none transition-all focus:border-[#F67280] focus:bg-white focus:shadow-md"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Optional Message */}
                <div>
                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-2">
                    <MessageSquare className="h-4 w-4 text-[#F67280]" />
                    {isAttending === false ? 'A Note for the Couple' : 'Wishes or Notes'}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Leave a message or warm wishes..."
                    className="w-full p-5 rounded-2xl border border-[#F8B195]/30 bg-white/60 text-[#5D4037] placeholder-[#8D6E63]/40 outline-none transition-all resize-none focus:border-[#F67280] focus:bg-white focus:shadow-md"
                  />
                </div>

                {/* Error Box */}
                {error && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 text-red-700 text-sm">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full bg-gradient-to-r from-[#F8B195] to-[#F67280] text-white font-bold uppercase tracking-[0.25em] shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-75 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit RSVP'}</span>
                  <Send className="h-4 w-4" />
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="rsvp-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-6 flex flex-col items-center"
              >
                <div className="relative mb-6">
                  <div className="h-20 w-20 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
                    <CheckCircle className="h-10 w-10 text-emerald-500" />
                  </div>
                  <Sparkles className="absolute -right-2 -top-2 h-6 w-6 text-[#F8B195] animate-pulse" />
                </div>

                <h3 className="font-serif text-3xl text-[#5D4037] mb-3">
                  Thank You!
                </h3>
                <p className="text-[#8D6E63] max-w-md leading-relaxed">
                  Your response has been received. We are so excited to celebrate our special day with you!
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-xs font-semibold uppercase tracking-wider text-[#F67280] hover:text-[#5D4037] transition-colors"
                >
                  Edit Response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
