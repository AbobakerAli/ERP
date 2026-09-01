import React from 'react';
import { motion } from '@/lib/motion';
import { Circle, Cylinder, Settings, Stethoscope, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import CapabilityImage from '@/components/brand/CapabilityImage';
import { createPageUrl } from '@/utils';
import { SITE } from '@/lib/site';

const capabilities = [
  { icon: Target, title: 'Knockout Pins', value: 'Custom & Standard', description: 'Precision pins for broad industrial markets', page: 'KnockoutPins', imageKey: 'KO pin', imageAlt: 'Precision knockout pin', imagePosition: 'center top' },
  { icon: Settings, title: 'Custom Punches', value: 'Made to Spec', description: 'Stamping, piercing, and forming', page: 'CustomPunches', imageKey: 'Etch', imageAlt: 'Custom etched punch', imagePosition: 'center' },
  { icon: Circle, title: 'Centerless Grinding', value: 'High Precision', description: 'Fine surface finish capability', page: 'CenterlessGrinding', imageKey: 'centerless-grinding', imageAlt: 'Precision ground metal bars', imagePosition: 'center' },
  { icon: Cylinder, title: 'Production Grinding', value: 'Production Volume', description: 'High-capacity grinding services', page: 'ProductionGrinding', imageKey: 'grinding1', imageAlt: 'Ground shoulder bolts and machined components', imagePosition: 'center' },
  { icon: Zap, title: 'Drill Blanks', value: 'Precision Blanks', description: 'High-speed drill and surgical blanks', page: 'DrillBlanks', imageKey: 'medical', imageAlt: 'Rounded drill blanks in assorted sizes', imagePosition: 'center' },
  { icon: Stethoscope, title: 'Medical Tooling', value: 'Cutter Blanks', description: 'Specialized medical manufacturing', page: 'MedicalTooling', imageKey: 'medical-tooling', imageAlt: 'Coated medical tooling blank', imagePosition: 'center' },
];

const materials = [
  'Knockout Pins', 'Custom Punches', 'Drill Blanks', 'Production Grinding',
  'Centerless Grinding', 'Bar Grinding', 'Medical Tooling', 'Precision Ground Rods',
  'Burr Blanks', 'Surgical Instruments', 'Guide Pins', 'Shoulder Bolts',
];

const centerlessSpecs = [
  ['Diameter Range', '0.030" - 6.5"'],
  ['Tolerance', '+/-.0001"'],
  ['Surface Finish', '4-8 uin (Ra) RMS'],
  ['Length Capacity', "Up to 12'"],
];

export default function CapabilitiesPage() {
  return (
    <div className="brand-page pt-24">
      <div className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute left-1/3 top-0 h-96 w-96 rounded-full bg-[#9b0b10]/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="brand-chip mb-6">Technical Specs</span>
            <h1 className="text-5xl font-light tracking-tight text-white md:text-7xl">
              Our <span className="bg-gradient-to-r from-[#d46d71] to-[#f0d6d7] bg-clip-text font-semibold text-transparent">Capabilities</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-slate-400">
              Core manufacturing and grinding capabilities from the Ever Ready line card, presented in a cleaner overview.
            </p>
            <a
              href={SITE.lineCardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#9b0b10] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-colors hover:bg-[#b30d13]"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Full Line Card
            </a>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-36 lg:px-8">
        <div className="brand-section grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="brand-panel group relative rounded-3xl p-8 transition-all duration-300"
            >
              <Link to={createPageUrl(cap.page)} className="absolute inset-0 z-10 rounded-3xl" />
              <div className="absolute right-8 top-8 h-16 w-16 rounded-full bg-gradient-to-br from-red-100/10 to-red-200/10 opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-black shadow-lg shadow-red-500/25">
                  <cap.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="mt-6 text-sm font-medium uppercase tracking-wider text-slate-500">{cap.title}</h3>
                <CapabilityImage
                  imageKey={cap.imageKey}
                  alt={cap.imageAlt}
                  className="mt-4"
                  iconClassName="h-6 w-6"
                  labelClassName="text-[10px]"
                  objectPosition={cap.imagePosition}
                />
                <p className="mt-2 text-3xl font-semibold text-white">{cap.value}</p>
                <p className="mt-2 text-slate-400">{cap.description}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-red-400 transition-colors group-hover:text-red-300">Learn More</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="brand-panel brand-section-soft mb-14 rounded-[2.5rem] px-8 md:px-12"
        >
          <h3 className="mb-2 text-2xl font-semibold text-white">Centerless Grinding Specs</h3>
          <p className="mb-6 text-sm text-slate-400">Grinding solutions for demanding tolerance requirements.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800">
                  <th className="py-3 pr-6 text-left font-medium text-slate-400">Parameter</th>
                  <th className="py-3 text-left font-semibold text-red-400">Through-Feed / In-Feed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {centerlessSpecs.map(([param, val]) => (
                  <tr key={param}>
                    <td className="py-3 pr-6 font-medium text-slate-300">{param}</td>
                    <td className="py-3 text-white">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="brand-panel brand-section-soft mb-14 rounded-[2.5rem] px-8 md:px-12"
        >
          <h3 className="mb-6 text-2xl font-semibold text-white">Stocked Materials (AISI)</h3>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">High Speed Steels</h4>
              <div className="flex flex-wrap gap-2">
                {['M2', 'M4', 'M7', 'M42', 'T15', 'A11', 'PM60', '440C', 'S7', 'D2', 'O1', 'H13', 'L6', 'A2'].map((material) => (
                  <span key={material} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">{material}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">Bar Stock</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><strong>Stainless:</strong> 303, 304L, 316L, 416, 440C, 17-4</li>
                <li><strong>Carbon / Alloy:</strong> 1018, 1045, 1144, 4130, 4140, 4340, 52100</li>
                <li><strong>Titanium:</strong> Grade 1-4, Ti-6Al-4V Grade 5 &amp; 23</li>
                <li><strong>Other:</strong> Aluminum, Brass, Copper, Bronze, Inconel, Plastic</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="brand-panel brand-section rounded-[2.5rem] px-10 md:px-14"
        >
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-3xl font-light text-white">
                Complete <span className="font-semibold">Service Range</span>
              </h3>
              <p className="mt-4 leading-relaxed text-slate-400">
                From knockout pins and custom punches to production grinding and medical tooling, the site presents a broad service range in one consistent branded system.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {materials.map((material, index) => (
                <motion.span
                  key={material}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="cursor-default rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-red-500/50 hover:text-red-300"
                >
                  {material}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
