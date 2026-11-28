import React, { useState, useEffect } from 'react';
import { MediaItem } from '../../types';
import { SafeImage } from '../Common/SafeImage';
import {
  X,
  ArrowLeft,
  Headphones,
  Tv,
  FileText,
  BookOpen,
  Library,
  ExternalLink,
  Clock,
  Sparkles,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Quote,
  Compass,
  ArrowRight,
  Info,
  Play,
  AlertCircle
} from 'lucide-react';
import { VeratisAudioPlayer } from './VeratisAudioPlayer';
import {
  classifyEpisodePlayback,
  classifyMediaPlayback,
  PlaybackResolution
} from '../../utils/mediaPlayback';

interface MediaViewerModalProps {
  item: MediaItem;
  photoUrl: string;
  allItems?: MediaItem[];
  onSelectItem?: (item: MediaItem) => void;
  onClose: () => void;
}

export const MediaViewerModal: React.FC<MediaViewerModalProps> = ({
  item,
  photoUrl,
  allItems = [],
  onSelectItem,
  onClose
}) => {
  // Prevent background scroll when modal is open and handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  // Active episode management for collection items
  const [activeEpisodeId, setActiveEpisodeId] = useState<string | null>(
    item.episodes && item.episodes.length > 0 ? item.episodes[0].id : null
  );
  const [hasUserSwitchedEpisode, setHasUserSwitchedEpisode] = useState(false);
  const [preferredPlayerMode, setPreferredPlayerMode] = useState<'audio' | 'embed'>('audio');

  useEffect(() => {
    setActiveEpisodeId(item.episodes && item.episodes.length > 0 ? item.episodes[0].id : null);
    setHasUserSwitchedEpisode(false);
    setPreferredPlayerMode(item.type === 'video' ? 'embed' : 'audio');
  }, [item.id, item.type]);

  const hasEpisodes = Boolean(item.episodes && item.episodes.length > 0);
  const activeEpisode = hasEpisodes
    ? item.episodes!.find((ep) => ep.id === activeEpisodeId) || item.episodes![0]
    : null;
  const activeEpisodeIndex = hasEpisodes && activeEpisode
    ? item.episodes!.findIndex((ep) => ep.id === activeEpisode.id)
    : 0;

  const itemPlayback = classifyMediaPlayback(item);
  const activeEpisodePlayback: PlaybackResolution | null = activeEpisode
    ? classifyEpisodePlayback(
        activeEpisode,
        item.sourceUrl || item.url,
        item.sourceName,
        item.provider
      )
    : null;

  const activeTranscriptUrl = activeEpisode?.transcriptUrl || item.transcriptUrl || null;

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
  const isVerified = item.sourceVerified || item.verificationStatus === 'verified';
  const directLink = item.sourceUrl || item.url;
  const badgeLabel = item.badgeLabel || typeConfig.label;
  const resolvedPhoto = item.thumbnail || item.photoUrl || item.imageUrl || photoUrl;
  const actionText = item.actionText || typeConfig.actionText;

  // Filter 3 related items (different from current item)
  const relatedItems = allItems
    .filter(
      (m) =>
        m.id !== item.id &&
        (m.category === item.category ||
          m.valueId === item.valueId ||
          m.type === item.type)
    )
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
      {/* Backdrop overlay */}
      <div className="fixed inset-0 cursor-pointer" onClick={onClose} aria-label="Đóng cửa sổ" />

      {/* Modal Card */}
      <div className="relative bg-[#FFFFFF] rounded-2xl sm:rounded-3xl border border-[#F0E6E8] max-w-4xl w-full max-h-[94vh] overflow-y-auto shadow-2xl z-10 flex flex-col focus:outline-none">
        
        {/* ========================================================================= */}
        {/* 1. TOP STICKY BAR: NAVIGATION & ACTIONS */}
        {/* ========================================================================= */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 sm:px-8 py-3.5 border-b border-[#F0E6E8] flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#777174] hover:text-[#292527] transition-colors cursor-pointer py-1"
          >
            <ArrowLeft size={16} />
            <span>Quay lại thư viện</span>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#FFFDFD] border border-[#F0E6E8] text-[#777174]">
              <Icon size={12} className="text-[#E8AAB7]" />
              <span>{badgeLabel}</span>
            </span>

            <button
              onClick={onClose}
              className="p-2 text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD] rounded-xl transition-colors cursor-pointer border border-transparent hover:border-[#F0E6E8]"
              aria-label="Đóng"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. MAIN MODAL BODY */}
        {/* ========================================================================= */}
        <div className="p-4 sm:p-8 space-y-8">
          
          {/* Header Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] font-semibold text-[11px] uppercase tracking-wider">
                {item.categoryLabel || item.topic}
              </span>
              <span aria-hidden="true" className="text-[#777174]">·</span>
              <span className="text-[#292527] font-medium bg-[#E8AAB7]/25 px-2.5 py-0.5 rounded-md">
                Giá trị: <strong>{item.valueTags ? item.valueTags.join(' · ') : item.valueName}</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#292527] leading-[1.25]">
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-[#777174] pt-1">
              <span>Tác giả / Diễn giả: <strong className="text-[#292527]">{item.author}</strong></span>
              {item.sourceName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Nguồn: <strong className="text-[#292527]">{item.sourceName}</strong></span>
                </>
              )}
              {item.duration && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} />
                    <span>{item.duration}</span>
                  </span>
                </>
              )}
              {item.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </>
              )}
            </div>

            {/* Verification Status & Direct External Link & Transcript */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              {item.verificationStatus === 'verified' || item.sourceVerified ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#f0f9f4] text-[#1b6b3e] border border-[#d2edd9]">
                  <CheckCircle2 size={13} className="text-[#1b6b3e]" />
                  <span>Đã xác minh nguồn gốc tư liệu</span>
                </div>
              ) : item.verificationStatus === 'discovery_hub' ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#fbf5ff] text-[#6b21a8] border border-[#f0dbff]">
                  <Compass size={13} className="text-[#9333ea]" />
                  <span>Khám phá nguồn tư liệu ({item.sourceName || 'Chuyên mục'})</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#fff8eb] text-[#8a5b00] border border-[#ffe0ad]">
                  <AlertTriangle size={13} className="text-[#b37400]" />
                  <span>Cần kiểm tra lại nguồn (Liên kết đang điều chỉnh)</span>
                </div>
              )}

              {directLink && (
                <a
                  href={directLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#292527] hover:text-[#E8AAB7] transition-colors font-medium border-b border-dotted border-[#777174]"
                >
                  <span>Mở liên kết gốc ({item.sourceName || 'nguồn bài'})</span>
                  <ExternalLink size={11} />
                </a>
              )}

              {item.transcriptUrl && (
                <a
                  href={item.transcriptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] text-[#292527] hover:text-[#E8AAB7] transition-colors font-medium bg-[#FFFDFD] px-2.5 py-0.5 rounded-md border border-[#F0E6E8]"
                >
                  <FileText size={11} className="text-[#E8AAB7]" />
                  <span>Đọc transcript chính thức</span>
                  <ExternalLink size={10} />
                </a>
              )}
            </div>

            {/* Collection Note or Needs Check Warning */}
            {item.collectionNote && (
              <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
                item.verificationStatus === 'needs_check'
                  ? 'bg-[#fff8eb] border-[#ffe0ad] text-[#8a5b00]'
                  : 'bg-[#FFFDFD] border-[#F0E6E8] text-[#777174]'
              }`}>
                {item.verificationStatus === 'needs_check' ? (
                  <AlertTriangle size={16} className="text-[#b37400] shrink-0 mt-0.5" />
                ) : (
                  <Info size={16} className="text-[#E8AAB7] shrink-0 mt-0.5" />
                )}
                <p className="leading-relaxed">{item.collectionNote}</p>
              </div>
            )}
          </div>

          {/* ========================================================================= */}
          {/* 3. MEDIA EMBED / PLAYER / BANNER SECTION */}
          {/* ========================================================================= */}
          <div>
            {/* A. TUYỂN TẬP VÀ SERIES CÓ DANH SÁCH TẬP THỰC TẾ (COLLECTION WITH EPISODES) */}
            {hasEpisodes && activeEpisode && (
              <div className="space-y-6">
                {/* 1. Collection Overview Banner */}
                <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-[#F0E6E8] relative bg-[#FFFDFD]">
                  <SafeImage
                    src={resolvedPhoto}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={item.title}
                    fallbackCategory="Tuyển tập"
                    useLocalFallback={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end p-5 sm:p-7">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-white text-[11px] font-medium border border-white/30 flex items-center gap-1.5">
                          <Library size={12} />
                          <span>Tuyển tập ({item.episodes!.length} tập chọn lọc)</span>
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E8AAB7]/90 text-[#292527] text-[11px] font-semibold">
                          {item.sourceName}
                        </span>
                      </div>
                      <h3 className="text-white text-base sm:text-xl font-serif font-bold leading-tight drop-shadow-xs">
                        {item.title}
                      </h3>
                      <p className="text-white/90 text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Active Episode Player Card */}
                <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFDFD] border-2 border-[#E8AAB7]/40 shadow-xs space-y-4">
                  {/* Episode Player Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F0E6E8]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E8AAB7] animate-pulse" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E8AAB7]">
                          Đang phát · Tập {activeEpisodeIndex + 1}/{item.episodes!.length}
                        </span>
                        {activeEpisode.duration && (
                          <span className="text-[11px] text-[#777174] bg-[#F0E6E8]/50 px-2 py-0.5 rounded-md font-mono flex items-center gap-1">
                            <Clock size={11} />
                            <span>{activeEpisode.duration}</span>
                          </span>
                        )}
                      </div>
                      <h4 className="text-base sm:text-lg font-serif font-bold text-[#292527]">
                        {activeEpisode.title}
                      </h4>
                      {activeEpisode.description && (
                        <p className="text-xs text-[#777174] leading-relaxed">
                          {activeEpisode.description}
                        </p>
                      )}
                    </div>

                    {/* Direct episode links */}
                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                      {activeEpisode.transcriptUrl && (
                        <a
                          href={activeEpisode.transcriptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#292527] hover:text-[#E8AAB7] transition-colors font-medium border border-[#F0E6E8] bg-white px-3 py-1.5 rounded-lg shadow-2xs"
                        >
                          <FileText size={12} className="text-[#E8AAB7]" />
                          <span>Đọc transcript chính thức</span>
                          <ExternalLink size={11} />
                        </a>
                      )}

                      {activeEpisodePlayback?.externalUrl && (
                        <a
                          href={activeEpisodePlayback.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#292527] hover:text-[#E8AAB7] transition-colors font-medium border border-[#F0E6E8] bg-white px-3 py-1.5 rounded-lg shadow-2xs"
                        >
                          <span>{activeEpisodePlayback.externalLabel}</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Optional Mode Switcher if episode supports BOTH Direct Audio & Official Embed */}
                  {activeEpisodePlayback &&
                    activeEpisodePlayback.hasDirectAudio &&
                    activeEpisodePlayback.hasOfficialEmbed && (
                      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3.5 py-2 rounded-xl border border-[#F0E6E8] text-xs">
                        <span className="text-[#777174] font-medium">
                          Chọn chế độ phát:
                        </span>
                        <div className="inline-flex items-center gap-1 bg-[#FFFDFD] p-1 rounded-lg border border-[#F0E6E8]">
                          <button
                            type="button"
                            onClick={() => setPreferredPlayerMode('audio')}
                            className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                              preferredPlayerMode === 'audio'
                                ? 'bg-[#E8AAB7] text-[#292527] font-semibold'
                                : 'text-[#777174] hover:text-[#292527]'
                            }`}
                          >
                            Audio trực tiếp
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreferredPlayerMode('embed')}
                            className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                              preferredPlayerMode === 'embed'
                                ? 'bg-[#E8AAB7] text-[#292527] font-semibold'
                                : 'text-[#777174] hover:text-[#292527]'
                            }`}
                          >
                            {activeEpisodePlayback.embedProvider === 'ted'
                              ? 'Trình phát TED'
                              : activeEpisodePlayback.embedProvider === 'youtube'
                                ? 'Video YouTube'
                                : 'Trình phát nhúng'}
                          </button>
                        </div>
                      </div>
                    )}

                  {/* Episode Player Container (4-state playback classification) */}
                  <div className="pt-1">
                    {activeEpisodePlayback &&
                    activeEpisodePlayback.hasDirectAudio &&
                    activeEpisodePlayback.resolvedAudioUrl &&
                    (preferredPlayerMode === 'audio' || !activeEpisodePlayback.hasOfficialEmbed) ? (
                      <VeratisAudioPlayer
                        key={activeEpisode.id}
                        audioUrl={activeEpisodePlayback.resolvedAudioUrl}
                        title={activeEpisode.title}
                        sourceName={item.sourceName}
                        durationHint={activeEpisode.duration}
                        sourceUrl={activeEpisodePlayback.externalUrl}
                        transcriptUrl={activeTranscriptUrl}
                        autoPlay={hasUserSwitchedEpisode}
                      />
                    ) : activeEpisodePlayback &&
                      activeEpisodePlayback.hasOfficialEmbed &&
                      activeEpisodePlayback.resolvedEmbedUrl ? (
                      activeEpisodePlayback.embedProvider === 'spotify' ? (
                        <div className="w-full rounded-xl overflow-hidden border border-[#F0E6E8] bg-black shadow-xs">
                          <iframe
                            key={activeEpisode.id}
                            src={activeEpisodePlayback.resolvedEmbedUrl}
                            width="100%"
                            height="152"
                            frameBorder="0"
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            title={activeEpisode.title}
                            className="w-full"
                          />
                        </div>
                      ) : (
                        <div className="w-full aspect-video rounded-xl overflow-hidden bg-black shadow-md border border-[#F0E6E8]">
                          <iframe
                            key={activeEpisode.id}
                            src={activeEpisodePlayback.resolvedEmbedUrl}
                            title={activeEpisode.title}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            loading="lazy"
                          />
                        </div>
                      )
                    ) : activeEpisodePlayback?.classification === 'unavailable' ? (
                      <div className="p-4 sm:p-5 rounded-xl bg-[#fff5f6] border border-[#f5c2cd] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5 text-xs">
                          <AlertCircle size={16} className="text-[#9b2c43] shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <span className="font-semibold text-[#9b2c43]">
                              {activeEpisodePlayback.noticeTitle}
                            </span>
                            <p className="text-[#777174] leading-relaxed">
                              {activeEpisodePlayback.noticeDescription}
                            </p>
                          </div>
                        </div>
                        {activeTranscriptUrl && (
                          <a
                            href={activeTranscriptUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 px-4 py-2 bg-white hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5"
                          >
                            <FileText size={12} className="text-[#E8AAB7]" />
                            <span>Đọc transcript chính thức</span>
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    ) : (
                      /* External Platform Only */
                      <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#F0E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1 text-xs text-[#777174]">
                          <span className="font-semibold text-[#292527] block">
                            {activeEpisodePlayback?.noticeTitle || `Tập này cần được nghe trực tiếp trên ${item.sourceName || 'nền tảng gốc'}`}
                          </span>
                          <p className="leading-relaxed">
                            {activeEpisodePlayback?.noticeDescription}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {activeTranscriptUrl && (
                            <a
                              href={activeTranscriptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-2 bg-[#FFFDFD] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5"
                            >
                              <FileText size={12} className="text-[#E8AAB7]" />
                              <span>Đọc transcript chính thức</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                          {activeEpisodePlayback?.externalUrl && (
                            <a
                              href={activeEpisodePlayback.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 bg-[#292527] hover:bg-black text-white rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5"
                            >
                              <span>{activeEpisodePlayback.externalLabel}</span>
                              <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Interactive Episode List (Danh sách các tập) */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#777174] flex items-center gap-2">
                      <Library size={14} className="text-[#E8AAB7]" />
                      <span>Danh sách các tập ({item.episodes!.length} tập)</span>
                    </h4>
                    <span className="text-[11px] text-[#777174]">
                      Bấm vào tập để chọn phát
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {item.episodes!.map((ep, idx) => {
                      const isActive = activeEpisode.id === ep.id;
                      const epPlayback = classifyEpisodePlayback(
                        ep,
                        item.sourceUrl || item.url,
                        item.sourceName,
                        item.provider
                      );
                      return (
                        <div
                          key={ep.id}
                          onClick={() => {
                            setActiveEpisodeId(ep.id);
                            setHasUserSwitchedEpisode(true);
                          }}
                          className={`group p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isActive
                              ? 'bg-[#FFFDFD] border-[#E8AAB7] shadow-sm ring-1 ring-[#E8AAB7]/50'
                              : 'bg-[#FFFDFD] border-[#F0E6E8] hover:border-[#E8AAB7]/70 hover:bg-[#FFFDFD]'
                          }`}
                        >
                          <div className="flex items-start sm:items-center gap-3 min-w-0">
                            {/* Episode Number or Play Icon */}
                            <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                              isActive
                                ? 'bg-[#292527] text-white shadow-xs'
                                : 'bg-[#F0E6E8]/70 text-[#292527] group-hover:bg-[#E8AAB7] group-hover:text-white'
                            }`}>
                              {isActive ? (
                                <Play size={13} className="fill-current animate-pulse" />
                              ) : (
                                String(idx + 1).padStart(2, '0')
                              )}
                            </div>

                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <h5 className={`text-xs sm:text-sm font-semibold truncate ${
                                  isActive ? 'text-[#292527]' : 'text-[#292527] group-hover:text-[#292527]'
                                }`}>
                                  {ep.title}
                                </h5>
                                {isActive && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#E8AAB7]/20 text-[#292527]">
                                    Đang chọn
                                  </span>
                                )}
                              </div>
                              {ep.description && (
                                <p className="text-[11px] text-[#777174] line-clamp-1 leading-relaxed">
                                  {ep.description}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                            {ep.duration && (
                              <span className="text-[11px] text-[#777174] font-mono flex items-center gap-1">
                                <Clock size={11} />
                                <span>{ep.duration}</span>
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveEpisodeId(ep.id);
                                setHasUserSwitchedEpisode(true);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                                isActive
                                  ? 'bg-[#292527] text-white shadow-2xs'
                                  : 'bg-[#F0E6E8]/60 hover:bg-[#E8AAB7] hover:text-white text-[#292527]'
                              }`}
                            >
                              <Play size={11} className={isActive ? 'fill-current' : ''} />
                              <span>
                                {isActive
                                  ? epPlayback.canPlayInApp
                                    ? 'Đang chọn phát'
                                    : 'Đang xem'
                                  : epPlayback.canPlayInApp
                                    ? 'Phát tập này'
                                    : 'Xem thông tin'}
                              </span>
                            </button>

                            {ep.sourceUrl && (
                              <a
                                href={ep.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="Mở trang tập gốc"
                                className="p-1.5 text-[#777174] hover:text-[#292527] hover:bg-[#F0E6E8]/40 rounded-md transition-colors"
                              >
                                <ExternalLink size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Collection Source Link Footer */}
                <div className="p-4 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#777174]">
                  <div className="flex items-center gap-2">
                    <Library size={15} className="text-[#E8AAB7] shrink-0" />
                    <span>Nguồn phát hành chính thức: <strong>{item.sourceName}</strong></span>
                  </div>
                  {directLink && (
                    <a
                      href={directLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-[#292527] font-medium hover:text-[#E8AAB7] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Khám phá trọn bộ trên {item.sourceName}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* B. COLLECTION CARD CHO CÁC MỤC KHÔNG CÓ DANH SÁCH TẬP RIÊNG */}
            {item.type === 'collection' && !hasEpisodes && (
              <div className="space-y-4">
                <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-[#F0E6E8] relative bg-[#FFFDFD]">
                  <SafeImage
                    src={resolvedPhoto}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={item.title}
                    fallbackCategory="Tuyển tập"
                    useLocalFallback={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end p-5 sm:p-7">
                    <div className="space-y-1.5">
                      <span className="px-2.5 py-0.5 rounded bg-white/20 backdrop-blur-xs text-white text-[11px] font-medium border border-white/30">
                        Tuyển tập chính thức
                      </span>
                      <p className="text-white text-xs sm:text-sm font-serif italic max-w-xl leading-relaxed">
                        "{item.description}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-xs text-[#777174]">
                    <div className="font-semibold text-[#292527] text-sm flex items-center gap-2">
                      <Library size={16} className="text-[#E8AAB7]" />
                      <span>Truy cập tuyển tập đầy đủ trên {item.sourceName}</span>
                    </div>
                    <p className="leading-relaxed">
                      Để khám phá trọn vẹn tất cả các bài nói chuyện, tập podcast và nội dung cập nhật liên tục, mời bạn truy cập trang chuyên mục gốc.
                    </p>
                  </div>

                  <a
                    href={directLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-95"
                  >
                    <span>{actionText}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            )}

            {/* B. VIDEO (YOUTUBE HOẶC TED EMBED) */}
            {item.type === 'video' && !hasEpisodes && (
              <div className="space-y-3">
                {item.embedUrl ? (
                  <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md border border-[#F0E6E8]">
                    <iframe
                      src={item.embedUrl}
                      title={item.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-[#FFFDFD] border border-[#F0E6E8] space-y-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#E8AAB7]/20 text-[#292527] mx-auto flex items-center justify-center">
                      <Tv size={24} />
                    </div>
                    <div className="max-w-md mx-auto space-y-1">
                      <h4 className="text-sm font-semibold text-[#292527]">
                        Video trên nền tảng nguồn {item.sourceName}
                      </h4>
                      <p className="text-xs text-[#777174] leading-relaxed">
                        Nội dung video này hiện có trên website chính thức của {item.sourceName}. Bạn có thể theo dõi toàn bộ tóm tắt và câu hỏi phản tư bên dưới, hoặc mở xem trực tiếp bài nói chuyện.
                      </p>
                    </div>
                    <a
                      href={directLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors cursor-pointer shadow-xs active:scale-95"
                    >
                      <span>{actionText}</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* C. PODCAST & AUDIO PLAYER (4-STATE AUTOMATIC CLASSIFICATION) */}
            {(item.type === 'podcast' || itemPlayback.hasDirectAudio) && !hasEpisodes && (
              <div className="space-y-3">
                {/* Dual-mode switcher when podcast provides BOTH official TED/other embed and verified direct MP3 */}
                {itemPlayback.hasDirectAudio && itemPlayback.hasOfficialEmbed && (
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFDFD] px-4 py-2.5 rounded-xl border border-[#F0E6E8] text-xs">
                    <span className="text-[#777174] font-medium">
                      Tập này hỗ trợ cả trình phát âm thanh trực tiếp và trình phát chính thức của TED:
                    </span>
                    <div className="inline-flex items-center gap-1 bg-white p-1 rounded-lg border border-[#F0E6E8]">
                      <button
                        type="button"
                        onClick={() => setPreferredPlayerMode('audio')}
                        className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                          preferredPlayerMode === 'audio'
                            ? 'bg-[#E8AAB7] text-[#292527] font-semibold'
                            : 'text-[#777174] hover:text-[#292527]'
                        }`}
                      >
                        Trình phát VERATIS Audio
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreferredPlayerMode('embed')}
                        className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                          preferredPlayerMode === 'embed'
                            ? 'bg-[#E8AAB7] text-[#292527] font-semibold'
                            : 'text-[#777174] hover:text-[#292527]'
                        }`}
                      >
                        Trình phát TED Embed
                      </button>
                    </div>
                  </div>
                )}

                {itemPlayback.hasDirectAudio &&
                itemPlayback.resolvedAudioUrl &&
                (preferredPlayerMode === 'audio' || !itemPlayback.hasOfficialEmbed) ? (
                  <VeratisAudioPlayer
                    audioUrl={itemPlayback.resolvedAudioUrl}
                    title={item.title}
                    sourceName={item.sourceName}
                    durationHint={item.duration}
                    sourceUrl={itemPlayback.externalUrl}
                    transcriptUrl={item.transcriptUrl}
                    autoPlay={false}
                  />
                ) : itemPlayback.hasOfficialEmbed && itemPlayback.resolvedEmbedUrl ? (
                  itemPlayback.embedProvider === 'ted' ? (
                    <div className="space-y-2">
                      <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md border border-[#F0E6E8]">
                        <iframe
                          src={itemPlayback.resolvedEmbedUrl}
                          title={item.title}
                          className="w-full h-full border-0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#777174] px-1">
                        <span>Phát trực tiếp qua trình phát chính thức của TED</span>
                        <div className="flex items-center gap-3">
                          {item.transcriptUrl && (
                            <a
                              href={item.transcriptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#292527] hover:text-[#E8AAB7] font-medium inline-flex items-center gap-1"
                            >
                              <FileText size={11} className="text-[#E8AAB7]" />
                              <span>Đọc transcript chính thức</span>
                              <ExternalLink size={10} />
                            </a>
                          )}
                          {itemPlayback.externalUrl && (
                            <a
                              href={itemPlayback.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#292527] hover:underline font-medium inline-flex items-center gap-1"
                            >
                              <span>{itemPlayback.externalLabel}</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : itemPlayback.embedProvider === 'youtube' ? (
                    <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md border border-[#F0E6E8]">
                      <iframe
                        src={itemPlayback.resolvedEmbedUrl}
                        title={item.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="w-full rounded-2xl overflow-hidden bg-[#FFFDFD] border border-[#F0E6E8] p-1.5 shadow-xs">
                        <iframe
                          src={itemPlayback.resolvedEmbedUrl}
                          width="100%"
                          height="232"
                          frameBorder="0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          title={item.title}
                          className="rounded-xl w-full"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-[#777174] px-1">
                        <span>Phát qua trình phát Spotify Embed</span>
                        {itemPlayback.externalUrl && (
                          <a
                            href={itemPlayback.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#1DB954] hover:underline font-medium inline-flex items-center gap-1"
                          >
                            <span>Mở trực tiếp trên Spotify</span>
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                  )
                ) : itemPlayback.classification === 'unavailable' ? (
                  <div className="p-6 rounded-2xl bg-[#fff5f6] border border-[#f5c2cd] space-y-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-white text-[#9b2c43] border border-[#f5c2cd] mx-auto flex items-center justify-center">
                      <AlertCircle size={22} />
                    </div>
                    <div className="max-w-md mx-auto space-y-1.5">
                      <h4 className="text-sm font-semibold text-[#9b2c43]">
                        {itemPlayback.noticeTitle}
                      </h4>
                      <p className="text-xs text-[#777174] leading-relaxed">
                        {itemPlayback.noticeDescription}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      {itemPlayback.externalUrl && (
                        <a
                          href={itemPlayback.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors shadow-xs"
                        >
                          <span>Kiểm tra nguồn gốc</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                      {item.transcriptUrl && (
                        <a
                          href={item.transcriptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-colors shadow-xs"
                        >
                          <FileText size={14} className="text-[#E8AAB7]" />
                          <span>Đọc transcript chính thức</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-[#FFFDFD] border border-[#F0E6E8] space-y-4 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#E8AAB7]/20 text-[#292527] mx-auto flex items-center justify-center">
                      <Headphones size={24} />
                    </div>
                    <div className="max-w-md mx-auto space-y-1.5">
                      <h4 className="text-sm font-semibold text-[#292527]">
                        {itemPlayback.noticeTitle}
                      </h4>
                      <p className="text-xs text-[#777174] leading-relaxed">
                        {itemPlayback.noticeDescription}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      {itemPlayback.externalUrl && (
                        <a
                          href={itemPlayback.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors shadow-xs"
                        >
                          <Headphones size={14} />
                          <span>{itemPlayback.externalLabel}</span>
                          <ExternalLink size={13} />
                        </a>
                      )}

                      {item.transcriptUrl && (
                        <a
                          href={item.transcriptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-colors shadow-xs"
                        >
                          <FileText size={14} className="text-[#E8AAB7]" />
                          <span>Đọc transcript chính thức</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* D. ARTICLE & STORY PHOTOGRAPHY BANNER */}
            {(item.type === 'article' || item.type === 'story') && !hasEpisodes && (
              <div className="space-y-3">
                <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-[#F0E6E8] relative bg-[#FFFDFD]">
                  <SafeImage
                    src={resolvedPhoto}
                    alt={item.title}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={item.title}
                    fallbackCategory={badgeLabel}
                    useLocalFallback={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent flex items-end p-5 sm:p-7">
                    <p className="text-white text-xs sm:text-sm font-serif italic max-w-xl leading-relaxed">
                      "{item.description}"
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#777174]">
                  <span className="flex items-center gap-2">
                    <BookOpen size={14} className="text-[#E8AAB7] shrink-0" />
                    <span>Bài đọc biên soạn & phân tích nhân văn dựa trên tư liệu từ <strong>{item.sourceName || 'nguồn báo chí'}</strong></span>
                  </span>
                  {directLink && (
                    <a
                      href={directLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-[#292527] font-medium hover:text-[#E8AAB7] flex items-center gap-1 transition-colors border-b border-dotted border-[#777174]"
                    >
                      <span>Xem bài gốc trên {item.sourceName || 'website'}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ========================================================================= */}
          {/* 4. EXPANDED FULL-LENGTH READING SECTION */}
          {/* ========================================================================= */}
          {item.content && (
            <div className="space-y-8 pt-4 border-t border-[#F0E6E8]">
              
              {/* Full Reading Narrative Body */}
              {item.content.readingSections && item.content.readingSections.length > 0 && (
                <div className="space-y-6 bg-[#FFFFFF] p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#F0E6E8] shadow-xs">
                  <div className="flex items-center justify-between border-b border-[#F0E6E8] pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="p-2 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527]">
                        <BookOpen size={18} className="text-[#E8AAB7]" />
                      </span>
                      <div>
                        <h2 className="text-base sm:text-lg font-serif font-semibold text-[#292527]">
                          Nội dung câu chuyện & Bài học nhân văn
                        </h2>
                        <p className="text-[11px] text-[#777174]">
                          Biên soạn & đúc kết giá trị sống dựa trên tư liệu xác thực từ {item.sourceName}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs text-[#777174] hidden sm:inline">
                      Thời lượng: {item.duration || '5-7 phút'}
                    </span>
                  </div>

                  {/* Narrative Subsections */}
                  <div className="space-y-8 pt-2">
                    {item.content.readingSections.map((sec, secIdx) => (
                      <article key={secIdx} className="space-y-3">
                        {sec.heading && (
                          <h3 className="text-base sm:text-lg font-serif font-semibold text-[#292527] flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#E8AAB7] shrink-0" />
                            <span>{sec.heading}</span>
                          </h3>
                        )}
                        <div className="space-y-3.5 text-[15px] sm:text-[16px] text-[#292527] leading-[1.85] font-sans">
                          {sec.paragraphs.map((para, pIdx) => (
                            <p key={pIdx} className="text-[#292527]">
                              {para}
                            </p>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Action button to open original full article or transcript */}
                  <div className="pt-4 border-t border-[#F0E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFDFD] p-4 rounded-xl">
                    <span className="text-xs text-[#777174]">
                      Để theo dõi toàn văn bài nói chuyện gốc hoặc xem nội dung có bản quyền từ {item.sourceName}:
                    </span>
                    <div className="flex items-center gap-2.5 shrink-0">
                      {item.transcriptUrl && (
                        <a
                          href={item.transcriptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8] text-xs font-medium rounded-xl transition-colors cursor-pointer"
                        >
                          <FileText size={12} className="text-[#E8AAB7]" />
                          <span>Đọc transcript</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                      {directLink && (
                        <a
                          href={directLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#292527] hover:bg-black text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
                        >
                          <span>{actionText}</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Tóm tắt cốt lõi */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                  <h3 className="text-xs font-semibold text-[#292527] uppercase tracking-wider">
                    Thông điệp & Tóm tắt cốt lõi
                  </h3>
                </div>
                <div className="text-[15px] sm:text-[16px] text-[#292527] leading-relaxed bg-[#FFFDFD] p-5 sm:p-6 rounded-2xl border border-[#F0E6E8] space-y-2">
                  <div className="flex items-start gap-3">
                    <Quote size={20} className="text-[#E8AAB7] shrink-0 mt-0.5" />
                    <p className="font-serif italic text-[#292527]">
                      {item.content.summary}
                    </p>
                  </div>
                </div>
              </div>

              {/* Các ý chính / Điểm nhìn nổi bật */}
              {item.content.editorialPoints && item.content.editorialPoints.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                    <h3 className="text-xs font-semibold text-[#292527] uppercase tracking-wider">
                      Điểm nhìn nổi bật
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {item.content.editorialPoints.map((pt, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] text-xs sm:text-sm text-[#292527] leading-relaxed space-y-2"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#FFFDFD] border border-[#F0E6E8] flex items-center justify-center text-[11px] font-semibold text-[#777174]">
                          0{idx + 1}
                        </span>
                        <p>{pt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Phân tích Giá trị sống */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                  <h3 className="text-xs font-semibold text-[#292527] uppercase tracking-wider">
                    Lăng kính 12 Giá trị sống
                  </h3>
                </div>
                <div className="p-5 sm:p-6 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] text-xs sm:text-sm text-[#292527] leading-relaxed space-y-2">
                  <div className="flex items-center gap-2">
                    <Compass size={16} className="text-[#E8AAB7]" />
                    <p className="font-serif italic text-[15px] text-[#777174]">
                      Liên kết với giá trị: <strong className="text-[#292527] not-italic">{item.valueTags ? item.valueTags.join(' · ') : item.valueName}</strong>
                    </p>
                  </div>
                  <p className="text-[#292527] leading-relaxed pt-1">
                    {item.content.valueAnalysis}
                  </p>
                </div>
              </div>

              {/* Câu hỏi suy ngẫm */}
              {item.content.reflectionQuestions && item.content.reflectionQuestions.length > 0 && (
                <div className="p-5 sm:p-6 bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] space-y-3">
                  <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm text-[#292527]">
                    <Lightbulb size={17} className="text-[#E8AAB7]" />
                    <span>Câu hỏi suy ngẫm cho bạn:</span>
                  </div>
                  <div className="space-y-2">
                    {item.content.reflectionQuestions.map((q, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-[#FFFFFF] rounded-xl border border-[#F0E6E8] text-xs sm:text-sm text-[#292527] font-serif italic leading-relaxed"
                      >
                        "{q}"
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Gợi ý thực hành */}
              {item.content.practicalExercise && (
                <div className="p-5 sm:p-6 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm text-[#292527]">
                    <Sparkles size={16} className="text-[#E8AAB7]" />
                    <span>Gợi ý thực hành trong đời sống:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#777174] leading-relaxed">
                    {item.content.practicalExercise}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* 5. RELATED CONTENT AT BOTTOM (NỘI DUNG LIÊN QUAN) */}
          {/* ========================================================================= */}
          {relatedItems.length > 0 && (
            <div className="pt-8 border-t border-[#F0E6E8] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#292527] uppercase tracking-wider">
                  Nội dung liên quan & Gợi ý tiếp theo
                </h3>
                <span className="text-xs text-[#777174]">
                  Cùng chủ đề và giá trị sống
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {relatedItems.map((relItem) => (
                  <div
                    key={relItem.id}
                    onClick={() => onSelectItem ? onSelectItem(relItem) : undefined}
                    className="p-3.5 rounded-xl border border-[#F0E6E8] bg-[#FFFDFD] hover:border-[#E8AAB7] transition-all cursor-pointer group space-y-2"
                  >
                    <div className="flex items-center justify-between text-[10px] text-[#777174]">
                      <span className="font-semibold text-[#292527] bg-white px-2 py-0.5 rounded border border-[#F0E6E8]">
                        {relItem.badgeLabel || relItem.topic}
                      </span>
                      <span>{relItem.duration || 'Xem chi tiết'}</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-medium text-[#292527] line-clamp-2 group-hover:text-[#292527]">
                      {relItem.title}
                    </h4>
                    <div className="flex items-center justify-between text-[11px] text-[#777174] pt-1">
                      <span>{relItem.valueName}</span>
                      <span className="text-[#E8AAB7] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 font-medium">
                        <span>Đọc tiếp</span>
                        <ArrowRight size={11} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 6. FOOTER: CITATION & CLOSE BUTTON */}
          {/* ========================================================================= */}
          <div className="pt-6 border-t border-[#F0E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#777174]">
              <span>Tư liệu được tuyển chọn phục vụ giáo dục nhận thức và phát triển giá trị sống cho thanh thiếu niên.</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {item.transcriptUrl && (
                <a
                  href={item.transcriptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-[#FFFDFD] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText size={13} className="text-[#E8AAB7]" />
                  <span>Đọc transcript</span>
                  <ExternalLink size={12} />
                </a>
              )}

              {directLink && (
                <a
                  href={directLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{actionText} ({item.sourceName || 'nguồn'})</span>
                  <ExternalLink size={13} />
                </a>
              )}

              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
