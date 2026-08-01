import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What do you need from me to create a video?',
      a: 'All we need are your high-resolution property photography files, property address, key highlight features, and your agent logo/headshot branding assets. You submit everything directly through our secure intake form.',
    },
    {
      q: 'Can you work with my existing property photos?',
      a: 'Yes! That is our core studio specialty. We take authorized property photography provided by agents or photographers and transform them into motion-infused cinematic video reels using camera pans, zoom curves, ambient depth, and sound design.',
    },
    {
      q: 'Do I need professional DSLR photography?',
      a: 'While professional DSLR or mirrorless property photography yields the highest luxury results, we can also work with well-lit high-quality smartphone photography as long as resolution is sharp.',
    },
    {
      q: 'How long is the final video reel?',
      a: 'Our standard property video reels run between 35 to 60 seconds, which is optimized to achieve maximum completion rates on social media reels and real estate listing portals.',
    },
    {
      q: 'Can you add my personal logo and contact information?',
      a: 'Absolutely. Every video includes a custom intro and outro slate with your headshot, brokerage logo, phone number, email, and social media handles tailored for MLS compliance.',
    },
    {
      q: 'What real estate platforms are supported?',
      a: 'Every package includes video exports formatted in 9:16 vertical (Instagram Reels, TikTok, YouTube Shorts) and 16:9 widescreen (YouTube, Zillow, Redfin, Realtor.com, MLS).',
    },
    {
      q: 'How quickly can you deliver final video reels?',
      a: 'Standard production delivery is within 48 hours from asset submission. Priority rush 24-hour turnaround is also available.',
    },
    {
      q: 'Do you offer monthly production retainers?',
      a: 'Yes, we offer multi-listing retainers designed specifically for active listing agents, top-producing teams, and real estate brokerages.',
    },
    {
      q: 'Can you create videos for multiple property listings?',
      a: 'Yes! You can request single property video packages or enroll in a monthly brokerage retainer for volume discounts.',
    },
    {
      q: 'How do video revisions work?',
      a: 'Every property video suite includes full complimentary revision rounds for audio adjustments, text overlay edits, or clip order modifications.',
    },
  ];

  return (
    <section className="py-24 bg-pearl-100/50 dark:bg-obsidian-900/50 border-t border-zinc-200 dark:border-gold-500/20 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400 flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            Everything You Need To Know.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-pearl-50 dark:bg-obsidian-900 border border-zinc-200 dark:border-gold-500/20 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif text-lg font-bold text-zinc-900 dark:text-white">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed border-t border-zinc-200/50 dark:border-zinc-800/50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
