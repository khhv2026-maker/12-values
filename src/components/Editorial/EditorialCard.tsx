import React from 'react';

interface EditorialCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
  children,
  className = '',
  onClick,
  hoverEffect = true
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] p-5 sm:p-6 shadow-[0_2px_14px_rgba(41,37,39,0.02)] font-sans transition-all duration-300 ${
        hoverEffect
          ? 'hover:border-[#E8AAB7] hover:shadow-[0_6px_24px_rgba(41,37,39,0.04)]'
          : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
