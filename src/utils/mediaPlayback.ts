import { MediaEpisode, MediaItem } from '../types';

export type PlaybackClassification =
  | 'direct_audio'
  | 'official_embed'
  | 'external_only'
  | 'unavailable';

export type EmbedProvider = 'ted' | 'spotify' | 'youtube' | null;

export interface PlaybackResolution {
  classification: PlaybackClassification;
  canPlayInApp: boolean;
  hasDirectAudio: boolean;
  hasOfficialEmbed: boolean;
  resolvedAudioUrl: string | null;
  resolvedEmbedUrl: string | null;
  embedProvider: EmbedProvider;
  externalUrl: string | null;
  externalLabel: string;
  statusBadgeText: string;
  noticeTitle: string;
  noticeDescription: string;
  unavailableReason?: string;
}

const AUDIO_EXTENSION_REGEX = /\.(mp3|m4a|aac|ogg|oga|wav|opus|flac)(\?.*)?$/i;
const WEBPAGE_EXTENSION_REGEX = /\.(html?|php|aspx?|jsp)(\?.*)?$/i;

const KNOWN_DIRECT_AUDIO_HOSTS = [
  'sphinx.acast.com',
  'media.vov.vn',
  'vov3.vov.vn',
  'videohtv.mediacdn.vn',
  'cdn-images.vtv.vn',
  'traffic.megaphone.fm',
  'dts.podtrac.com',
  'chrt.fm',
  'pdst.fm',
  'chtbl.com',
  'content.production.cdn.art19.com',
  'anchor.fm',
  'd3ctxlq1ktw2nl.cloudfront.net'
];

