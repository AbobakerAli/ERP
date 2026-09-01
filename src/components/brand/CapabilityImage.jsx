import React, { useEffect, useState } from 'react';
import { Image } from 'lucide-react';

const imageUrl = (imageKey) => {
  const imagePath = imageKey.includes('.') ? imageKey : `${imageKey}.jpg`;

  return encodeURI(`${import.meta.env.BASE_URL}images/${imagePath}`.replace(/\/{2,}/g, '/'));
};

export default function CapabilityImage({
  imageKey,
  alt,
  className = '',
  iconClassName = 'h-7 w-7',
  labelClassName = 'text-xs',
  objectPosition = 'center',
  imageClassName = '',
}) {
  const [hasError, setHasError] = useState(false);
  const src = imageKey ? imageUrl(imageKey) : '';
  const showImage = src && !hasError;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  return (
    <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.045),rgba(0,0,0,0.16))] ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${imageClassName}`}
          style={{ objectPosition }}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex flex-col items-center gap-2 text-slate-500">
          <Image className={iconClassName} />
          <span className={`${labelClassName} font-semibold uppercase tracking-[0.22em]`}>Image Holder</span>
        </div>
      )}
    </div>
  );
}
