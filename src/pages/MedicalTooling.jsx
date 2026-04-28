import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'High-speed medical blanks',
  'Cutter blanks for the medical market',
  'Strict straightness and tolerance requirements',
  'Supports surgeons, dentists, and medical professionals',
  'Streamlines fluting processes for precision outcomes',
  'State-of-the-art grinding and finishing',
  'Continual investment in quality assurance technology',
  'Fast turnaround with express shipping',
];

export default function MedicalToolingPage() {
  return (
    <ProductDetailPage
      title="Medical"
      accent="Tooling"
      subtitle="Medical Blanks | Cutter Blanks | Surgical Precision"
      statLabel="Application"
      statValue="Surgical Precision"
      processLabel="Focus"
      processValue="Straightness & Finish"
      intro={[
        'The specialty medical blank and medical tooling market depends on precision, and Ever Ready supports that need with grinding and finishing processes tailored to strict straightness and tolerance requirements.',
        'These blanks help streamline fluting and finishing operations so the final cutting geometry performs the way surgeons, dentists, and other medical professionals expect.',
        'Our continued investment in process control and inspection technology supports repeatable medical blank, drill blank, and cutter blank production.',
      ]}
      featuresTitle="Features & Applications"
      features={features}
    />
  );
}
