import React from 'react';
import { Upload, Sparkles, Eye, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../lib/motion';

export const ProcessTimeline: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Send Your Property',
      desc: 'Agent submits property details and authorized photos/assets via our secure intake form.',
      icon: Upload,
    },
    {
      num: '02',
      title: 'We Build The Story',
      desc: 'Our video production team creates cinematic movement, transitions, lighting, music, and agent branding.',
      icon: Sparkles,
    },
    {
      num: '03',
      title: 'Review',
      desc: 'Agent reviews the draft video and requests any adjustments or minor revisions.',
      icon: Eye,
    },
    {
      num: '04',
      title: 'Go Live',
      desc: 'Final videos are delivered in vertical (9:16) and widescreen (16:9) ready for Instagram, TikTok, and MLS.',
      icon: Rocket,
    },
  ];

  return (
    <section id="process" className="py-24 bg-ivory-50 dark:bg-obsidian-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            Streamlined Production Workflow
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            From Photos To Video In 4 Simple Steps.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            No scheduling camera crews or staging shoots required. Turn existing photography into video marketing fast.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 relative"
        >
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={fadeInUp}
                className="relative bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-gold-500/50 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl font-bold text-gold-500">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-obsidian-950 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/60 text-[10px] uppercase font-bold tracking-widest text-zinc-400">
                  Step {idx + 1} of 4
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
