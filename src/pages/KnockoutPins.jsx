import React from 'react';
import ProductDetailPage from '@/components/brand/ProductDetailPage';

const features = [
  'Standard material: M2 high-speed steel',
  'Hardened to Rockwell C 61 to 64',
  'Diameters from .012 to 3 inches',
  'Lengths up to 48 inches',
  'Straight, headed, or assembled with buttons',
  'Custom heads and special configurations',
  'Additional materials available on request',
  'Most orders shipped same day',
];

export default function KnockoutPinsPage() {
  return (
    <ProductDetailPage
      title="Knockout"
      accent="Pins"
      subtitle="KO Pins | Ejector Pins | Cold-Heading Applications"
      statLabel="Ship Standard"
      statValue="Same Day"
      processLabel="Size Range"
      processValue='.012" to 3"'
      intro={[
        "Ever Ready Grinding & Pin Mfg. is a long-standing supplier of knockout pins, also referred to as knock-out pins, KO pins, or ejector pins, for the fastener industry and related precision manufacturing programs.",
        "These pins can be supplied as straight, headed, or assembled with buttons. Standard pin material is M2 high-speed steel hardened to Rockwell C 61 to 64, and custom configurations are available when the application demands something different.",
        'Because knockout pins serve so many cold-heading applications, we support a broad range of diameters and lengths while maintaining the tight consistency your production floor expects.',
      ]}
      featuresTitle="Specifications & Features"
      features={features}
    />
  );
}
