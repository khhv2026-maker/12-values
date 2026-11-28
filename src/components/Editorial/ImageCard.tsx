import React from 'react';
import { SafeImage } from '../Common/SafeImage';

interface ImageCardProps {
  src: string;
  alt: string;
  aspectRatio?: '16:10' | '4:3' | '3:2' | '1:1';
  fallbackTitle?: string;
  fallbackCategory?: string;
  children?: React.ReactNode;
  className?: string;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  src,
  alt,
  aspectRatio = '16:10',
  fallbackTitle,
  fallbackCategory,
  children,
  className = ''
}) => {
  const aspectMap = {
    '16:10': 'aspect-[16/10]',
    '4:3': 'aspect-[4/3]',
    '3:2': 'aspect-[3/2]',
    '1:1': 'aspect-square'
  };

  return (
    <div className={`relative w-full ${aspectMap[aspectRatio]} rounded-xl overflow-hidden border border-[#F0E6E8] bg-[#FFFDFD] group ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
        fallbackTitle={fallbackTitle}
        fallbackCategory={fallbackCategory}
        useLocalFallback={true}
      />
      {children}
    </div>
  );
};
