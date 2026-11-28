import React, { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';

const LOCAL_FALLBACK_IMAGE = '/images/reading_reflection_1790953592110.jpg';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackCategory?: string;
  useLocalFallback?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackTitle,
  fallbackCategory,
  useLocalFallback = false,
  ...props
}) => {
  const [hasError, setHasError] = useState(!src);
  const [usingFallbackSrc, setUsingFallbackSrc] = useState(false);

  useEffect(() => {
    setHasError(!src);
    setUsingFallbackSrc(false);
  }, [src]);

  const handleImageError = () => {
    if (!usingFallbackSrc && useLocalFallback && src !== LOCAL_FALLBACK_IMAGE) {
      setUsingFallbackSrc(true);
      return;
    }
    setHasError(true);
  };

  const effectiveSrc = usingFallbackSrc ? LOCAL_FALLBACK_IMAGE : src;

  if (hasError || !effectiveSrc) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center p-4 text-center overflow-hidden select-none bg-[#FFFDFD] border border-[#F0E6E8] ${className}`}
        aria-label={fallbackTitle || alt || 'Tài nguyên hình ảnh'}
      >
        <div className="relative z-10 flex flex-col items-center gap-2 max-w-[88%] font-sans">
          <div className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#F0E6E8] flex items-center justify-center text-[#E8AAB7] shadow-xs">
            <Compass size={15} />
          </div>
          {fallbackCategory && (
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#777174]">
              {fallbackCategory}
            </span>
          )}
          {fallbackTitle && (
            <span className="text-xs font-semibold text-[#292527] line-clamp-2 leading-snug">
              {fallbackTitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={handleImageError}
      className={`object-cover object-center ${className}`}
      {...props}
    />
  );
};
