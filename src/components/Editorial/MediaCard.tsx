import React from 'react';
import { SafeImage } from '../Common/SafeImage';
import {
  Play,
  Clock,
  ArrowRight,
  Headphones,
  Tv,
  FileText,
  BookOpen,
  Library,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Sparkles
} from 'lucide-react';
import { MediaItem } from '../../types';

interface MediaCardProps {
  item: MediaItem;
  photoUrl: string;
  onClick: () => void;
  featured?: boolean;
}

export const MediaCard: React.FC<MediaCardProps> = ({
  item,
  photoUrl,
  onClick,
  featured = false
}) => {
  const typeConfig = {
    podcast: {
      label: 'Podcast',
      icon: Headphones,
      actionText: 'Nghe podcast'
    },
    video: {
      label: 'Video',
      icon: Tv,
      actionText: 'Xem video'
    },
    article: {
      label: 'Bài đọc',
      icon: FileText,
      actionText: 'Đọc bài gốc'
    },
    story: {
      label: 'Truyện kể',
      icon: BookOpen,
      actionText: 'Đọc câu chuyện'
    },
    collection: {
      label: 'Tuyển tập',
      icon: Library,
      actionText: 'Khám phá tuyển tập'
    }
  }[item.type] || {
    label: 'Bài đọc',
    icon: BookOpen,
    actionText: 'Khám phá'
  };

  const Icon = typeConfig.icon;
  const badgeLabel = item.badgeLabel || typeConfig.label;
  const actionText =
    item.actionText ||
    (item.episodes && item.episodes.length > 0
      ? `Nghe ${item.episodes.length} tập`
      : typeConfig.actionText);
  const resolvedPhoto = item.photoUrl || item.imageUrl || photoUrl;

  const renderStatusBadge = () => {
    if (item.verificationStatus === 'verified' || item.sourceVerified) {
      return (
        <span className="inline-flex items-center gap-1 text-[10.5px] text-[#1b6b3e] bg-[#f0f9f4] px-2 py-0.5 rounded-full border border-[#d2edd9] font-medium">
          <CheckCircle2 size={11} className="text-[#1b6b3e]" />
          <span>Đã xác minh</span>
        </span>
      );
    }
    if (item.verificationStatus === 'discovery_hub') {
      return (
        <span className="inline-flex items-center gap-1 text-[10.5px] text-[#6b21a8] bg-[#fbf5ff] px-2 py-0.5 rounded-full border border-[#f0dbff] font-medium">
          <Compass size={11} className="text-[#9333ea]" />
          <span>Khám phá nguồn</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10.5px] text-[#b37400] bg-[#fff8eb] px-2 py-0.5 rounded-full border border-[#ffe0ad] font-medium">
        <AlertTriangle size={11} className="text-[#b37400]" />
        <span>Cần kiểm tra</span>
      </span>
    );
  };

  const valueDisplay =
    item.valueTags && item.valueTags.length > 0
      ? item.valueTags.slice(0, 3).join(' · ')
      : item.valueName;

  if (featured) {
    return (
      <div
        onClick={onClick}
        className="bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] cursor-pointer group grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center hover:border-[#E8AAB7] transition-all duration-300 font-sans"
      >
        <div className="md:col-span-6 aspect-[16/10] rounded-xl overflow-hidden border border-[#F0E6E8] relative bg-[#FFFDFD]">
          <SafeImage
            src={resolvedPhoto}
            alt={item.title}
            className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
            fallbackTitle={item.title}
            fallbackCategory={badgeLabel}
            useLocalFallback={true}
          />
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <div className="bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-medium text-[#292527] flex items-center gap-1.5 shadow-xs border border-[#F0E6E8]">
              <Icon size={12} className="text-[#E8AAB7]" />
              <span>{badgeLabel} tiêu điểm</span>
            </div>
            {item.episodes && item.episodes.length > 0 && (
              <span className="bg-[#292527]/90 text-white backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-medium shadow-xs">
                {item.episodes.length} tập
              </span>
            )}
          </div>

          {(item.type === 'video' || item.type === 'podcast' || item.type === 'collection') && (
            <div className="absolute inset-0 bg-[#292527]/15 flex items-center justify-center group-hover:bg-[#292527]/25 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white text-[#292527] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                {item.type === 'video' ? (
                  <Play size={18} className="ml-0.5 fill-current" />
                ) : item.type === 'podcast' ? (
                  <Headphones size={18} className="text-[#292527]" />
                ) : (
                  <Library size={18} className="text-[#292527]" />
                )}
              </div>
            </div>
          )}
        </div>

        <div className="md:col-span-6 space-y-3.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#777174] font-medium">
            <span className="text-[#292527] font-semibold text-[11px] uppercase tracking-wider bg-[#FFFDFD] px-2.5 py-0.5 rounded-md border border-[#F0E6E8]">
              {item.categoryLabel || item.topic}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#292527] bg-[#E8AAB7]/20 px-2 py-0.5 rounded text-[11px]">
              {valueDisplay}
            </span>
            {item.sourceName && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#777174]">{item.sourceName}</span>
              </>
            )}
          </div>

          <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#292527] tracking-tight leading-[1.25] group-hover:text-[#292527] transition-colors">
            {item.title}
          </h3>

          <p className="text-[14px] sm:text-[15px] text-[#777174] font-normal line-clamp-3 leading-[1.6]">
            {item.description}
          </p>

          <div className="pt-2 flex items-center justify-between text-xs text-[#777174] border-t border-[#F0E6E8]">
            <div className="flex flex-wrap items-center gap-2 font-medium">
              {item.duration && (
                <span className="inline-flex items-center gap-1">
                  <Clock size={13} className="text-[#777174]" />
                  <span>{item.duration}</span>
                </span>
              )}
              {renderStatusBadge()}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
              className="font-medium text-xs px-4 py-2 rounded-xl bg-[#292527] text-white flex items-center gap-1.5 group-hover:bg-black transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <span>{actionText}</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] cursor-pointer group flex flex-col justify-between hover:border-[#E8AAB7] hover:shadow-[0_6px_24px_rgba(41,37,39,0.04)] transition-all duration-300 font-sans"
    >
      <div>
        <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 border border-[#F0E6E8] relative bg-[#FFFDFD]">
          <SafeImage
            src={resolvedPhoto}
            alt={item.title}
            className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
            fallbackTitle={item.title}
            fallbackCategory={badgeLabel}
            useLocalFallback={true}
          />
          
          {/* Top category/format badge */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <div className="bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-medium text-[#292527] flex items-center gap-1 shadow-xs border border-[#F0E6E8]">
              <Icon size={11} className="text-[#E8AAB7]" />
              <span>{badgeLabel}</span>
            </div>
            {item.episodes && item.episodes.length > 0 && (
              <span className="bg-[#292527]/90 text-white backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] font-medium shadow-xs">
                {item.episodes.length} tập
              </span>
            )}
          </div>

          {/* Icon overlay for playable / collection media */}
          {(item.type === 'video' || item.type === 'podcast' || item.type === 'collection') && (
            <div className="absolute inset-0 bg-[#292527]/15 flex items-center justify-center group-hover:bg-[#292527]/25 transition-colors">
              <div className="w-10 h-10 rounded-full bg-white text-[#292527] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                {item.type === 'video' ? (
                  <Play size={14} className="ml-0.5 fill-current" />
                ) : item.type === 'podcast' ? (
                  <Headphones size={14} className="text-[#292527]" />
                ) : (
                  <Library size={14} className="text-[#292527]" />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Metadata tag & living values */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#777174] mb-2 font-medium">
          <span className="text-[#292527] bg-[#E8AAB7]/20 px-2 py-0.5 rounded text-[10.5px] font-medium">
            {valueDisplay}
          </span>
          {item.sourceName && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#777174] text-[11px] truncate max-w-[150px]">
                {item.sourceName}
              </span>
            </>
          )}
        </div>

        <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#292527] leading-[1.35] group-hover:text-[#292527] line-clamp-2">
          {item.title}
        </h3>

        <p className="text-[13px] sm:text-[14px] text-[#777174] line-clamp-2 mt-2 leading-[1.6]">
          {item.description}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-[#F0E6E8] flex items-center justify-between gap-2 text-xs text-[#777174]">
        <div className="flex flex-wrap items-center gap-1.5 font-medium">
          {item.duration && (
            <span className="inline-flex items-center gap-1 text-[11px]">
              <Clock size={12} className="text-[#777174]" />
              <span>{item.duration}</span>
            </span>
          )}
          {renderStatusBadge()}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="font-medium text-xs px-3 py-1.5 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] flex items-center gap-1.5 group-hover:border-[#E8AAB7] group-hover:bg-[#E8AAB7]/10 transition-all cursor-pointer shrink-0"
        >
          <span>{actionText}</span>
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
};
