import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'Many varieties of high-speed drill blanks',
  'Headed drill blanks for the specialty cutting tool market',
  'Small to large run support',
  'Diameter tolerances up to .0002',
  'Helps streamline fluting processes',
  'Medical blanks and surgical blanks',
  'Local drop-off and pick-up available',
  'Express shipping worldwide',
];

export default function DrillBlanksPage() {
  return (
    <ProductDetailPage
      title="Drill"
      accent="Blanks"
      subtitle="High-Speed Drill Blanks | Headed Blanks | Medical Blanks"
      statLabel="Diameter Tolerance"
      statValue='.0002"'
      processLabel="Run Size"
      processValue="Small to Large"
      intro={[
        'Ever Ready produces high-speed drill blanks and headed drill blanks for the specialty cutting tool market, with support for both short runs and larger production programs.',
        'Ongoing investment in machining and quality assurance technology supports drill blank diameter tolerances down to .0002 on appropriate jobs, improving consistency downstream in your fluting process.',
        'That accuracy is especially important for medical blank and surgical blank applications, where straightness and repeatability directly affect finished tool performance.',
      ]}
      featuresTitle="Features & Specs"
      features={features}
      imageKey="medical"
      imageAlt="Rounded drill blanks in assorted sizes"
      imagePosition="center"
    />
  );
}
