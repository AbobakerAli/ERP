import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'Through-feed centerless grinding for simple cylindrical shapes',
  'In-feed centerless grinding for complex profiles',
  'Abrasive cutting to remove material from the workpiece',
  'Fine cylindrical surface finish with excellent repeatability',
  'No spindle or fixture required',
  'State-of-the-art equipment and highly trained staff',
  'Many years of grinding experience',
  'Tight tolerances and superior surface finishes',
];

export default function CenterlessGrindingPage() {
  return (
    <ProductDetailPage
      title="Centerless"
      accent="Grinding"
      subtitle="Through-Feed | In-Feed | High-Precision Surface Finishing"
      statLabel="Processes"
      statValue="Through / In-Feed"
      processLabel="Finish Quality"
      processValue="Fine Cylindrical"
      intro={[
        'Ever Ready Grinding & Pin Mfg. runs centerless production grinding with the equipment and staff needed for high-precision cylindrical work.',
        'The process uses abrasive cutting to remove material while producing a fine surface finish. Instead of a spindle or fixture, the workpiece is secured between a grinding wheel and a regulating wheel, allowing efficient throughput.',
        'Through-feed grinding is ideal for simple cylindrical forms, while in-feed grinding is better suited for complex profiles that cannot simply pass end-to-end through the machine.',
      ]}
      featuresTitle="Capabilities"
      features={features}
    />
  );
}
