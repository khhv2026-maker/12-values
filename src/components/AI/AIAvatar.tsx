import React from 'react';

interface AIAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isThinking?: boolean;
}

export const AIAvatar: React.FC<AIAvatarProps> = ({ size = 'md', isThinking = false }) => {
  const dimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const coreSizes = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3.5 h-3.5',
    xl: 'w-5 h-5'
  };

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${dimensions[size]}`}>
      {/* Outer ambient glow */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-700 ${
          isThinking
            ? 'bg-[#E8AAB7]/25 scale-125 animate-pulse'
            : 'bg-[#E8AAB7]/10'
        }`}
      />

      {/* Abstract outer geometric ring */}
      <div className="relative w-full h-full rounded-full border border-[#F0E6E8] bg-[#FFFFFF] flex items-center justify-center shadow-xs">
        {/* Inner dynamic ring */}
        <div
          className={`w-[75%] h-[75%] rounded-full border border-[#E8AAB7]/40 flex items-center justify-center transition-transform duration-1000 ${
            isThinking ? 'rotate-180 scale-105' : 'hover:scale-105'
          }`}
        >
          {/* Minimalist central insight core */}
          <div
            className={`${coreSizes[size]} rounded-full bg-[#E8AAB7] transition-transform duration-500 ${
              isThinking ? 'scale-125' : ''
            }`}
          />
        </div>

        {/* Thoughtful orbit dot */}
        <div
          className={`absolute top-[12%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#292527] ${
            isThinking ? 'animate-ping' : 'opacity-70'
          }`}
        />
      </div>
    </div>
  );
};
