import React from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';

const features = [
  'Standard material: M2 high-speed steel',
  'Hardened to Rockwell C 61 to 64',
  'Diameters from .012 to 3 inches',
  'Lengths up to 48 inches',
  'Straight, headed, or assembled with buttons',
  'Custom heads and special configurations',
  'Additional materials available on request',
  'Expedited shipping available on many standard orders',
];

export default function KnockoutPinsPage() {
  return (
    <>
      <ProductDetailPage
        title="Knockout"
        accent="Pins"
        subtitle="KO Pins | Ejector Pins | Cold-Heading Applications"
        statLabel="Ship Standard"
        statValue="Fast Options"
        processLabel="Size Range"
        processValue='.012" to 3"'
        intro={[
          "Ever Ready Grinding & Pin Mfg. is a long-standing supplier of knockout pins, also referred to as knock-out pins, KO pins, or ejector pins, for the fastener industry and related precision manufacturing programs.",
          "These pins can be supplied as straight, headed, or assembled with buttons. Standard pin material is M2 high-speed steel hardened to Rockwell C 61 to 64, and custom configurations are available when the application demands something different.",
          'Because knockout pins serve many cold-heading applications, we support a broad range of diameters and lengths with process control for consistent production runs.',
        ]}
        featuresTitle="Specifications & Features"
        features={features}
        imageKey="KO pin"
        imageAlt="Precision knockout pin"
        imagePosition="center top"
      />
      <section className="-mt-28 bg-[#111] px-5 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(155,11,16,0.22),rgba(255,255,255,0.04))] p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-red-200/70">Standard KO Pins</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Configure style, length, diameter, and estimated price.</h2>
            </div>
            <Button asChild className="rounded-xl bg-white px-5 text-slate-950 hover:bg-slate-200">
              <Link to={createPageUrl('StandardKOPins')}>
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Open Configurator
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
