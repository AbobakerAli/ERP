import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'Secondary operations on cold-headed, plastic, and screw-machine parts',
  'Close tolerances on outer diameters and under-cut diameters',
  'Flat surfaces, multiple steps, angles, and radii',
  'Grinding flats on OD as a cost-effective alternative to broaching or milling',
  'Expert grinding of captive fasteners',
  'Quantities from 1 specialty part to 1,000,000 pieces',
  'Sizes from .012 to 4 1/2 inches in diameter',
  'Tolerances within .0001 of an inch',
  'Finishes within six micro-inches',
];

export default function ProductionGrindingPage() {
  return (
    <ProductDetailPage
      title="Production"
      accent="Grinding"
      subtitle="Precision Centerless | Bar Grinding | Secondary Operations"
      statLabel="Volume Range"
      statValue="1 to 1,000,000+"
      processLabel="Tolerance"
      processValue='.0001"'
      intro={[
        'Beyond knockout pins, drill blanks, and custom punches, Ever Ready applies deep grinding expertise to secondary operations on cold-headed, plastic, and screw-machine parts.',
        'We hold close tolerances on outer diameters, under-cut diameters, flat surfaces, steps, angles, and radii across both specialty and production-volume work.',
        'Our process for grinding flats on outside diameters can produce significant cost savings and improved consistency compared with broaching or milling, especially for captive fastener work.',
      ]}
      featuresTitle="Capabilities & Tolerances"
      features={features}
    />
  );
}
