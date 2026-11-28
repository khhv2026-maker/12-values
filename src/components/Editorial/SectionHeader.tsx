import React from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  kickerColor?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  title,
  description,
  action
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#F0E6E8] font-sans">
      <div className="space-y-1.5 max-w-2xl">
        {kicker && (
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
            <span className="text-[11px] font-medium uppercase tracking-widest text-[#777174] block">
              {kicker}
            </span>
          </div>
        )}
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#292527] tracking-tight leading-[1.25]">
          {title}
        </h2>
        {description && (
          <p className="text-[#777174] text-[15px] sm:text-[16px] font-normal leading-relaxed pt-0.5">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
