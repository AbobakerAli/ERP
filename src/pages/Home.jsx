import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from '@/lib/motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Factory,
  Microscope,
  PhoneCall,
  ShieldCheck,
  TimerReset,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import CapabilityImage from '@/components/brand/CapabilityImage';
import { SITE } from '@/lib/site';
import { createPageUrl } from '@/utils';
import { useNearViewport } from '@/hooks/use-near-viewport';

const PinModel = lazy(() => import('@/components/3d/PinModel'));

const heroStats = [
  { value: 'Since 1981', label: 'In Business' },
  { value: '45,000 sq ft', label: 'Production Space' },
  { value: '100+ Machines', label: 'In-House Capacity' },
  { value: 'ISO 9001:2015', label: 'Certified' },
];

const specHighlights = [
  { label: '.012" - 6.5"', sub: 'Grinding Diameter Range' },
  { label: '+/-.0001"', sub: 'Tolerance Capability' },
  { label: '4 uin Ra', sub: 'Surface Finish' },
  { label: "Up to 12'", sub: 'Length Capacity' },
  { label: 'M2 / M4 / D2 / H13', sub: 'Stocked Tool Steels' },
];

const serviceCards = [
  {
    title: 'Knockout Pins',
    desc: 'Standard and custom knockout pins for fastener and tooling programs.',
    page: 'KnockoutPins',
    stat: '1-2 Day Ship',
    visual: 'pins',
    imageKey: 'KO pin',
    imageAlt: 'Assorted knockout pins in multiple lengths',
    imagePosition: 'center top',
  },
  {
    title: 'Custom Punches',
    desc: 'Extrusion, piercing, and marking punches in the profiles and materials your print requires.',
    page: 'CustomPunches',
    stat: 'Wear-Life Options',
    visual: 'punch',
    imageKey: 'Etch',
    imageAlt: 'Custom machined punch with hex profile',
    imagePosition: 'center',
  },
  {
    title: 'Production Grinding',
    desc: 'Production, bar, and centerless grinding with tight tolerances and production-scale capacity.',
    page: 'ProductionGrinding',
    stat: '100+ Machines',
    visual: 'grinding',
    imageKey: 'grinding1',
    imageAlt: 'Ground shoulder bolts and machined components',
    imagePosition: 'center',
  },
];

const volumeFeatures = [
  'Single parts through high-volume production runs',
  '100+ grinding machines running extended-hour shifts',
  '45,000 sq. ft. dedicated manufacturing facility',
  'Rush turnaround options when capacity allows',
];

const whyItems = [
  {
    title: '+/-.0001" Tolerance Capability',
    desc: 'Verified in-house with optical comparators, laser micrometers, roundness testers, and profilometers.',
  },
  {
    title: 'Fast Turnaround Built for Your Schedule',
    desc: 'Standard KO pins ship fast and urgent grinding work is prioritized around your production window.',
  },
  {
    title: 'ISO 9001:2015 Certified',
    desc: 'A climate-controlled quality room and disciplined process control keep documentation audit-ready.',
  },
  {
    title: 'Full Traceability & Documentation',
    desc: 'Material certs, heat treat certs, and Certificates of Conformance are available with shipments.',
  },
];

const featuredCapabilities = [
  {
    title: 'Manufacturing',
    items: 'Knockout pins, custom punches, drill blanks, burr blanks, medical tooling',
    imageKey: 'KO pin',
    imageAlt: 'Precision knockout pin',
    imagePosition: 'center top',
  },
  {
    title: 'Grinding Services',
    items: 'Production grinding, centerless grinding, bar grinding, thread grinding, precision cutting',
    imageKey: 'centerless-grinding',
    imageAlt: 'Precision ground metal bars',
    imagePosition: 'center',
  },
  {
    title: 'Inspection & Quality',
    items: 'Surface finishes to 4 micro Ra, concentricity to .0001", CoC and traceability available',
    imageKey: 'medical-tooling',
    imageAlt: 'Coated precision tooling blank',
    imagePosition: 'center',
  },
];

