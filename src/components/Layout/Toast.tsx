import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-top-4 fade-in duration-300 font-sans">
      <div className="bg-[#292527] text-white px-4 py-3 rounded-2xl shadow-xl border border-[#292527] flex items-center gap-2.5 max-w-sm text-xs font-medium">
        <Sparkles size={15} className="text-[#E8AAB7] shrink-0" />
        <span className="leading-snug">{toastMessage}</span>
      </div>
    </div>
  );
};
