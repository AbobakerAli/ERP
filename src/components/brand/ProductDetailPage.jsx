import React from 'react';
import { motion } from '@/lib/motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CapabilityImage from '@/components/brand/CapabilityImage';
import { createPageUrl } from '@/utils';
import { SITE } from '@/lib/site';

export default function ProductDetailPage({
  eyebrow = 'Capabilities',
  title,
  accent,
  subtitle,
  intro = [],
  featuresTitle = 'Features',
  features = [],
  imageKey,
  imageAlt,
  imagePosition,
  statLabel = 'Lead Time',
  statValue,
  processLabel = 'Use Case',
  processValue,
  backPage = 'Capabilities',
}) {
  return (
    <div className="brand-page pt-24">
      <div className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[#9b0b10]/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#2a0305]/60 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            to={createPageUrl(backPage)}
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-red-400"
          >
            <ArrowLeft className="h-4 w-4" /> Back to {backPage}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="brand-chip mb-6">{eyebrow}</span>
            <h1 className="text-5xl font-light tracking-tight text-white md:text-7xl">
              {title}{' '}
              <span className="bg-gradient-to-r from-[#d46d71] to-[#f0d6d7] bg-clip-text font-semibold text-transparent">
                {accent}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">{subtitle}</p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-36 lg:px-8">
        <div className="brand-section-soft grid items-start gap-18 rounded-[2.5rem] px-6 py-10 md:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="brand-panel rounded-[2rem] p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Program Snapshot</p>
                  <p className="brand-wordmark mt-3 text-sm text-white/80">{accent}</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#d46d71]">
                  Ever Ready
                </div>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">{statLabel}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{statValue}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/40">{processLabel}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{processValue}</p>
                </div>
              </div>
              <div className="mt-8 rounded-[1.75rem] border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(155,11,16,0.3),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {features.slice(0, 4).map((feature) => (
                    <div key={feature} className="rounded-2xl border border-white/6 bg-white/[0.03] p-4">
                      <p className="text-sm leading-relaxed text-slate-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="space-y-5">
              {intro.slice(0, 2).map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">{featuresTitle}</h3>
              <CapabilityImage
                imageKey={imageKey}
                alt={imageAlt || `${title} ${accent}`}
                className="mb-5 min-h-36"
                objectPosition={imagePosition}
              />
              <div className="grid gap-3">
                {features.slice(0, 6).map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-red-400" />
                    <span className="text-sm text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="brand-panel rounded-3xl p-6">
              <h4 className="font-semibold text-white">Get a Quote</h4>
              <p className="mt-2 text-sm text-slate-400">
                Share your print, tolerance requirements, quantity, and target lead time for fast quote follow-up.
              </p>
              <div className="mt-5 flex flex-col gap-2 text-sm text-slate-400">
                <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 transition-colors hover:text-red-400">
                  <Phone className="h-4 w-4" /> {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition-colors hover:text-red-400">
                  <Mail className="h-4 w-4" /> {SITE.email}
                </a>
              </div>
              <Button asChild className="mt-5 w-full rounded-xl bg-gradient-to-r from-red-600 to-black text-white shadow-lg shadow-red-500/25 hover:from-red-500 hover:to-red-900">
                <Link to={createPageUrl('Contact')}>
                  Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
