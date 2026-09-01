import React, { Suspense, lazy } from 'react';
import { motion } from '@/lib/motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CapabilityImage from '@/components/brand/CapabilityImage';
import { createPageUrl } from '@/utils';
import { Link } from 'react-router-dom';
import { useNearViewport } from '@/hooks/use-near-viewport';

const PinModel = lazy(() => import('@/components/3d/PinModel'));
const PunchModel = lazy(() => import('@/components/3d/PunchModel'));
const GrindingWheelModel = lazy(() => import('@/components/3d/GrindingWheelModel'));
const CenterlessSetupModel = lazy(() => import('@/components/3d/centerlessSetup'));

const services = [
  {
    id: 'ko-pins',
    title: 'Knockout Pins',
    subtitle: 'KO Pins for the Fastener Industry',
    description: 'Precision knockout pins for fastener and tooling programs with quick-turn options and controlled material selection.',
    features: ['Quick-turn options', 'Custom specifications', 'Standard & custom sizes', 'Wear-resistant materials'],
    stat: 'Fast Ship Options',
    ctaLabel: 'Get a Quote',
    imageKey: 'KO pin',
    imageAlt: 'Assorted knockout pins in multiple lengths',
    imagePosition: 'center top',
    Model: PinModel,
    modelProps: { color: '#d4d4d4', height: 3, radius: 0.15, label: 'Knockout Pin' },
  },
  {
    id: 'punches',
    title: 'Medical Tooling',
    subtitle: 'Stamping, Piercing & Forming',
    description: 'Custom punches built to print with specialty profiles, selected steels, and optional coating support.',
    features: ['Custom profiles', 'Tool steel options', 'Close-tolerance work', 'Various tip geometries'],
    stat: 'Made to Print',
    ctaLabel: 'Get a Quote',
    imageKey: 'Etch',
    imageAlt: 'Custom machined punch with hex profile',
    imagePosition: 'center',
    Model: PunchModel,
    modelProps: { color: '#b0b8c4' },
  },
  {
    id: 'grinding',
    title: 'Centerless Grinding Wheels',
    subtitle: 'Grinding Wheels for Sale',
    description: 'Industrial grinding wheels available for centerless and bar grinding applications, supplied for dependable finish, dimensional control, and production use.',
    features: ['Available to order', 'Centerless applications', 'Production-grade abrasive', 'Quote by specification'],
    stat: 'Now Selling',
    ctaLabel: 'Request Wheel Quote',
    imageKey: 'centerless-grinding',
    imageAlt: 'Precision ground metal bars',
    imagePosition: 'center',
    Model: GrindingWheelModel,
    modelProps: {},
  },
  {
    id: 'centerless-setup',
    title: 'Centerless Setup',
    subtitle: 'Grinding Wheel | Regulating Wheel | Work Rest',
    description: 'A closer look at the centerless grinding arrangement, showing the grinding wheel, regulating wheel, workpiece, and rest working together.',
    features: ['Animated wheel rotation', 'Workpiece positioning', 'Regulating wheel setup', 'Interactive inspection'],
    stat: 'Process View',
    ctaLabel: 'Get a Quote',
    imageKey: 'grinding1',
    imageAlt: 'Ground shoulder bolts and machined components',
    imagePosition: 'center',
    Model: CenterlessSetupModel,
    modelProps: {},
  },
];

export default function ServicesPage() {
  return (
    <div className="brand-page pt-24">
      <div className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[#9b0b10]/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#2a0305]/60 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="brand-chip mb-6">What We Offer</span>
            <h1 className="text-5xl font-light tracking-tight text-white md:text-7xl">
              Our <span className="bg-gradient-to-r from-[#d46d71] to-[#f0d6d7] bg-clip-text font-semibold text-transparent">Services</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-slate-400">
              A concise overview of the primary manufacturing and grinding services featured in your line card.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-36 px-6 pb-36 lg:px-8">
        {services.map((service, index) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function ServiceRow({ service, index }) {
  const [modelRef, showModel] = useNearViewport('350px');

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`brand-section-soft grid items-center gap-18 rounded-[2.5rem] px-6 py-10 md:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10 ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
    >
            <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
              <div ref={modelRef} className="brand-model-stage relative h-[420px] overflow-hidden rounded-[2rem]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(155,11,16,0.16),transparent_26%)] pointer-events-none" />
                <div className="absolute left-6 right-6 top-5 z-10 flex items-start justify-between gap-4">
                  <div>
                    <span className="brand-wordmark text-xs text-white/70">Ever Ready</span>
                    <p className="mt-2 text-xs uppercase tracking-[0.28em] text-white/40">{service.subtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/12 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#ffe1e2] shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
                    {service.stat}
                  </span>
                </div>
                {showModel ? (
                  <Suspense fallback={<div className="flex h-full items-center justify-center text-slate-500">Loading preview...</div>}>
                    <service.Model {...service.modelProps} />
                  </Suspense>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="h-40 w-40 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(255,255,255,0.18),rgba(255,255,255,0.03))]" />
                  </div>
                )}
              </div>
            </div>

            <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">{service.subtitle}</span>
                <h2 className="mt-3 text-4xl font-light tracking-tight text-white md:text-5xl">{service.title}</h2>
                <CapabilityImage
                  imageKey={service.imageKey}
                  alt={service.imageAlt}
                  className="mt-5 min-h-36"
                  objectPosition={service.imagePosition}
                />
                <p className="mt-6 text-lg font-light leading-relaxed text-slate-400">{service.description}</p>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-red-400" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <Button asChild className="rounded-full bg-gradient-to-r from-red-600 to-black px-8 text-white shadow-lg shadow-red-500/25 hover:from-red-500 hover:to-red-900">
                    <Link to={createPageUrl('Contact')}>
                      {service.ctaLabel} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
  );
}
