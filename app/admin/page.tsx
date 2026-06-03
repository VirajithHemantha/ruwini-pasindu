'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, Copy, Check, Trash, Plus, Sparkles, User, History, ArrowLeft } from 'lucide-react';
import NextLink from 'next/link';

interface GeneratedLink {
  id: string;
  prefix: string;
  name: string;
  fullName: string;
  url: string;
  timestamp: string;
}

export default function AdminPage() {
  const [prefix, setPrefix] = useState('Mr. & Mrs.');
  const [name, setName] = useState('');
  const [links, setLinks] = useState<GeneratedLink[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load links from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('wedding_guest_links');
    if (saved) {
      try {
        setLinks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse links from localStorage', e);
      }
    }
  }, []);

  // Save links to localStorage when state changes
  const saveLinks = (updatedLinks: GeneratedLink[]) => {
    setLinks(updatedLinks);
    localStorage.setItem('wedding_guest_links', JSON.stringify(updatedLinks));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const formattedName = name.trim();
    const prefixString = prefix === 'None' ? '' : prefix;
    const fullName = prefixString ? `${prefixString} ${formattedName}` : formattedName;

    // Generate dynamic URL using window.location.origin
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const generatedUrl = `${origin}/?g=${encodeURIComponent(fullName)}`;

    const newLink: GeneratedLink = {
      id: Date.now().toString(),
      prefix,
      name: formattedName,
      fullName,
      url: generatedUrl,
      timestamp: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newLink, ...links];
    saveLinks(updated);
    setName('');
  };

  const handleCopy = (id: string, url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleDelete = (id: string) => {
    const updated = links.filter((link) => link.id !== id);
    saveLinks(updated);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#FFF8F0] to-[#FDF0E0] text-[#5D4037] px-4 py-12 sm:px-6 lg:px-8">
      {/* Decorative Blur Blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-20 h-[30rem] w-[30rem] rounded-full bg-[#F8B195]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-[30rem] w-[30rem] rounded-full bg-[#F67280]/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl space-y-10">
        {/* Navigation / Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#5D4037]/10 pb-6">
          <div className="flex items-center gap-3">
            <NextLink
              href="/"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 border border-[#F8B195]/20 text-[#5D4037] hover:bg-white hover:text-[#F67280] shadow-sm transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
            </NextLink>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8D6E63]">Wedding Admin Dashboard</span>
              <h1 className="font-serif text-3xl font-light text-[#5D4037]">Link Generator</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#F67280]/20 bg-white/60 px-4 py-2 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#F67280] animate-pulse" />
            <span className="text-xs font-semibold text-[#8D6E63]">Ruwini & Pasindu</span>
          </div>
        </div>

        {/* Generator Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-[#F8B195]/30 bg-white/80 p-8 sm:p-10 shadow-xl backdrop-blur-md"
        >
          <div className="absolute inset-4 rounded-[1.8rem] border border-[#F67280]/10 pointer-events-none" />

          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0EE] text-[#F67280] shadow-sm">
                <Link className="h-5 w-5" />
              </span>
              <h2 className="font-serif text-2xl font-light text-[#5D4037]">Create Invitation Link</h2>
            </div>

            <form onSubmit={handleGenerate} className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              {/* Prefix Selector */}
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-2">
                  Select Prefix
                </label>
                <select
                  value={prefix}
                  onChange={(e) => setPrefix(e.target.value)}
                  className="w-full h-14 px-4 rounded-2xl border border-[#F8B195]/30 bg-white/70 text-[#5D4037] outline-none focus:border-[#F67280] focus:bg-white focus:shadow-md transition-all appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235D4037' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 16px center',
                    backgroundSize: '16px',
                  }}
                >
                  <option value="Mr. & Mrs.">Mr. & Mrs.</option>
                  <option value="Mr.">Mr.</option>
                  <option value="Mrs.">Mrs.</option>
                  <option value="Miss">Miss</option>
                  <option value="Dr.">Dr.</option>
                  <option value="Family">Family</option>
                  <option value="None">None (Direct Name)</option>
                </select>
              </div>

              {/* Guest Name input */}
              <div className="sm:col-span-5">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#5D4037] mb-2">
                  <User className="h-3.5 w-3.5 text-[#F67280]" />
                  Guest Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full h-14 px-5 rounded-2xl border border-[#F8B195]/30 bg-white/70 text-[#5D4037] placeholder-[#8D6E63]/40 outline-none focus:border-[#F67280] focus:bg-white focus:shadow-md transition-all"
                />
              </div>

              {/* Generate button */}
              <div className="sm:col-span-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#F8B195] to-[#F67280] text-white font-bold uppercase tracking-[0.18em] shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="h-5 w-5" />
                  <span>Generate</span>
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Recently Generated Links Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#8D6E63] pl-2">
            <History className="h-4 w-4 text-[#F67280]" />
            <span>Recently Generated Links</span>
          </div>

          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {links.length > 0 ? (
                links.map((link) => (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="group relative overflow-hidden rounded-2xl border border-[#F8B195]/20 bg-white/60 p-5 sm:p-6 shadow-sm hover:shadow-md backdrop-blur-sm transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Guest Info */}
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-[#5D4037] text-lg truncate">
                            {link.fullName}
                          </h3>
                        </div>
                        <p className="text-xs text-[#8D6E63] truncate select-all bg-black/5 px-3 py-1.5 rounded-lg border border-[#5D4037]/5 font-mono max-w-full">
                          {link.url}
                        </p>
                        <p className="text-[10px] font-bold text-[#8D6E63]/60 uppercase tracking-widest pt-1">
                          {link.timestamp}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                        {/* Copy button */}
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCopy(link.id, link.url)}
                          className={`flex items-center gap-2 px-5 py-3.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm cursor-pointer ${
                            copiedId === link.id
                              ? 'bg-emerald-500 border-emerald-500 text-white shadow-emerald-200'
                              : 'bg-white border-[#F8B195]/30 text-[#5D4037] hover:bg-white hover:text-[#F67280]'
                          }`}
                        >
                          {copiedId === link.id ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span>Copy</span>
                            </>
                          )}
                        </motion.button>

                        {/* Delete button */}
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDelete(link.id)}
                          className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-600 hover:bg-red-100 shadow-sm transition-colors cursor-pointer"
                          title="Delete Link"
                        >
                          <Trash className="h-5 w-5" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16 rounded-[2.5rem] border border-[#F8B195]/20 bg-white/40 backdrop-blur-sm">
                  <p className="text-[#8D6E63] italic">No links generated yet. Generate your first wedding invitation link above!</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
