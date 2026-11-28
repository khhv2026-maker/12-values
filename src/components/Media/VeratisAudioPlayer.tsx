import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  Volume1,
  VolumeX,
  RotateCcw,
  RotateCw,
  Headphones,
  ExternalLink,
  FileText,
  AlertCircle,
  Loader2,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

export type AudioPlayerStatus = 'loading' | 'ready' | 'playing' | 'paused' | 'ended' | 'error';

interface VeratisAudioPlayerProps {
  audioUrl: string;
  title: string;
  sourceName?: string;
  durationHint?: string;
  sourceUrl?: string | null;
  transcriptUrl?: string | null;
  autoPlay?: boolean;
  onStatusChange?: (status: AudioPlayerStatus) => void;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const VeratisAudioPlayer: React.FC<VeratisAudioPlayerProps> = ({
  audioUrl,
  title,
  sourceName,
  durationHint,
  sourceUrl,
  transcriptUrl,
  autoPlay = false,
  onStatusChange
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [status, setStatus] = useState<AudioPlayerStatus>('loading');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.9);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isSeeking, setIsSeeking] = useState<boolean>(false);
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const updateStatus = (next: AudioPlayerStatus) => {
    setStatus(next);
    onStatusChange?.(next);
  };

  useEffect(() => {
    setStatus('loading');
    onStatusChange?.('loading');
    setCurrentTime(0);
    setDuration(0);
    setErrorMessage('');

    const el = audioRef.current;
    if (!el) return;
    el.volume = isMuted ? 0 : volume;
    el.muted = isMuted;
    el.load();

    if (autoPlay) {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browser blocked unmuted autoplay without direct gesture; stay ready cleanly
          updateStatus('ready');
        });
      }
    }
  }, [audioUrl, reloadNonce]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.muted = isMuted;
  }, [volume, isMuted]);

  const handleTogglePlay = async () => {
    const el = audioRef.current;
    if (!el || status === 'error') return;

    if (el.paused || el.ended) {
      if (el.readyState < 1) {
        updateStatus('loading');
      }
      try {
        await el.play();
      } catch (err) {
        const mediaErr = el.error;
        if (mediaErr) {
          setErrorMessage('Không thể tải luồng âm thanh từ máy chủ nguồn.');
          updateStatus('error');
        } else {
          setErrorMessage(
            err instanceof Error && err.name === 'NotSupportedError'
              ? 'Trình duyệt không hỗ trợ định dạng âm thanh này hoặc nguồn đã ngừng phản hồi.'
              : 'Không thể phát âm thanh lúc này. Vui lòng thử lại.'
          );
          if (err instanceof Error && err.name === 'NotSupportedError') {
            updateStatus('error');
          } else {
            updateStatus('paused');
          }
        }
      }
    } else {
      el.pause();
    }
  };

  const handleSeek = (nextTime: number) => {
    const el = audioRef.current;
    if (!el || !Number.isFinite(nextTime)) return;
    const clamped = Math.max(0, Math.min(nextTime, duration || 0));
    el.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const handleSkip = (deltaSeconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    const baseTime = Number.isFinite(el.currentTime) ? el.currentTime : currentTime;
    const maxTime = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : duration;
    const next = Math.max(0, Math.min(baseTime + deltaSeconds, maxTime || baseTime + deltaSeconds));
    el.currentTime = next;
    setCurrentTime(next);
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleRetry = () => {
    setReloadNonce((n) => n + 1);
  };

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  const statusMeta: Record<AudioPlayerStatus, { label: string; toneClass: string }> = {
    loading: {
      label: 'Đang tải luồng âm thanh...',
      toneClass: 'bg-[#FFFDFD] text-[#777174] border-[#F0E6E8]'
    },
    ready: {
      label: 'Sẵn sàng phát trực tiếp',
      toneClass: 'bg-[#f0f9f4] text-[#1b6b3e] border-[#d2edd9]'
    },
    playing: {
      label: 'Đang phát trực tiếp',
      toneClass: 'bg-[#E8AAB7]/20 text-[#292527] border-[#E8AAB7]/50'
    },
    paused: {
      label: 'Đang tạm dừng',
      toneClass: 'bg-[#FFFDFD] text-[#292527] border-[#F0E6E8]'
    },
    ended: {
      label: 'Đã phát xong tập',
      toneClass: 'bg-[#f0f9f4] text-[#1b6b3e] border-[#d2edd9]'
    },
    error: {
      label: 'Nguồn phát không khả dụng',
      toneClass: 'bg-[#fff5f6] text-[#9b2c43] border-[#f5c2cd]'
    }
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#FFFDFD] border border-[#F0E6E8] shadow-xs space-y-4 font-sans">
      {/* Hidden native audio element controlled by VERATIS UI */}
      <audio
        ref={audioRef}
        key={`${audioUrl}-${reloadNonce}`}
        preload="metadata"
        src={audioUrl}
        onLoadStart={() => {
          if (status !== 'playing') {
            updateStatus('loading');
          }
        }}
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
          if (el.paused && status === 'loading') {
            updateStatus('ready');
          }
        }}
        onCanPlay={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
          if (el.paused && status === 'loading') {
            updateStatus('ready');
          }
        }}
        onPlaying={() => updateStatus('playing')}
        onPause={(e) => {
          if (!e.currentTarget.ended && status !== 'error') {
            updateStatus('paused');
          }
        }}
        onWaiting={() => {
          if (status === 'playing') {
            updateStatus('loading');
          }
        }}
        onTimeUpdate={(e) => {
          if (!isSeeking) {
            setCurrentTime(e.currentTarget.currentTime);
          }
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onEnded={() => updateStatus('ended')}
        onError={() => {
          setErrorMessage(
            'Không thể kết nối tới tệp âm thanh gốc hoặc trình duyệt không phát được luồng này.'
          );
          updateStatus('error');
        }}
      />

      {/* Top Header & Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-[#E8AAB7]/20 border border-[#E8AAB7]/40 flex items-center justify-center shrink-0">
            <Headphones size={14} className="text-[#292527]" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-[#292527] truncate">
              Trình phát VERATIS · {sourceName || 'Podcast Audio'}
            </p>
            <p className="text-[11px] text-[#777174] truncate">{title}</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium shrink-0 ${statusMeta[status].toneClass}`}
        >
          {status === 'loading' && <Loader2 size={11} className="animate-spin" />}
          {status === 'playing' && (
            <span className="w-2 h-2 rounded-full bg-[#E8AAB7] animate-pulse" />
          )}
          {(status === 'ready' || status === 'ended') && <CheckCircle2 size={11} />}
          {status === 'error' && <AlertCircle size={11} />}
          <span>{statusMeta[status].label}</span>
        </span>
      </div>

      {/* Error Recovery View */}
      {status === 'error' ? (
        <div className="p-4 rounded-xl bg-white border border-[#f5c2cd] space-y-3">
          <div className="flex items-start gap-2.5 text-xs text-[#292527]">
            <AlertCircle size={16} className="text-[#9b2c43] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-[#9b2c43]">
                Nguồn âm thanh hiện không phản hồi hoặc không khả dụng
              </p>
              <p className="text-[#777174] leading-relaxed">
                {errorMessage ||
                  'Luồng phát thanh từ máy chủ gốc tạm thời gián đoạn. Bạn có thể thử tải lại hoặc nghe trực tiếp trên nền tảng phát hành.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#292527] hover:bg-black text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <RefreshCw size={12} />
              <span>Thử tải lại</span>
            </button>

            {sourceUrl && (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDFD] hover:border-[#E8AAB7] border border-[#F0E6E8] text-[#292527] text-xs font-medium transition-colors"
              >
                <span>Nghe trên {sourceName || 'trang gốc'}</span>
                <ExternalLink size={12} />
              </a>
            )}

            {transcriptUrl && (
              <a
                href={transcriptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFDFD] hover:border-[#E8AAB7] border border-[#F0E6E8] text-[#292527] text-xs font-medium transition-colors"
              >
                <FileText size={12} className="text-[#E8AAB7]" />
                <span>Đọc transcript chính thức</span>
                <ExternalLink size={11} />
              </a>
            )}
          </div>
        </div>
      ) : (
        /* Interactive Custom Audio Controls */
        <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#F0E6E8] space-y-3.5">
          {/* Progress Bar & Timecodes */}
          <div className="space-y-1.5">
            <div className="relative h-5 flex items-center">
              <div className="w-full h-1.5 rounded-full bg-[#F0E6E8] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E8AAB7] to-[#D9889B] transition-[width] duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <input
                type="range"
                aria-label="Tiến độ phát âm thanh"
                min={0}
                max={duration > 0 ? duration : 100}
                step={0.1}
                disabled={duration <= 0}
                value={duration > 0 ? currentTime : 0}
                onMouseDown={() => setIsSeeking(true)}
                onTouchStart={() => setIsSeeking(true)}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setCurrentTime(val);
                  if (!isSeeking) {
                    handleSeek(val);
                  }
                }}
                onMouseUp={(e) => {
                  setIsSeeking(false);
                  handleSeek(parseFloat(e.currentTarget.value));
                }}
                onTouchEnd={(e) => {
                  setIsSeeking(false);
                  handleSeek(parseFloat(e.currentTarget.value));
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
              />
              {duration > 0 && (
                <div
                  className="pointer-events-none absolute w-3.5 h-3.5 rounded-full bg-[#292527] border-2 border-white shadow-xs -translate-x-1/2 transition-[left] duration-150"
                  style={{ left: `${progressPercent}%` }}
                />
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-[#777174] tabular-nums">
              <span>{formatAudioTime(currentTime)}</span>
              <span>{duration > 0 ? formatAudioTime(duration) : durationHint || '--:--'}</span>
            </div>
          </div>

          {/* Transport + Volume Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Play / Pause & Skip 15s */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSkip(-15)}
                title="Lùi 15 giây"
                aria-label="Lùi 15 giây"
                className="p-2 rounded-xl bg-[#FFFDFD] hover:bg-[#F0E6E8]/60 border border-[#F0E6E8] text-[#292527] transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-medium"
              >
                <RotateCcw size={13} />
                <span>15s</span>
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={status === 'playing' ? 'Tạm dừng' : 'Phát âm thanh'}
                className="px-4 py-2.5 rounded-xl bg-[#292527] hover:bg-black text-white transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold shadow-xs active:scale-95"
              >
                {status === 'loading' ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : status === 'playing' ? (
                  <Pause size={15} className="fill-current" />
                ) : (
                  <Play size={15} className="fill-current" />
                )}
                <span>{status === 'playing' ? 'Tạm dừng' : 'Phát trực tiếp'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleSkip(15)}
                title="Tua tới 15 giây"
                aria-label="Tua tới 15 giây"
                className="p-2 rounded-xl bg-[#FFFDFD] hover:bg-[#F0E6E8]/60 border border-[#F0E6E8] text-[#292527] transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-medium"
              >
                <span>15s</span>
                <RotateCw size={13} />
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2 bg-[#FFFDFD] px-2.5 py-1.5 rounded-xl border border-[#F0E6E8]">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted || volume === 0 ? 'Bật âm thanh' : 'Tắt tiếng'}
                className="text-[#292527] hover:text-[#E8AAB7] transition-colors cursor-pointer p-0.5"
              >
                <VolumeIcon size={15} />
              </button>
              <input
                type="range"
                aria-label="Âm lượng"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-20 sm:w-24 h-1.5 accent-[#E8AAB7] cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#777174] px-1">
        <span>Âm thanh phát trực tiếp từ máy chủ phân phối chính thức của {sourceName || 'nhà phát hành'}</span>
        <div className="flex flex-wrap items-center gap-3">
          {transcriptUrl && (
            <a
              href={transcriptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#292527] hover:text-[#E8AAB7] transition-colors font-medium inline-flex items-center gap-1"
            >
              <FileText size={11} className="text-[#E8AAB7]" />
              <span>Đọc transcript chính thức</span>
              <ExternalLink size={10} />
            </a>
          )}
          {sourceUrl && (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#292527] hover:text-[#E8AAB7] transition-colors font-medium inline-flex items-center gap-1"
            >
              <span>Mở trang gốc</span>
              <ExternalLink size={10} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
