import React from 'react';
import { SafeImage } from '../Common/SafeImage';
import { Headphones, Clock, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { MediaItem } from '../../types';
import { classifyMediaPlayback } from '../../utils/mediaPlayback';

interface PodcastCardProps {
  item: MediaItem;
  photoUrl: string;
  onOpenViewer: () => void;
}

export const PodcastCard: React.FC<PodcastCardProps> = ({
  item,
  photoUrl,
  onOpenViewer
}) => {
  const playback = classifyMediaPlayback(item);
  const statusLabel =
    playback.classification === 'direct_audio'
      ? 'Nghe trực tiếp trên VERATIS'
      : playback.classification === 'official_embed'
        ? playback.embedProvider === 'spotify'
          ? 'Có trình phát Spotify Embed'
          : 'Có trình phát TED chính thức'
        : playback.classification === 'external_only'
          ? playback.externalLabel
          : 'Cần kiểm tra nguồn phát';

  const buttonLabel =
    playback.classification === 'direct_audio'
      ? 'Nghe trực tiếp trên VERATIS'
      : playback.classification === 'official_embed'
        ? playback.embedProvider === 'spotify'
          ? 'Nghe trên trình phát Spotify'
          : 'Nghe qua trình phát TED'
        : playback.externalLabel;

  return (
    <div
      onClick={onOpenViewer}
      className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center font-sans hover:border-[#E8AAB7] transition-all duration-300 cursor-pointer group"
    >
      <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#F0E6E8] relative bg-[#FFFDFD]">
        <SafeImage
          src={photoUrl}
          alt={item.title}
          className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
          fallbackTitle={item.title}
          fallbackCategory="Podcast"
          useLocalFallback={true}
        />
        <div className="absolute top-3 left-3 bg-[#FFFFFF]/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-medium text-[#292527] flex items-center gap-1.5 shadow-xs border border-[#F0E6E8]">
          <Headphones size={13} className="text-[#E8AAB7]" />
          <span>Podcast tiêu điểm</span>
        </div>

        <div className="absolute inset-0 bg-[#292527]/15 flex items-center justify-center group-hover:bg-[#292527]/25 transition-colors">
          <div className="w-12 h-12 rounded-full bg-white text-[#292527] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Headphones size={20} className="text-[#292527]" />
          </div>
        </div>
      </div>

      <div className="md:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#777174]">
          <span className="font-semibold text-[#292527] uppercase tracking-wider text-[11px] bg-[#FFFDFD] px-2 py-0.5 rounded border border-[#F0E6E8]">
            {item.topic}
          </span>
          <span aria-hidden="true">·</span>
          <span>Giá trị: <strong className="text-[#292527]">{item.valueName}</strong></span>
          {item.duration && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={12} />
                <span>{item.duration}</span>
              </span>
            </>
          )}
        </div>

        <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#292527] tracking-tight leading-[1.25]">
          {item.title}
        </h3>

        <p className="text-[14px] sm:text-[15px] text-[#777174] font-normal leading-[1.6]">
          {item.description}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E6E8]">
          <div className="text-xs text-[#777174]">
            {playback.canPlayInApp ? (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#1b6b3e] bg-[#f0f9f4] px-2.5 py-1 rounded-full border border-[#d2edd9]">
                <CheckCircle2 size={12} />
                <span>{statusLabel}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#b37400] bg-[#fff8eb] px-2.5 py-1 rounded-full border border-[#ffe0ad]">
                <AlertTriangle size={12} />
                <span>{statusLabel}</span>
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenViewer();
            }}
            className="px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
          >
            <Headphones size={14} />
            <span>{buttonLabel}</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};
