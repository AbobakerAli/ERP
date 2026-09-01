import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'Non-standard and non-round shaped pins',
  'Letters, numbers, and symbols for identification marks',
  'Tool punches, hex punches, and piercing punches',
  'Extrusion punches and burnishing punches',
  'Many tool steel and high-speed steel options',
  'Chrome or titanium-nitride (PVD) coating available',
  'Wide range of custom profiles',
  'Fast turnaround and worldwide shipping',
];

export default function CustomPunchesPage() {
  return (
    <ProductDetailPage
      title="Custom"
      accent="Punches"
      subtitle="Stamping | Piercing | Forming | Identification Marking"
      statLabel="Profiles"
      statValue="Made to Spec"
      processLabel="Coatings"
      processValue="Chrome / PVD"
      intro={[
        'Ever Ready Grinding & Pin Mfg. produces many non-standard and non-round shaped pins and punches for demanding forming, stamping, and marking applications.',
        'Our machining and grinding capabilities support many letters, numbers, and symbols for identification marks on cold-headed and cold-formed parts.',
        'Pins and punches can be produced from tool steel or high-speed steel and can be chrome or titanium-nitride coated when longer wear life is needed.',
      ]}
      featuresTitle="Features & Options"
      features={features}
      imageKey="Etch"
      imageAlt="Custom etched punch"
      imagePosition="center"
    />
  );
}