export function isValidHttpUrl(raw?: string | null): boolean {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  try {
    const parsed = new URL(trimmed);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      Boolean(parsed.hostname) &&
      parsed.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

export function isLikelyWebpageUrl(raw?: string | null): boolean {
  if (!isValidHttpUrl(raw)) return false;
  try {
    const parsed = new URL(raw!.trim());
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();

    if (AUDIO_EXTENSION_REGEX.test(path)) {
      return false;
    }

    if (WEBPAGE_EXTENSION_REGEX.test(path)) {
      return true;
    }

    if (
      host === 'www.ted.com' ||
      host === 'ted.com' ||
      host === 'ed.ted.com' ||
      host === 'blog.ted.com' ||
      host === 'audiocollective.ted.com' ||
      host === 'shows.acast.com' ||
      host === 'open.spotify.com' ||
      host === 'www.youtube.com' ||
      host === 'youtube.com' ||
      host === 'youtu.be' ||
      host === 'tuoitre.vn' ||
      host === 'vnexpress.net' ||
      host === 'vtv.vn' ||
      host === 'htv.com.vn' ||
      host === 'www.htv.com.vn'
    ) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

export function isValidDirectAudioUrl(raw?: string | null): boolean {
  if (!isValidHttpUrl(raw)) return false;
  const trimmed = raw!.trim();
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();

    // Never treat an HTML webpage or embed iframe as a direct audio stream
    if (path.includes('/embed/') || host === 'embed.ted.com') {
      return false;
    }
    if (isLikelyWebpageUrl(trimmed)) {
      return false;
    }

    // Explicit audio extension anywhere in pathname
    if (AUDIO_EXTENSION_REGEX.test(path)) {
      return true;
    }

    // Verified audio stream hosts with media endpoints
    if (KNOWN_DIRECT_AUDIO_HOSTS.includes(host)) {
      if (host === 'sphinx.acast.com') {
        return path.includes('/media') || path.endsWith('.mp3');
      }
      return true;
    }

    // Anchor / podcast enclosure query pattern
    if (path.includes('/podcast/play/') || parsed.searchParams.get('format') === 'mp3') {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

export interface EmbedResolveResult {
  embedUrl: string | null;
  provider: EmbedProvider;
  invalidExplicitEmbed: boolean;
}

export function resolveOfficialEmbedUrl(
  candidateEmbedUrl?: string | null,
  fallbackPageUrl?: string | null
): EmbedResolveResult {
  const tryParseEmbed = (
    raw: string,
    allowPageConversion: boolean
  ): { url: string; provider: EmbedProvider } | null => {
    if (!isValidHttpUrl(raw)) return null;
    try {
      const parsed = new URL(raw.trim());
      const host = parsed.hostname.toLowerCase();
      const path = parsed.pathname;

      // 1. TED official embed: https://embed.ted.com/talks/...
      if (host === 'embed.ted.com' && /^\/talks\/[^/]+/i.test(path)) {
        return {
          url: `https://embed.ted.com${path.replace(/\/+$/, '')}`,
          provider: 'ted'
        };
      }

      // Convert canonical TED talk page (ted.com/talks/<slug>) -> embed.ted.com/talks/<slug>
      // NOTE: Do NOT convert ted.com/podcasts/... or blog.ted.com/... because those are not embeddable talk players.
      if (
        allowPageConversion &&
        (host === 'www.ted.com' || host === 'ted.com') &&
        /^\/talks\/[^/]+/i.test(path)
      ) {
        const cleanTalkPath = path
          .replace(/\/transcript\/?$/i, '')
          .replace(/\/+$/, '');
        if (/^\/talks\/[^/]+$/i.test(cleanTalkPath)) {
          return {
            url: `https://embed.ted.com${cleanTalkPath}`,
            provider: 'ted'
          };
        }
      }

      // 2. Spotify official embed or convertible Spotify episode/show/track/playlist link
      if (host === 'open.spotify.com') {
        if (/^\/embed\/(episode|show|track|playlist|album)\/[A-Za-z0-9]+/i.test(path)) {
          return { url: parsed.toString(), provider: 'spotify' };
        }
        if (
          allowPageConversion &&
          /^\/(episode|show|track|playlist|album)\/[A-Za-z0-9]+/i.test(path)
        ) {
          return {
            url: `https://open.spotify.com/embed${path}${parsed.search}`,
            provider: 'spotify'
          };
        }
      }

      // 3. YouTube official embed or convertible watch/youtu.be link
      if (
        host === 'www.youtube.com' ||
        host === 'youtube.com' ||
        host === 'www.youtube-nocookie.com'
      ) {
        const embedMatch = path.match(/^\/embed\/([\w-]{11})/);
        if (embedMatch && embedMatch[1]) {
          return {
            url: `https://www.youtube.com/embed/${embedMatch[1]}`,
            provider: 'youtube'
          };
        }
        if (allowPageConversion) {
          const watchId = parsed.searchParams.get('v');
          if (watchId && /^[\w-]{11}$/.test(watchId)) {
            return {
              url: `https://www.youtube.com/embed/${watchId}`,
              provider: 'youtube'
            };
          }
          const shortPathMatch = path.match(/^\/(?:shorts|live|v)\/([\w-]{11})/);
          if (shortPathMatch && shortPathMatch[1]) {
            return {
              url: `https://www.youtube.com/embed/${shortPathMatch[1]}`,
              provider: 'youtube'
            };
          }
        }
      }

      if (allowPageConversion && host === 'youtu.be') {
        const ytMatch = path.match(/^\/([\w-]{11})/);
        if (ytMatch && ytMatch[1]) {
          return {
            url: `https://www.youtube.com/embed/${ytMatch[1]}`,
            provider: 'youtube'
          };
        }
      }

      return null;
    } catch {
      return null;
    }
  };

  let invalidExplicitEmbed = false;

  if (candidateEmbedUrl && candidateEmbedUrl.trim() !== '') {
    const parsedExplicit = tryParseEmbed(candidateEmbedUrl, true);
    if (parsedExplicit) {
      return {
        embedUrl: parsedExplicit.url,
        provider: parsedExplicit.provider,
        invalidExplicitEmbed: false
      };
    }
    invalidExplicitEmbed = true;
  }

  if (fallbackPageUrl && fallbackPageUrl.trim() !== '') {
    const parsedFallback = tryParseEmbed(fallbackPageUrl, true);
    if (parsedFallback) {
      return {
        embedUrl: parsedFallback.url,
        provider: parsedFallback.provider,
        invalidExplicitEmbed
      };
    }
  }

  return {
    embedUrl: null,
    provider: null,
    invalidExplicitEmbed
  };
}

function buildPlatformExternalLabel(sourceName?: string, externalUrl?: string | null): string {
  if (externalUrl) {
    try {
      const host = new URL(externalUrl).hostname.toLowerCase();
      if (host.includes('ted.com')) return 'Nghe trên TED';
      if (host.includes('acast.com')) return 'Mở trên Acast / TED';
      if (host.includes('spotify.com')) return 'Mở trên Spotify';
      if (host.includes('youtube.com') || host.includes('youtu.be')) return 'Mở trên YouTube';
    } catch {
      // ignore
    }
  }
  if (sourceName && /ted/i.test(sourceName)) return 'Nghe trên TED';
  return sourceName ? `Mở trên ${sourceName}` : 'Nghe tại nguồn chính thức';
}

export function resolvePlaybackSources(params: {
  audioUrl?: string | null;
  embedUrl?: string | null;
  sourceUrl?: string | null;
  url?: string | null;
  sourceName?: string;
  provider?: string;
  verificationStatus?: string;
  preferEmbed?: boolean;
}): PlaybackResolution {
  const {
    audioUrl,
    embedUrl,
    sourceUrl,
    url,
    sourceName,
    provider,
    verificationStatus,
    preferEmbed = false
  } = params;

  const candidateExternal = isValidHttpUrl(sourceUrl)
    ? sourceUrl!.trim()
    : isValidHttpUrl(url)
      ? url!.trim()
      : null;

  const explicitAudioProvided = Boolean(audioUrl && audioUrl.trim() !== '');
  const resolvedAudioUrl = isValidDirectAudioUrl(audioUrl)
    ? audioUrl!.trim()
    : isValidDirectAudioUrl(url)
      ? url!.trim()
      : null;
  const invalidExplicitAudio = explicitAudioProvided && !resolvedAudioUrl;

  const embedInfo = resolveOfficialEmbedUrl(embedUrl, candidateExternal);
  const hasDirectAudio = Boolean(resolvedAudioUrl);
  const hasOfficialEmbed = Boolean(embedInfo.embedUrl);

  const isTed =
    provider === 'ted' ||
    Boolean(sourceName && /ted/i.test(sourceName)) ||
    Boolean(candidateExternal && /ted\.com|acast\.com/i.test(candidateExternal));

  const externalLabel = buildPlatformExternalLabel(sourceName, candidateExternal);

  // 1. Direct HTML5 Audio (highest priority for podcast/audio items unless preferEmbed is explicitly requested)
  if (hasDirectAudio && (!preferEmbed || !hasOfficialEmbed)) {
    return {
      classification: 'direct_audio',
      canPlayInApp: true,
      hasDirectAudio: true,
      hasOfficialEmbed,
      resolvedAudioUrl,
      resolvedEmbedUrl: embedInfo.embedUrl,
      embedProvider: embedInfo.provider,
      externalUrl: candidateExternal,
      externalLabel,
      statusBadgeText: 'Phát trực tiếp trên VERATIS',
      noticeTitle: 'Trình phát âm thanh trực tiếp VERATIS',
      noticeDescription: `Nguồn âm thanh chính thức từ ${sourceName || (isTed ? 'TED Podcasts' : 'nhà phát hành')}.`
    };
  }

  // 2. Official Embed (TED Talk Embed, Spotify Embed, YouTube Embed)
  if (hasOfficialEmbed) {
    const providerTitle =
      embedInfo.provider === 'ted'
        ? 'Trình phát chính thức của TED'
        : embedInfo.provider === 'spotify'
          ? 'Trình phát Spotify Embed'
          : 'Trình phát YouTube Embed';
    return {
      classification: 'official_embed',
      canPlayInApp: true,
      hasDirectAudio,
      hasOfficialEmbed: true,
      resolvedAudioUrl,
      resolvedEmbedUrl: embedInfo.embedUrl,
      embedProvider: embedInfo.provider,
      externalUrl: candidateExternal,
      externalLabel,
      statusBadgeText: `Nhúng ${providerTitle}`,
      noticeTitle: providerTitle,
      noticeDescription: `Nội dung được phát trực tiếp qua trình phát chính thức của ${
        embedInfo.provider === 'ted'
          ? 'TED'
          : embedInfo.provider === 'spotify'
            ? 'Spotify'
            : 'YouTube'
      }.`
    };
  }

  // 3. Invalid or explicitly broken source detection -> 'unavailable'
  const rawProvidedUrl = sourceUrl || url || '';
  const hasInvalidProvidedPageUrl = Boolean(rawProvidedUrl.trim()) && !candidateExternal;

  if (
    invalidExplicitAudio ||
    embedInfo.invalidExplicitEmbed ||
    hasInvalidProvidedPageUrl ||
    !candidateExternal ||
    verificationStatus === 'needs_check'
  ) {
    let reason = 'Nguồn phát hiện không hợp lệ hoặc chưa sẵn sàng.';
    if (invalidExplicitAudio) {
      reason =
        'Đường dẫn tệp âm thanh được cung cấp không phải luồng âm thanh hợp lệ hoặc có thể là trang web HTML.';
    } else if (embedInfo.invalidExplicitEmbed) {
      reason = 'Liên kết trình phát nhúng không thuộc định dạng hỗ trợ hợp lệ.';
    } else if (!candidateExternal || hasInvalidProvidedPageUrl) {
      reason = 'Liên kết nguồn phát bị thiếu hoặc sai định dạng URL.';
    } else if (verificationStatus === 'needs_check') {
      reason = 'Liên kết nguồn phát này đang được kiểm tra lại tính khả dụng.';
    }

    return {
      classification: 'unavailable',
      canPlayInApp: false,
      hasDirectAudio: false,
      hasOfficialEmbed: false,
      resolvedAudioUrl: null,
      resolvedEmbedUrl: null,
      embedProvider: null,
      externalUrl: candidateExternal,
      externalLabel,
      statusBadgeText: 'Nguồn phát không khả dụng',
      noticeTitle: 'Nguồn phát hiện không khả dụng',
      noticeDescription: reason,
      unavailableReason: reason
    };
  }

  // 4. External Only (valid webpage on TED or official platform without public MP3/embed)
  return {
    classification: 'external_only',
    canPlayInApp: false,
    hasDirectAudio: false,
    hasOfficialEmbed: false,
    resolvedAudioUrl: null,
    resolvedEmbedUrl: null,
    embedProvider: null,
    externalUrl: candidateExternal,
    externalLabel,
    statusBadgeText: isTed ? 'Nghe trên nền tảng TED' : `Nghe trên ${sourceName || 'nền tảng gốc'}`,
    noticeTitle: isTed
      ? 'Tập này cần được nghe trực tiếp trên nền tảng TED'
      : `Nghe trực tiếp trên ${sourceName || 'nền tảng nguồn'}`,
    noticeDescription: isTed
      ? 'Nguồn phát gốc của tập này hiện chỉ hỗ trợ phát trên website TED Podcasts và chưa cung cấp tệp âm thanh hoặc trình phát nhúng công khai.'
      : `Nội dung này hiện chỉ hỗ trợ phát trên trang chính thức của ${sourceName || 'nhà phát hành'}.`
  };
}

export function classifyEpisodePlayback(
  episode: MediaEpisode,
  parentSourceUrl?: string,
  parentSourceName?: string,
  parentProvider?: string
): PlaybackResolution {
  const preferEmbed = episode.playbackType === 'youtube' || episode.playbackType === 'ted' || episode.playbackType === 'spotify';
  return resolvePlaybackSources({
    audioUrl: episode.audioUrl,
    embedUrl: episode.embedUrl,
    sourceUrl: episode.sourceUrl || parentSourceUrl,
    sourceName: parentSourceName,
    provider: parentProvider,
    preferEmbed
  });
}

export function classifyMediaPlayback(item: MediaItem): PlaybackResolution {
  if (item.episodes && item.episodes.length > 0) {
    const episodeResolutions = item.episodes.map((ep) =>
      classifyEpisodePlayback(ep, item.sourceUrl || item.url, item.sourceName, item.provider)
    );
    const firstPlayable =
      episodeResolutions.find((r) => r.classification === 'direct_audio') ||
      episodeResolutions.find((r) => r.classification === 'official_embed') ||
      episodeResolutions.find((r) => r.classification === 'external_only') ||
      episodeResolutions[0];

    if (firstPlayable) {
      return {
        ...firstPlayable,
        statusBadgeText:
          firstPlayable.classification === 'direct_audio'
            ? `Phát trực tiếp (${item.episodes.length} tập)`
            : firstPlayable.classification === 'official_embed'
              ? `Nhúng chính thức (${item.episodes.length} tập)`
              : firstPlayable.statusBadgeText
      };
    }
  }

  const preferEmbed = item.type === 'video';
  return resolvePlaybackSources({
    audioUrl: item.audioUrl,
    embedUrl: item.embedUrl,
    sourceUrl: item.sourceUrl,
    url: item.url,
    sourceName: item.sourceName,
    provider: item.provider,
    verificationStatus: item.verificationStatus,
    preferEmbed
  });
}