const industryCards = [
  {
    name: 'Fastener Manufacturing',
    desc: 'KO pins, ejector pins, and precision blanks that survive demanding cycle counts and tight delivery windows.',
  },
  {
    name: 'Medical & Precision',
    desc: 'Surgical blanks and titanium components supported by traceability, inspection, and finish control.',
  },
  {
    name: 'Industrial Manufacturing',
    desc: 'Custom punches, ground rods, and production grinding for tooling, automation, aerospace, and defense work.',
  },
];

const industryTags = ['Fasteners', 'Aerospace', 'Automotive', 'Medical Devices', 'Defense', 'Tool and Die', 'Oil and Gas', 'Industrial Automation'];

const trustPillars = [
  {
    title: 'Built For Rush Jobs',
    desc: 'Fast quote follow-up and scheduling support for urgent production needs.',
    Icon: TimerReset,
  },
  {
    title: 'Certified Quality',
    desc: 'ISO-backed workflows with full inspection support where the part demands it.',
    Icon: ShieldCheck,
  },
  {
    title: 'Manufacturing Scale',
    desc: 'A large facility and broad machine count support scale-up planning with fewer supplier handoffs.',
    Icon: Factory,
  },
  {
    title: 'Inspection First',
    desc: 'Laser micrometers, roundness testers, and profilometers support critical jobs.',
    Icon: Microscope,
  },
];

