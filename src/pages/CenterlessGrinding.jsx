import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'Through-feed centerless grinding for simple cylindrical shapes',
  'In-feed centerless grinding for complex profiles',
  'Abrasive cutting to remove material from the workpiece',
  'Fine cylindrical surface finish with strong repeatability',
  'No spindle or fixture required',
  'Modern equipment and trained staff',
  'Many years of grinding experience',
  'Close tolerances and fine surface finishes',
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
        'Ever Ready Grinding & Pin Mfg. runs centerless production grinding with equipment and staff suited to high-precision cylindrical work.',
        'The process uses abrasive cutting to remove material while producing a fine surface finish. Instead of a spindle or fixture, the workpiece is secured between a grinding wheel and a regulating wheel, allowing efficient throughput.',
        'Through-feed grinding is ideal for simple cylindrical forms, while in-feed grinding is better suited for complex profiles that cannot simply pass end-to-end through the machine.',
      ]}
      featuresTitle="Capabilities"
      features={features}
      imageKey="centerless-grinding"
      imageAlt="Precision ground metal bars"
      imagePosition="center"
    />
  );
}
