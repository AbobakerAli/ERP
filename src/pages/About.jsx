import React from 'react';
import { motion } from '@/lib/motion';
import { Award, Factory, Globe, Shield, Users, Zap } from 'lucide-react';

const stats = [
  { icon: Globe, value: 'Since 1981', label: 'In Business' },
  { icon: Zap, value: '1-2 Days', label: 'Typical Ship Time' },
  { icon: Shield, value: 'ISO 9001:2015', label: 'Certified' },
  { icon: Factory, value: '45,000 sq ft', label: 'Production Space' },
];

const values = [
  'Quick-turn, express-ship delivery worldwide',
  'ISO 9001:2015 certified quality management',
  'Over 100 machines in-house for large capacity',
  'Certificates of Conformance available with shipments',
  'Full material and process traceability from raw stock to finished part',
  'Tolerances to +/-.0001" and finishes to 4 micro Ra',
];

const highlights = [
  {
    icon: Award,
    title: 'Quality First',
    description: 'Advanced inspection equipment supports production at every stage, not just at final check.',
  },
  {
    icon: Users,
    title: 'Experienced Staff',
    description: 'Skilled floor staff and process knowledge built through decades of precision manufacturing.',
  },
  {
    icon: Factory,
    title: 'Continuous Improvement',
    description: 'Ongoing investment in technology, quality systems, and manufacturing capability.',
  },
];

export default function AboutPage() {
  return (
    <div className="brand-page pt-24">
      <div className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute right-1/3 top-0 h-96 w-96 rounded-full bg-[#9b0b10]/12 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="brand-chip mb-6">About Ever Ready</span>
            <h1 className="text-5xl font-light tracking-tight text-white md:text-7xl">
              Ever Ready
              <br />
              <span className="bg-gradient-to-r from-[#d46d71] to-[#f0d6d7] bg-clip-text font-semibold text-transparent">
                Grinding &amp; Pin Mfg.
              </span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-36 lg:px-8">
        <div className="brand-section grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="brand-panel rounded-3xl p-8 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-red-700/20">
                <stat.icon className="h-6 w-6 text-red-400" />
              </div>
              <div className="text-2xl font-semibold text-white">{stat.value}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="brand-section-soft grid items-start gap-20 rounded-[2.5rem] px-6 md:px-8 lg:grid-cols-2 lg:gap-28 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-6 text-lg font-light leading-relaxed text-slate-300">
              Ever Ready Grinding &amp; Pin Mfg. manufactures knockout pins, drill blanks, custom punches, precision bars, and grinding services for fastener, medical, aerospace, and industrial customers.
            </p>
            <p className="mb-6 leading-relaxed text-slate-400">
              We are ISO 9001:2015 certified with 45,000 sq. ft. of production space, over 100 machines in-house, and inspection systems built to support tight-tolerance work.
            </p>
            <div className="space-y-4">
              {values.map((value, index) => (
                <motion.div
                  key={value}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="text-slate-300">{value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="brand-panel rounded-[2rem] p-8">
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Manufacturing Focus</p>
              <p className="brand-wordmark mt-5 text-2xl text-white">Ever Ready</p>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                Built around repeatable precision, quick-turn responsiveness, and long-term customer programs across tooling,
                fastener, medical, aerospace, and industrial manufacturing.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/8 bg-black/20 p-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Quality</p>
                  <p className="mt-3 font-semibold text-white">ISO 9001:2015</p>
                </div>
                <div className="rounded-3xl border border-white/8 bg-black/20 p-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Capacity</p>
                  <p className="mt-3 font-semibold text-white">100+ Machines</p>
                </div>
                <div className="rounded-3xl border border-white/8 bg-black/20 p-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Facility</p>
                  <p className="mt-3 font-semibold text-white">45,000 sq ft</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="brand-panel flex items-start gap-4 rounded-3xl p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/20 to-red-700/20">
                    <item.icon className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
