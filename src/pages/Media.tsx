import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { storageService } from '../services/storageService';
import { MediaItem, ValueId } from '../types';
import { VALUES_DATA } from '../data/values';
import { APP_PHOTOS } from '../data/photos';
import { SectionHeader } from '../components/Editorial/SectionHeader';
import { MediaCard } from '../components/Editorial/MediaCard';
import { PodcastCard } from '../components/Editorial/PodcastCard';
import { MediaViewerModal } from '../components/Media/MediaViewerModal';
import {
  isValidDirectAudioUrl,
  resolveOfficialEmbedUrl
} from '../utils/mediaPlayback';
import {
  Plus,
  Filter,
  X,
  Sparkles,
  Headphones,
  Tv,
  FileText,
  BookOpen,
  Library,
  Search,
  RotateCcw,
  Heart,
  Compass
} from 'lucide-react';

export const Media: React.FC = () => {
  const { showToast } = useApp();
  const [mediaList, setMediaList] = useState<MediaItem[]>(() => storageService.getMedia());

  // 3 Thematic Categories: 'all' | 'inspirational-story' | 'podcast-thoughts' | 'role-models'
  const [selectedTheme, setSelectedTheme] = useState<'all' | 'inspirational-story' | 'podcast-thoughts' | 'role-models'>('all');
  
  // Format filter: 'all' | 'podcast' | 'article' | 'story' | 'video' | 'collection'
  const [selectedFormat, setSelectedFormat] = useState<'all' | 'podcast' | 'article' | 'story' | 'video' | 'collection'>('all');
  
  // Living value filter
  const [selectedValueFilter, setSelectedValueFilter] = useState<string>('all');
  
  // Search query
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive viewer modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeMediaItem, setActiveMediaItem] = useState<MediaItem | null>(null);

  // Form state for adding custom media
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'video' | 'podcast' | 'article' | 'story' | 'collection'>('story');
  const [url, setUrl] = useState('');
  const [topic, setTopic] = useState('');
  const [valueId, setValueId] = useState<ValueId>('yeu-thuong');
  const [notes, setNotes] = useState('');

  // Handle add custom media
  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    const valObj = VALUES_DATA.find((v) => v.id === valueId);
    const trimmedUrl = url.trim();
    const directAudio = isValidDirectAudioUrl(trimmedUrl) ? trimmedUrl : undefined;
    const embedInfo = resolveOfficialEmbedUrl(undefined, trimmedUrl);
    const embedUrl = embedInfo.embedUrl || undefined;
    const isTedUrl = /ted\.com|acast\.com/i.test(trimmedUrl);

    const detectedSourceName =
      embedInfo.provider === 'youtube'
        ? 'YouTube'
        : embedInfo.provider === 'spotify'
          ? 'Spotify'
          : isTedUrl
            ? 'TED Podcasts'
            : directAudio
              ? 'Luồng âm thanh trực tiếp'
              : 'Website liên kết';

    storageService.addMedia({
      title: title.trim(),
      type,
      category: type === 'podcast' ? 'podcast-thoughts' : 'inspirational-story',
      badgeLabel: type === 'podcast' ? 'Podcast' : type === 'collection' ? 'Tuyển tập' : type === 'video' ? 'Video' : 'Bài đọc',
      actionText: type === 'podcast' ? 'Nghe podcast' : type === 'collection' ? 'Khám phá tuyển tập' : type === 'video' ? 'Xem video' : 'Đọc câu chuyện',
      url: trimmedUrl,
      sourceUrl: trimmedUrl,
      embedUrl,
      audioUrl: directAudio,
      provider:
        embedInfo.provider === 'youtube'
          ? 'youtube'
          : embedInfo.provider === 'spotify'
            ? 'spotify'
            : isTedUrl
              ? 'ted'
              : 'other',
      topic: topic.trim() || 'Học tập & Giá trị sống',
      valueId,
      valueName: valObj?.name || 'Giá trị sống',
      valueTags: [valObj?.name || 'Giá trị sống'],
      author: 'Cộng đồng đóng góp',
      sourceName: detectedSourceName,
      duration: type === 'article' || type === 'story' ? '5 phút đọc' : '15:00',
      description: notes.trim() || 'Tài nguyên được đóng góp cho thư viện Media & Podcast.',
      date: 'Vừa xong',
      verificationStatus: directAudio || embedUrl ? 'verified' : 'discovery_hub',
      sourceVerified: Boolean(directAudio || embedUrl),
      content: {
        summary: notes.trim() || 'Nội dung chia sẻ từ cộng đồng về bài học cuộc sống.',
        valueAnalysis: `Nội dung liên kết chặt chẽ với giá trị ${valObj?.name || 'Giá trị sống'}.`,
        reflectionQuestions: [
          'Bài học sâu sắc nhất bạn rút ra từ tư liệu này là gì?',
          'Làm thế nào để bạn áp dụng góc nhìn này vào các mối quan hệ hàng ngày?'
        ],
        practicalExercise: 'Dành 5 phút suy ngẫm và thực hành một việc làm nhỏ liên quan đến bài học này.'
      }
    });

    setMediaList(storageService.getMedia());
    setIsAddModalOpen(false);
    setTitle('');
    setUrl('');
    setTopic('');
    setNotes('');
    showToast('✨ Đã thêm nội dung mới vào Media & Podcast!');
  };

  // Filter items based on Theme, Format, Living Value, and Search Query
  const filteredItems = mediaList.filter((m) => {
    // 1. Filter by 3 Thematic Categories
    const matchesTheme =
      selectedTheme === 'all' || m.category === selectedTheme;

    // 2. Filter by Format: 'all' | 'podcast' | 'article' | 'story' | 'video' | 'collection'
    const matchesFormat =
      selectedFormat === 'all' ||
      (selectedFormat === 'podcast' && (m.type === 'podcast' || m.badgeLabel === 'Podcast')) ||
      (selectedFormat === 'article' && (m.type === 'article' || m.badgeLabel === 'Bài đọc')) ||
      (selectedFormat === 'story' && (m.type === 'story' || m.badgeLabel === 'Truyện kể')) ||
      (selectedFormat === 'video' && (m.type === 'video' || m.badgeLabel === 'Video')) ||
      (selectedFormat === 'collection' && (m.type === 'collection' || m.isCollection || m.badgeLabel === 'Tuyển tập'));

    // 3. Filter by Living Value
    const matchesValue =
      selectedValueFilter === 'all' ||
      m.valueId === selectedValueFilter ||
      (m.relatedValues && m.relatedValues.includes(selectedValueFilter));

    // 4. Search Query Match
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.author.toLowerCase().includes(q) ||
      (m.topic && m.topic.toLowerCase().includes(q)) ||
      (m.sourceName && m.sourceName.toLowerCase().includes(q)) ||
      (m.valueTags && m.valueTags.some((t) => t.toLowerCase().includes(q))) ||
      (m.relatedValues && m.relatedValues.some((r) => r.toLowerCase().includes(q)));

    return matchesTheme && matchesFormat && matchesValue && matchesSearch;
  });

  // Photo resolution helper
  const getItemPhoto = (item: MediaItem, index: number) => {
    if (item.photoUrl) return item.photoUrl;
    if (item.imageUrl) return item.imageUrl;
    if (item.valueId && APP_PHOTOS.values[item.valueId]) {
      return APP_PHOTOS.values[item.valueId];
    }
    const editorialPhotos = [
      APP_PHOTOS.editorial.gardenCourtyard,
      APP_PHOTOS.editorial.readingReflection,
      APP_PHOTOS.editorial.natureDialogue,
      APP_PHOTOS.editorial.reflectiveWater,
      APP_PHOTOS.editorial.youthWalkingPath
    ];
    return editorialPhotos[index % editorialPhotos.length];
  };

  // Specific content collections for featured spotlights
  const podcastEpisodes = mediaList.filter((m) => m.type === 'podcast');
  const featuredPodcast = podcastEpisodes[0] || mediaList[0];
  const featuredStory = mediaList[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 animate-in fade-in duration-300 font-sans">
      {/* ========================================================================= */}
      {/* 1. HERO: MEDIA & PODCAST + ASYMMETRIC EDITORIAL SPOTLIGHT */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <SectionHeader
          kicker="Thư viện âm thanh & suy ngẫm"
          title="Media & Podcast"
          description="Khám phá các câu chuyện người thật việc thật, thanh âm podcast chiêm nghiệm và những tấm gương sống đẹp truyền cảm hứng cho thanh thiếu niên."
          action={
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
            >
              <Plus size={15} />
              <span>Đóng góp nội dung</span>
            </button>
          }
        />

        {/* Featured Editorial Spotlight Card */}
        {featuredStory && (
          <MediaCard
            item={featuredStory}
            photoUrl={getItemPhoto(featuredStory, 0)}
            featured={true}
            onClick={() => setActiveMediaItem(featuredStory)}
          />
        )}
      </section>

      {/* ========================================================================= */}
      {/* 2. DEDICATED SECTION: PODCAST SPOTLIGHT */}
      {/* ========================================================================= */}
      {featuredPodcast && (
        <section className="space-y-6 pt-2">
          <SectionHeader
            kicker="Thanh âm chiêm nghiệm"
            title="Podcast & Radio Chọn Lọc"
            description="Những đối thoại sâu lắng, những lá thư mộc mạc và sự tĩnh tại nội tâm của người trẻ."
          />

          <PodcastCard
            item={featuredPodcast}
            photoUrl={getItemPhoto(featuredPodcast, 1)}
            onOpenViewer={() => setActiveMediaItem(featuredPodcast)}
          />
        </section>
      )}

      {/* ========================================================================= */}
      {/* 3. MAGAZINE-STYLE MEDIA LIBRARY & 3 THEMATIC FILTERS */}
      {/* ========================================================================= */}
      <section className="space-y-6 pt-4">
        
        {/* Section Header */}
        <div className="space-y-1">
          <span className="text-[11px] font-semibold text-[#777174] uppercase tracking-wider">
            Thư viện tác phẩm & chuyên đề
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#292527]">
            Khám phá theo chuyên đề
          </h2>
        </div>

        {/* ======================================================================= */}
        {/* TOP LEVEL: 3 CHỦ ĐỀ CHÍNH THEO YÊU CẦU */}
        {/* ======================================================================= */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] shadow-xs">
          {[
            {
              id: 'all',
              label: 'Tất cả nội dung',
              icon: Sparkles,
              count: mediaList.length
            },
            {
              id: 'inspirational-story',
              label: 'Câu chuyện truyền cảm hứng',
              icon: Heart,
              count: mediaList.filter((m) => m.category === 'inspirational-story').length
            },
            {
              id: 'podcast-thoughts',
              label: 'Tâm sự & Podcast',
              icon: Headphones,
              count: mediaList.filter((m) => m.category === 'podcast-thoughts').length
            },
            {
              id: 'role-models',
              label: 'Tấm gương sống đẹp',
              icon: Compass,
              count: mediaList.filter((m) => m.category === 'role-models').length
            }
          ].map((tab) => {
            const isActive = selectedTheme === tab.id;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTheme(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#E8AAB7] text-[#292527] font-semibold shadow-xs'
                    : 'text-[#777174] hover:text-[#292527] hover:bg-white'
                }`}
              >
                <TabIcon size={14} className={isActive ? 'text-[#292527]' : 'text-[#E8AAB7]'} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    isActive ? 'bg-white/70 text-[#292527]' : 'bg-[#FFFFFF] text-[#777174] border border-[#F0E6E8]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ======================================================================= */}
        {/* SUB LEVEL: FORMAT FILTER, LIVING VALUE FILTER & SEARCH BOX */}
        {/* ======================================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#F0E6E8]">
          
          {/* Format Tabs: Tất cả, Podcast, Bài đọc, Truyện kể, Video, Tuyển tập */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'podcast', label: 'Podcast' },
              { id: 'article', label: 'Bài đọc' },
              { id: 'story', label: 'Truyện kể' },
              { id: 'video', label: 'Video' },
              { id: 'collection', label: 'Tuyển tập' }
            ].map((fmt) => {
              const isFmtActive = selectedFormat === fmt.id;
              return (
                <button
                  key={fmt.id}
                  onClick={() => setSelectedFormat(fmt.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isFmtActive
                      ? 'bg-[#292527] text-white shadow-xs font-semibold'
                      : 'text-[#777174] hover:text-[#292527] bg-[#FFFDFD] border border-[#F0E6E8]'
                  }`}
                >
                  {fmt.label}
                </button>
              );
            })}
          </div>

          {/* Value Filter & Keyword Search */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Box */}
            <div className="relative flex-1 sm:w-56">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777174]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhân vật, bài học..."
                className="w-full pl-8 pr-7 py-1.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder:text-[#777174]/70 focus:outline-none focus:border-[#E8AAB7]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#777174] hover:text-[#292527] p-0.5"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Filter by Living Value */}
            <div className="flex items-center gap-2 shrink-0">
              <Filter size={13} className="text-[#777174]" />
              <select
                value={selectedValueFilter}
                onChange={(e) => setSelectedValueFilter(e.target.value)}
                className="px-3 py-1.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs font-medium text-[#292527] focus:outline-none focus:border-[#E8AAB7] cursor-pointer"
              >
                <option value="all">Tất cả 12 giá trị sống</option>
                {VALUES_DATA.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Filters button if any active */}
            {(selectedTheme !== 'all' || selectedFormat !== 'all' || selectedValueFilter !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedTheme('all');
                  setSelectedFormat('all');
                  setSelectedValueFilter('all');
                  setSearchQuery('');
                }}
                title="Đặt lại bộ lọc"
                className="p-1.5 text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD] rounded-lg border border-[#F0E6E8] transition-colors cursor-pointer"
              >
                <RotateCcw size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Empty state notice if filtered out */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8]">
            <p className="text-sm text-[#777174]">Không có nội dung nào phù hợp với bộ lọc hoặc từ khóa đã chọn.</p>
            <button
              onClick={() => {
                setSelectedTheme('all');
                setSelectedFormat('all');
                setSelectedValueFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#292527] text-white rounded-xl text-xs font-medium cursor-pointer"
            >
              Đặt lại tất cả bộ lọc
            </button>
          </div>
        ) : (
          /* Magazine Grid: 3 columns desktop, gap 24px */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <MediaCard
                key={item.id}
                item={item}
                photoUrl={getItemPhoto(item, idx)}
                onClick={() => setActiveMediaItem(item)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* 4. REAL INTERACTIVE MEDIA VIEWER MODAL */}
      {/* ========================================================================= */}
      {activeMediaItem && (
        <MediaViewerModal
          item={activeMediaItem}
          photoUrl={getItemPhoto(activeMediaItem, 0)}
          allItems={mediaList}
          onSelectItem={(selectedItem) => setActiveMediaItem(selectedItem)}
          onClose={() => setActiveMediaItem(null)}
        />
      )}

      {/* ========================================================================= */}
      {/* 5. ADD CUSTOM MEDIA CONTRIBUTION MODAL */}
      {/* ========================================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-[#FFFFFF] rounded-2xl max-w-lg w-full p-6 border border-[#F0E6E8] shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0E6E8]">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#E8AAB7]" />
                <h3 className="text-base font-semibold text-[#292527]">
                  Đóng góp tài nguyên Media & Podcast
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-[#777174] hover:text-[#292527] p-1"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddMedia} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold text-[#292527]">Tiêu đề tài nguyên *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Podcast Gieo mầm tử tế - Tập 5"
                  className="w-full px-3 py-2 bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] focus:outline-none focus:border-[#E8AAB7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#292527]">Loại nội dung</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] focus:outline-none focus:border-[#E8AAB7]"
                  >
                    <option value="story">Câu chuyện</option>
                    <option value="podcast">Podcast</option>
                    <option value="article">Bài viết</option>
                    <option value="collection">Tuyển tập</option>
                    <option value="video">Video</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#292527]">Giá trị liên kết</label>
                  <select
                    value={valueId}
                    onChange={(e) => setValueId(e.target.value as ValueId)}
                    className="w-full px-3 py-2 bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] focus:outline-none focus:border-[#E8AAB7]"
                  >
                    {VALUES_DATA.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#292527]">Đường dẫn (URL nguồn / Spotify / YouTube / Báo chí) *</label>
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://open.spotify.com/... hoặc https://vtv.vn/..."
                  className="w-full px-3 py-2 bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] focus:outline-none focus:border-[#E8AAB7]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#292527]">Chủ đề chính</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ví dụ: Lối sống đẹp, Tình thương gia đình"
                  className="w-full px-3 py-2 bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] focus:outline-none focus:border-[#E8AAB7]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#292527]">Ghi chú & Tóm lược cảm nghĩ</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Chia sẻ lý do bạn thấy tài nguyên này ý nghĩa đối với bạn bè..."
                  className="w-full px-3 py-2 bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] focus:outline-none focus:border-[#E8AAB7] resize-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#F0E6E8]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-[#F0E6E8] text-[#777174] hover:text-[#292527] rounded-xl text-xs font-medium cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium cursor-pointer transition-colors shadow-xs active:scale-95"
                >
                  Thêm vào thư viện
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