function ServiceVisual({ type }) {
  if (type === 'punch') {
    return (
      <div className="relative h-full w-full">
        <div className="absolute left-1/2 top-5 h-16 w-5 -translate-x-1/2 rotate-45 rounded-full bg-[linear-gradient(90deg,#f4f0ea,#9ca3af_45%,#f8fafc)] shadow-[0_8px_24px_rgba(0,0,0,0.35)]" />
        <div className="absolute bottom-5 left-1/2 h-11 w-11 -translate-x-1/2 rotate-45 rounded-[0.7rem] border border-white/35 bg-[linear-gradient(135deg,#f8fafc,#7f8794)] shadow-[0_10px_30px_rgba(0,0,0,0.38)]" />
        <div className="absolute left-7 top-8 h-2 w-11 rotate-45 rounded-full bg-red-300/45 blur-[1px]" />
      </div>
    );
  }

  if (type === 'grinding') {
    return (
      <div className="relative h-full w-full">
        <div className="absolute left-5 top-5 h-14 w-14 rounded-full border-[10px] border-slate-300/90 bg-slate-700 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45),0_10px_28px_rgba(0,0,0,0.35)]" />
        <div className="absolute left-[2.35rem] top-[2.35rem] h-7 w-7 rounded-full bg-slate-950/80" />
        <div className="absolute bottom-7 left-9 h-3 w-16 -rotate-12 rounded-full bg-[linear-gradient(90deg,#f8fafc,#8b949e,#f8fafc)] shadow-[0_8px_20px_rgba(0,0,0,0.32)]" />
        <div className="absolute right-5 top-8 h-1.5 w-8 -rotate-12 rounded-full bg-red-300/55" />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div className="absolute left-7 top-4 h-20 w-3 rotate-45 rounded-full bg-[linear-gradient(90deg,#f8fafc,#8b949e_45%,#f8fafc)] shadow-[0_10px_24px_rgba(0,0,0,0.34)]" />
      <div className="absolute left-11 top-5 h-20 w-3 rotate-45 rounded-full bg-[linear-gradient(90deg,#f3f4f6,#747b86_48%,#ffffff)] shadow-[0_10px_24px_rgba(0,0,0,0.32)]" />
      <div className="absolute left-5 top-9 h-20 w-3 rotate-45 rounded-full bg-[linear-gradient(90deg,#ffffff,#9ca3af_46%,#e5e7eb)] shadow-[0_10px_24px_rgba(0,0,0,0.32)]" />
      <div className="absolute right-5 top-7 h-2 w-9 rotate-45 rounded-full bg-red-300/55 blur-[1px]" />
    </div>
  );
}

export default function Home() {
  const [modelRef, showModel] = useNearViewport('400px');

  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="brand-page">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(155,11,16,0.18),transparent_30%),linear-gradient(135deg,#171717_0%,#120708_45%,#171717_100%)] px-0 pb-16 pt-28 lg:pt-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[#9b0b10]/12 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-[#2a0305]/60 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="brand-chip mb-8">ISO 9001:2015 Certified | Rockford, IL | Est. 1981</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl leading-[1.02] tracking-tight text-white md:text-6xl"
            >
              <span className="brand-wordmark mb-5 block text-sm text-white/70 md:text-base">Ever Ready Precision Manufacturing</span>
              Precision Grinding &amp;
              <span className="block bg-gradient-to-r from-[#d46d71] via-[#c22027] to-[#f0d6d7] bg-clip-text font-semibold text-transparent">
                Custom Pins
              </span>
              <span className="mt-3 block text-3xl font-light text-slate-300 md:text-4xl">to +/-.0001&quot; Tolerance</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-300"
            >
              Precision manufacturing for knockout pins, drill blanks, custom punches, production grinding, centerless grinding, and medical tooling.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex flex-col gap-4 sm:flex-row"
            >
              <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-[#9b0b10] to-[#2a0305] px-8 py-6 text-white shadow-lg shadow-[#9b0b10]/25 transition-all duration-300 hover:from-[#b30d13] hover:to-[#171717]">
                <Link to={createPageUrl('Contact')}>
                  Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-white/15 bg-white/5 px-8 py-6 text-slate-100 hover:bg-white/10 hover:text-white">
                <Link to={createPageUrl('Services')}>
                  Our Services
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-16 grid grid-cols-2 gap-4"
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="brand-panel rounded-3xl p-5">
                  <div className="text-xl font-semibold text-white">{stat.value}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-slate-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden lg:block"
          >
            <div ref={modelRef} className="brand-model-stage relative h-[560px] overflow-hidden rounded-[2rem]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(155,11,16,0.18),transparent_28%)] pointer-events-none" />
              <div className="absolute inset-6 rounded-[1.7rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.02))]" />
              <div className="absolute left-6 right-6 top-5 z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="brand-wordmark text-xs text-white/70">Ever Ready</span>
                  <p className="mt-2 text-xs uppercase tracking-[0.28em] text-white/40">Knockout Pin Preview</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#ffe1e2]">
                  Interactive
                </span>
              </div>

              <div className="absolute inset-x-6 bottom-6 z-10 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/20 bg-black/18 px-4 py-3 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/65">Material Range</p>
                  <p className="mt-2 text-sm font-semibold text-white">M2, M4, D2, H13</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-black/18 px-4 py-3 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/65">Rush Capacity</p>
                  <p className="mt-2 text-sm font-semibold text-white">Expedite Options</p>
                </div>
              </div>

              {showModel ? (
                <Suspense fallback={<div className="flex h-full items-center justify-center text-sm uppercase tracking-[0.28em] text-white/40">Loading 3D preview</div>}>
                  <PinModel frame="hero" color="#d6d1cd" height={3.5} radius={0.18} label="Knockout Pin - KO Series" />
                </Suspense>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="relative h-72 w-44 rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.04))] shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
                    <div className="absolute left-1/2 top-[-18px] h-10 w-28 -translate-x-1/2 rounded-full border border-white/15 bg-[linear-gradient(180deg,#d7d1cc,#8d8884)]" />
                    <div className="absolute bottom-[-22px] left-1/2 h-16 w-10 -translate-x-1/2 rounded-b-full bg-[linear-gradient(180deg,#8d8884,#d7d1cc)]" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="cursor-pointer text-slate-500 transition-colors hover:text-slate-300"
            onClick={scrollDown}
          >
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </motion.div>
      </section>

      <section className="brand-section-soft bg-[linear-gradient(90deg,rgba(42,3,5,0.85),rgba(23,23,23,0.95),rgba(42,3,5,0.85))] py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center md:gap-16">
            {specHighlights.map((item) => (
              <div key={item.label}>
                <div className="text-lg font-semibold text-white">{item.label}</div>
                <div className="mt-0.5 text-xs uppercase tracking-wider text-slate-400">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-section py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">What We Do</span>
              <h2 className="mt-4 text-4xl font-light tracking-tight text-white md:text-5xl">
                Core <span className="font-semibold">Services</span>
              </h2>
            </motion.div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {serviceCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="brand-panel group relative overflow-hidden rounded-3xl"
              >
                <div className="relative h-48 overflow-hidden border-b border-white/5 bg-[radial-gradient(circle_at_top_left,rgba(155,11,16,0.35),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
                  <div className="absolute left-8 top-8 h-24 w-24 overflow-hidden rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.18),rgba(15,23,42,0.45)_42%,rgba(0,0,0,0.3))] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_40px_rgba(0,0,0,0.24)]">
                    <ServiceVisual type={card.visual} />
                  </div>
                  <div className="absolute bottom-8 right-8 text-right">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Service Snapshot</p>
                    <p className="brand-wordmark mt-2 text-sm text-white/80">{card.stat}</p>
                  </div>
                  <div className="absolute inset-x-8 bottom-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
                <div className="bg-[linear-gradient(180deg,rgba(42,3,5,0.58),rgba(18,18,18,0.9))] p-8">
                  <h3 className="mb-3 text-xl font-semibold text-white">{card.title}</h3>
                  <CapabilityImage
                    imageKey={card.imageKey}
                    alt={card.imageAlt}
                    className="mb-5"
                    iconClassName="h-6 w-6"
                    labelClassName="text-[10px]"
                    objectPosition={card.imagePosition}
                  />
                  <p className="mb-6 text-sm leading-relaxed text-slate-400">{card.desc}</p>
                  <Button asChild variant="ghost" className="h-auto p-0 text-red-400 hover:bg-red-500/10 hover:text-red-300">
                    <Link to={createPageUrl(card.page)}>
                      Learn More <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[linear-gradient(90deg,#6f080c_0%,#9b0b10_50%,#6f080c_100%)] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 lg:flex-row lg:px-8">
          <div>
            <p className="text-xl font-semibold text-white">Fast quotes. Reliable delivery. Built around your production schedule.</p>
            <p className="mt-1 text-sm text-red-100">Upload your drawing and our team can follow up as quickly as possible.</p>
          </div>
          <Button asChild className="rounded-full bg-white px-8 py-5 text-base font-bold text-red-700 shadow-lg hover:bg-red-50">
            <Link to={createPageUrl('Contact')} className="shrink-0">
              Upload Drawing &amp; Get a Quote <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="brand-section py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">Built for Volume</span>
              <h2 className="mt-4 text-4xl font-light tracking-tight text-white md:text-5xl">
                Scale &amp; <span className="font-semibold">Capacity</span>
              </h2>
              <p className="mt-6 leading-relaxed text-slate-400">
                From a single prototype to larger production programs, the facility is built to support a wide range of scale and precision requirements.
              </p>
              <div className="mt-8 space-y-3">
                {volumeFeatures.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-red-500/20">
                      <div className="h-1.5 w-1.5 rounded-full bg-red-400" />
                    </div>
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-4">
              <div className="brand-panel col-span-2 rounded-3xl p-8">
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Facility Overview</p>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {heroStats.slice(1).map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                      <p className="text-lg font-semibold text-white">{stat.value}</p>
                      <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {trustPillars.map(({ title, desc, Icon }) => (
                <div key={title} className="brand-panel rounded-3xl p-6">
                  <Icon className="h-5 w-5 text-[#d46d71]" />
                  <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="brand-section-soft py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">Speed + Precision + Quality</span>
              <h2 className="mt-4 text-4xl font-light tracking-tight text-white md:text-5xl">
                Why <span className="font-semibold">Ever Ready?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-slate-400">Tight tolerances, serious capacity, and fast turnaround so production does not wait.</p>
            </motion.div>
          </div>
          <div className="mb-10 grid gap-4 md:grid-cols-2">
            {whyItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="brand-panel flex gap-4 rounded-2xl p-6 transition-colors hover:border-red-500/30"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-500/20 to-red-700/20">
                  <div className="h-2 w-2 rounded-full bg-red-400" />
                </div>
                <div>
                  <h4 className="mb-1 font-semibold text-white">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-section py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">Featured Capabilities</span>
              <h2 className="mt-4 text-4xl font-light text-white">What We <span className="font-semibold">Do</span></h2>
            </motion.div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredCapabilities.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="brand-panel flex flex-col gap-4 rounded-2xl p-7 transition-colors hover:border-red-500/30"
              >
                <div className="inline-block rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-400">
                  {study.title}
                </div>
                <CapabilityImage
                  imageKey={study.imageKey}
                  alt={study.imageAlt}
                  iconClassName="h-6 w-6"
                  labelClassName="text-[10px]"
                  objectPosition={study.imagePosition}
                />
                <p className="text-sm leading-relaxed text-slate-300">{study.items}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-section-soft py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">Who We Serve</span>
              <h2 className="mt-4 text-4xl font-light text-white">Industries <span className="font-semibold">Served</span></h2>
            </motion.div>
          </div>
          <div className="mb-10 grid gap-6 md:grid-cols-3">
            {industryCards.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="brand-panel rounded-2xl p-6"
              >
                <h4 className="mb-2 font-semibold text-white">{industry.name}</h4>
                <p className="text-sm leading-relaxed text-slate-400">{industry.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-wrap justify-center gap-2">
            {industryTags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-400 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="brand-section bg-[linear-gradient(135deg,rgba(21,21,21,0.96),rgba(42,3,5,0.72),rgba(16,16,16,0.98))] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">Start Today</span>
              <h2 className="mt-4 text-4xl font-light tracking-tight text-white md:text-5xl">
                Request a <span className="font-semibold">Quote</span>
              </h2>
              <p className="mt-6 leading-relaxed text-slate-400">
                Send a print, specs, or a rough description and the team can respond with pricing and lead time guidance.
              </p>
              <div className="mt-8 space-y-3">
                {[
                  'ISO 9001:2015 certified quality system',
                  'Tolerance capability to +/-.0001" verified in-house',
                  'Low-volume through high-volume production support',
                  'CoC and material certs available',
                  'Worldwide shipping support',
                ].map((text) => (
                  <div key={text} className="flex items-center gap-3">
                    <svg className="h-4 w-4 shrink-0 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-slate-300">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 text-white transition-colors hover:text-red-400">
                  <PhoneCall className="h-4 w-4 text-red-400" />
                  <span className="text-sm font-medium">{SITE.phone}</span>
                </a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-white transition-colors hover:text-red-400">
                  <svg className="h-4 w-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-medium">{SITE.email}</span>
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-col gap-4">
              <Link to={createPageUrl('Contact')}>
                <div className="group cursor-pointer rounded-3xl border border-red-500/30 bg-gradient-to-br from-red-600 to-red-900 p-8 shadow-2xl shadow-red-500/20 transition-all duration-300 hover:from-red-500 hover:to-red-800">
                  <h3 className="mb-2 text-2xl font-bold text-white">Request a Fast Quote</h3>
                  <p className="mb-6 text-sm text-red-100">Upload your drawing, print, or specs for fast quote follow-up.</p>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-red-700 transition-colors group-hover:bg-red-50">
                    Open RFQ Form <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
              <a href={SITE.lineCardUrl} target="_blank" rel="noopener noreferrer">
                <div className="brand-panel flex items-center gap-4 rounded-2xl p-6 transition-colors hover:border-red-500/30">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-black/25">
                    <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Download Our Line Card</div>
                    <div className="mt-0.5 text-xs text-slate-400">Full capabilities, materials, and specs PDF</div>
                  </div>
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
