import React, { useState } from 'react';
import { LivingValue } from '../types';
import { useApp } from '../context/AppContext';
import { APP_PHOTOS } from '../data/photos';
import { SafeImage } from '../components/Common/SafeImage';
import {
  ArrowLeft,
  X,
  Lightbulb,
  GraduationCap,
  Sparkles,
  BookOpen,
  Compass,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  HelpCircle,
  BookmarkCheck
} from 'lucide-react';

interface LessonDetailModalProps {
  value: LivingValue;
  onClose: () => void;
  onNavigateToPractice?: (situationId?: string) => void;
  isExpandedView?: boolean;
}

export const LessonDetailModal: React.FC<LessonDetailModalProps> = ({
  value,
  onClose,
  onNavigateToPractice,
  isExpandedView = false
}) => {
  const { markLessonComplete, user, openMentor } = useApp();
  const [activeTab, setActiveTab] = useState<'content' | 'story' | 'situations' | 'responsibility' | 'practical' | 'quiz'>('content');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const isCompleted = user?.completedLessons.includes(value.id as any);
  const photoUrl = APP_PHOTOS.values[value.id] || APP_PHOTOS.editorial.readingReflection;

  const toggleOption = (optId: string) => {
    if (quizSubmitted) return;
    if (selectedOptions.includes(optId)) {
      setSelectedOptions(selectedOptions.filter((id) => id !== optId));
    } else {
      setSelectedOptions([...selectedOptions, optId]);
    }
  };

  const handleFinishQuiz = () => {
    setQuizSubmitted(true);
    markLessonComplete(value.id);
  };

  const detailedStory = value.detailedStory || value.caseIllustration;

  return (
    <div
      className={
        isExpandedView
          ? "fixed inset-0 z-50 bg-[#FFFDFD] overflow-y-auto animate-in fade-in duration-200 font-sans"
          : "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-[#292527]/45 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto font-sans"
      }
    >
      <div
        className={
          isExpandedView
            ? "w-full min-h-screen bg-[#FFFDFD] flex flex-col justify-between"
            : "bg-[#FFFFFF] rounded-2xl max-w-4xl w-full shadow-2xl border border-[#F0E6E8] my-auto relative overflow-hidden flex flex-col max-h-[92vh]"
        }
      >
        {/* Top Sticky Bar: Return button and close button */}
        <div
          className={`bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#F0E6E8] shrink-0 sticky top-0 z-30 ${
            isExpandedView
              ? "px-4 sm:px-8 lg:px-12 py-4 shadow-[0_1px_10px_rgba(41,37,39,0.03)]"
              : "px-5 sm:px-8 py-3.5"
          }`}
        >
          <div className={`flex items-center justify-between ${isExpandedView ? "max-w-6xl mx-auto" : "w-full"}`}>
            <button
              onClick={onClose}
              className={`flex items-center gap-2 font-medium text-[#292527] hover:text-[#E8AAB7] transition-colors cursor-pointer group ${
                isExpandedView ? "text-sm sm:text-base py-1" : "text-xs sm:text-sm"
              }`}
            >
              <ArrowLeft size={isExpandedView ? 18 : 16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-semibold">&larr; Quay lại 12 giá trị sống</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 hover:bg-[#FFFDFD] border border-[#F0E6E8] hover:border-[#E8AAB7] rounded-full text-[#777174] hover:text-[#292527] transition-all cursor-pointer"
              aria-label="Đóng"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Value Hero Banner */}
        <div
          className={`bg-[#FFFFFF] border-b border-[#F0E6E8] shrink-0 ${
            isExpandedView
              ? "p-6 sm:p-10 lg:p-12 shadow-[0_2px_12px_rgba(41,37,39,0.02)]"
              : "p-5 sm:p-7 md:p-8"
          }`}
        >
          <div className={isExpandedView ? "max-w-6xl mx-auto space-y-8" : "space-y-6"}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
              <div
                className={`rounded-2xl overflow-hidden shrink-0 border border-[#F0E6E8] bg-[#FFFDFD] shadow-xs ${
                  isExpandedView
                    ? "w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40"
                    : "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl"
                }`}
              >
                <SafeImage
                  src={photoUrl}
                  alt={value.name}
                  className="w-full h-full object-cover object-center"
                  fallbackTitle={value.name}
                  fallbackCategory={value.englishName}
                  useLocalFallback={true}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#777174] mb-1.5">
                  <span>Không gian nhận thức</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{value.englishName}</span>
                  {isCompleted && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <span className="inline-flex items-center gap-1 text-[#292527] bg-[#FFFDFD] px-2.5 py-0.5 rounded-md border border-[#F0E6E8] text-xs font-normal">
                        <CheckCircle2 size={13} className="text-[#E8AAB7]" />
                        Đã phản tư
                      </span>
                    </>
                  )}
                </div>

                <h1
                  className={`font-serif font-medium text-[#292527] tracking-tight leading-[1.15] ${
                    isExpandedView
                      ? "text-3xl sm:text-4xl lg:text-5xl"
                      : "text-2xl sm:text-3xl md:text-4xl"
                  }`}
                >
                  {value.name}
                </h1>

                <p
                  className={`text-[#777174] mt-2 sm:mt-3 leading-relaxed ${
                    isExpandedView
                      ? "text-base sm:text-lg max-w-4xl"
                      : "text-xs sm:text-sm max-w-2xl"
                  }`}
                >
                  {value.shortDescription}
                </p>
              </div>
            </div>

            {/* 5 Standard Sections Navigation Tabs */}
            <div className="flex items-center gap-3 sm:gap-6 pt-4 border-t border-[#F0E6E8] overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('content')}
                className={`pb-2.5 font-medium transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                  isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                } ${
                  activeTab === 'content'
                    ? 'border-[#E8AAB7] text-[#292527] font-semibold'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                1. Định nghĩa
              </button>

              <button
                onClick={() => setActiveTab('story')}
                className={`pb-2.5 font-medium transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                  isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                } ${
                  activeTab === 'story'
                    ? 'border-[#E8AAB7] text-[#292527] font-semibold'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                2. Câu chuyện
              </button>

              <button
                onClick={() => setActiveTab('situations')}
                className={`pb-2.5 font-medium transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                  isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                } ${
                  activeTab === 'situations'
                    ? 'border-[#E8AAB7] text-[#292527] font-semibold'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                3. Tình huống
              </button>

              <button
                onClick={() => setActiveTab('responsibility')}
                className={`pb-2.5 font-medium transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                  isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                } ${
                  activeTab === 'responsibility'
                    ? 'border-[#E8AAB7] text-[#292527] font-semibold'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                4. Trách nhiệm / Nhận thức
              </button>

              <button
                onClick={() => setActiveTab('practical')}
                className={`pb-2.5 font-medium transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                  isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                } ${
                  activeTab === 'practical'
                    ? 'border-[#E8AAB7] text-[#292527] font-semibold'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                5. Ví dụ thực tế
              </button>

              <button
                onClick={() => setActiveTab('quiz')}
                className={`pb-2.5 font-medium transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 border-b-2 ${
                  isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                } ${
                  activeTab === 'quiz'
                    ? 'border-[#E8AAB7] text-[#292527] font-semibold'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                <span>Tự vấn & Trắc nghiệm</span>
                {isCompleted && <BookmarkCheck size={14} className="text-[#E8AAB7]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Content Body: Natural full scroll for isExpandedView or contained scroll for standard modal */}
        <div
          className={
            isExpandedView
              ? "p-6 sm:p-10 lg:p-12 space-y-8 flex-1 max-w-6xl mx-auto w-full"
              : "p-5 sm:p-7 md:p-8 overflow-y-auto space-y-6 flex-1"
          }
        >
          {/* ========================================================================= */}
          {/* PHẦN 1: NỘI DUNG / ĐỊNH NGHĨA */}
          {/* ========================================================================= */}
          {activeTab === 'content' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              {/* Định nghĩa cốt lõi */}
              <div className="space-y-3">
                <h3
                  className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                    isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                  }`}
                >
                  <Lightbulb size={isExpandedView ? 19 : 16} className="text-[#E8AAB7]" />
                  <span>Giá trị này là gì?</span>
                </h3>
                <div
                  className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] text-[#292527] leading-relaxed ${
                    isExpandedView ? "p-7 text-base sm:text-lg" : "p-5 text-sm sm:text-base"
                  }`}
                >
                  {value.definition}
                </div>
              </div>

              {/* Ý nghĩa trong cuộc sống */}
              <div className="space-y-3">
                <h3
                  className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                    isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                  }`}
                >
                  <Compass size={isExpandedView ? 19 : 16} className="text-[#E8AAB7]" />
                  <span>Ý nghĩa của giá trị trong cuộc sống</span>
                </h3>
                <div
                  className={`bg-white rounded-2xl border border-[#F0E6E8] text-[#292527] leading-relaxed shadow-xs ${
                    isExpandedView ? "p-7 text-base sm:text-lg" : "p-5 text-sm sm:text-base"
                  }`}
                >
                  {value.meaning}
                </div>
              </div>

              {/* Vì sao quan trọng đối với học sinh */}
              {value.studentImportance && (
                <div className="space-y-3">
                  <h3
                    className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                      isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                    }`}
                  >
                    <GraduationCap size={isExpandedView ? 19 : 16} className="text-[#E8AAB7]" />
                    <span>Vì sao giá trị này quan trọng đối với học sinh?</span>
                  </h3>
                  <div
                    className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] text-[#292527] leading-relaxed ${
                      isExpandedView ? "p-7 text-base sm:text-lg" : "p-5 text-sm sm:text-base"
                    }`}
                  >
                    {value.studentImportance}
                  </div>
                </div>
              )}

              {/* Biểu hiện trong đời sống hằng ngày */}
              <div className="space-y-4">
                <h3
                  className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                    isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                  }`}
                >
                  <Sparkles size={isExpandedView ? 19 : 16} className="text-[#E8AAB7]" />
                  <span>Biểu hiện của giá trị trong đời sống hằng ngày</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {value.manifestations?.map((expr, idx) => (
                    <div
                      key={idx}
                      className={`bg-white border border-[#F0E6E8] rounded-2xl text-[#292527] flex items-start gap-3.5 shadow-xs ${
                        isExpandedView ? "p-5 sm:p-6 text-sm sm:text-base" : "p-4 text-xs sm:text-sm"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#E8AAB7] shrink-0 mt-2" />
                      <span className="leading-relaxed">{expr}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* PHẦN 2: CÂU CHUYỆN */}
          {/* ========================================================================= */}
          {activeTab === 'story' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div
                className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] space-y-6 ${
                  isExpandedView ? "p-8 sm:p-10" : "p-6 sm:p-7 space-y-4"
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#F0E6E8] pb-4">
                  <div className="flex items-center gap-2.5">
                    <BookOpen size={isExpandedView ? 18 : 16} className="text-[#E8AAB7]" />
                    <span className="text-xs sm:text-sm font-semibold text-[#777174] uppercase tracking-wider">
                      Câu chuyện ý nghĩa
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm text-[#777174] font-medium">{value.name}</span>
                </div>

                <h3
                  className={`font-serif font-medium text-[#292527] leading-snug ${
                    isExpandedView ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                  }`}
                >
                  {detailedStory.title}
                </h3>

                {/* Structured narrative facets */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-[#F0E6E8]">
                  {detailedStory.characters && (
                    <div>
                      <span
                        className={`font-semibold text-[#292527] block mb-1 ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs"
                        }`}
                      >
                        Nhân vật:
                      </span>
                      <span
                        className={`text-[#777174] leading-relaxed ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs"
                        }`}
                      >
                        {detailedStory.characters}
                      </span>
                    </div>
                  )}
                  {detailedStory.context && (
                    <div>
                      <span
                        className={`font-semibold text-[#292527] block mb-1 ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs"
                        }`}
                      >
                        Hoàn cảnh:
                      </span>
                      <span
                        className={`text-[#777174] leading-relaxed ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs"
                        }`}
                      >
                        {detailedStory.context}
                      </span>
                    </div>
                  )}
                  {detailedStory.conflict && (
                    <div className="sm:col-span-2 pt-3 border-t border-[#F0E6E8]">
                      <span
                        className={`font-semibold text-[#292527] block mb-1 ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs"
                        }`}
                      >
                        Vấn đề / Thách thức:
                      </span>
                      <span
                        className={`text-[#777174] leading-relaxed ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs"
                        }`}
                      >
                        {detailedStory.conflict}
                      </span>
                    </div>
                  )}
                </div>

                {/* Main Story Narrative */}
                <div
                  className={`text-[#292527] leading-relaxed space-y-4 font-normal pt-2 ${
                    isExpandedView ? "text-base sm:text-lg leading-[1.8]" : "text-sm sm:text-[15px] leading-[1.7]"
                  }`}
                >
                  <p className="whitespace-pre-line">
                    {detailedStory.story}
                  </p>
                </div>

                {/* Action / Way value was expressed */}
                {detailedStory.action && (
                  <div
                    className={`bg-white rounded-2xl border border-[#F0E6E8] text-[#292527] space-y-1.5 ${
                      isExpandedView ? "p-5 sm:p-6 text-sm sm:text-base" : "p-4 text-xs sm:text-sm"
                    }`}
                  >
                    <span className="font-semibold text-[#292527] block">Cách nhân vật thể hiện giá trị:</span>
                    <p className="text-[#777174] leading-relaxed">{detailedStory.action}</p>
                  </div>
                )}

                {/* Lesson learned */}
                {detailedStory.lesson && (
                  <div
                    className={`bg-white rounded-2xl border border-[#E8AAB7]/70 space-y-1.5 shadow-xs ${
                      isExpandedView ? "p-6 sm:p-7 text-sm sm:text-base" : "p-4 sm:p-5 text-xs sm:text-sm"
                    }`}
                  >
                    <span className="font-semibold text-[#292527] flex items-center gap-1.5 uppercase tracking-wide text-xs sm:text-sm">
                      <Sparkles size={16} className="text-[#E8AAB7]" />
                      Bài học rút ra:
                    </span>
                    <p
                      className={`font-serif italic text-[#292527] leading-relaxed pt-1 ${
                        isExpandedView ? "text-base sm:text-lg" : "sm:text-[15px]"
                      }`}
                    >
                      &ldquo;{detailedStory.lesson}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* PHẦN 3: TÌNH HUỐNG */}
          {/* ========================================================================= */}
          {activeTab === 'situations' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="space-y-1.5">
                <h3
                  className={`font-semibold text-[#292527] flex items-center gap-2 ${
                    isExpandedView ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                  }`}
                >
                  <Compass size={isExpandedView ? 22 : 18} className="text-[#E8AAB7]" />
                  <span>Các tình huống thực tế thường gặp</span>
                </h3>
                <p className={`text-[#777174] ${isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"}`}>
                  Những hoàn cảnh đời sống gần gũi với học sinh giúp bạn suy ngẫm xem mình sẽ ứng xử như thế nào.
                </p>
              </div>

              <div className="space-y-5">
                {value.situations?.map((sit, idx) => (
                  <div
                    key={idx}
                    className={`bg-white rounded-2xl border border-[#F0E6E8] space-y-3.5 shadow-xs hover:border-[#E8AAB7] transition-colors ${
                      isExpandedView ? "p-6 sm:p-7" : "p-5 sm:p-6"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-md text-xs font-semibold bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8]">
                        Bối cảnh: {sit.domain}
                      </span>
                      <span className={`text-[#777174] ${isExpandedView ? "text-xs sm:text-sm" : "text-xs"}`}>
                        Tình huống #{idx + 1}
                      </span>
                    </div>

                    <h4
                      className={`font-semibold text-[#292527] ${
                        isExpandedView ? "text-base sm:text-lg" : "text-sm sm:text-base"
                      }`}
                    >
                      {sit.title}
                    </h4>

                    <p
                      className={`text-[#777174] leading-relaxed ${
                        isExpandedView ? "text-sm sm:text-base leading-[1.7]" : "text-xs sm:text-sm"
                      }`}
                    >
                      {sit.scenario}
                    </p>

                    <div
                      className={`bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] text-[#292527] ${
                        isExpandedView ? "p-4 sm:p-5 text-sm sm:text-base" : "p-3.5 text-xs sm:text-[13px]"
                      }`}
                    >
                      <span className="font-semibold text-[#292527] block mb-1">Suy nghĩ phản tư:</span>
                      <p className="italic text-[#777174] font-serif leading-relaxed">
                        &ldquo;{sit.reflectionPrompt}&rdquo;
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Call to Action for Practice */}
              <div
                className={`flex flex-col sm:flex-row items-center justify-between gap-5 bg-[#FFFDFD] border border-[#F0E6E8] rounded-2xl ${
                  isExpandedView ? "p-6 sm:p-8" : "p-5"
                }`}
              >
                <div>
                  <h4
                    className={`font-semibold text-[#292527] ${
                      isExpandedView ? "text-base sm:text-lg" : "text-sm"
                    }`}
                  >
                    Bạn muốn luyện tập giải quyết tình huống tương tác?
                  </h4>
                  <p className={`text-[#777174] mt-0.5 ${isExpandedView ? "text-xs sm:text-sm" : "text-xs"}`}>
                    Bước vào phòng thực hành phản tư có phản hồi phân tích đa chiều.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    if (onNavigateToPractice) onNavigateToPractice();
                  }}
                  className={`bg-[#292527] hover:bg-black text-white font-medium rounded-xl flex items-center gap-2 transition-colors cursor-pointer shrink-0 ${
                    isExpandedView ? "py-3 px-6 text-sm" : "py-2.5 px-4 text-xs"
                  }`}
                >
                  <span>Đến phòng thực hành</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* PHẦN 4: TRÁCH NHIỆM / NHẬN THỨC */}
          {/* ========================================================================= */}
          {activeTab === 'responsibility' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              {/* Nhận thức cần có */}
              <div className="space-y-3.5">
                <h3
                  className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                    isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                  }`}
                >
                  <ShieldCheck size={isExpandedView ? 19 : 16} className="text-[#E8AAB7]" />
                  <span>Mình cần nhận thức gì về giá trị này?</span>
                </h3>
                <div className="space-y-3">
                  {value.responsibility?.awareness?.map((item, idx) => (
                    <div
                      key={idx}
                      className={`bg-white border border-[#F0E6E8] rounded-2xl text-[#292527] flex items-start gap-3.5 shadow-xs ${
                        isExpandedView ? "p-5 sm:p-6 text-sm sm:text-base" : "p-4 text-xs sm:text-sm"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#E8AAB7] shrink-0 mt-2" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trách nhiệm với bản thân và người khác */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div
                  className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] space-y-4 ${
                    isExpandedView ? "p-6 sm:p-8" : "p-5"
                  }`}
                >
                  <h4
                    className={`font-semibold uppercase tracking-wider text-[#292527] ${
                      isExpandedView ? "text-xs sm:text-sm" : "text-xs"
                    }`}
                  >
                    Trách nhiệm đối với chính mình
                  </h4>
                  <ul
                    className={`space-y-2.5 text-[#777174] ${
                      isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                    }`}
                  >
                    {value.responsibility?.selfResponsibility?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#292527] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] space-y-4 ${
                    isExpandedView ? "p-6 sm:p-8" : "p-5"
                  }`}
                >
                  <h4
                    className={`font-semibold uppercase tracking-wider text-[#292527] ${
                      isExpandedView ? "text-xs sm:text-sm" : "text-xs"
                    }`}
                  >
                    Trách nhiệm đối với người khác
                  </h4>
                  <ul
                    className={`space-y-2.5 text-[#777174] ${
                      isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
                    }`}
                  >
                    {value.responsibility?.othersResponsibility?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#292527] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Hành động cụ thể mỗi ngày */}
              <div className="space-y-3.5">
                <h3
                  className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                    isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                  }`}
                >
                  <Sparkles size={isExpandedView ? 19 : 16} className="text-[#E8AAB7]" />
                  <span>Những hành động cụ thể có thể thực hiện mỗi ngày</span>
                </h3>
                <div className="space-y-3">
                  {value.responsibility?.dailyActions?.map((act, idx) => (
                    <div
                      key={idx}
                      className={`bg-white border border-[#F0E6E8] rounded-2xl text-[#292527] flex items-center gap-4 shadow-xs ${
                        isExpandedView ? "p-4 sm:p-5 text-sm sm:text-base" : "p-3.5 text-xs sm:text-sm"
                      }`}
                    >
                      <div
                        className={`rounded-full bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] font-semibold flex items-center justify-center shrink-0 ${
                          isExpandedView ? "w-8 h-8 text-sm" : "w-6 h-6 text-xs"
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <span className="leading-relaxed">{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* PHẦN 5: VÍ DỤ THỰC TẾ */}
          {/* ========================================================================= */}
          {activeTab === 'practical' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div
                className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] space-y-5 ${
                  isExpandedView ? "p-8 sm:p-10" : "p-6 sm:p-7"
                }`}
              >
                <div className="flex items-center gap-2 border-b border-[#F0E6E8] pb-3">
                  <Lightbulb size={isExpandedView ? 18 : 16} className="text-[#E8AAB7]" />
                  <span className="text-xs sm:text-sm font-semibold text-[#777174] uppercase tracking-wider">
                    Ví dụ thực tế đời sống học đường
                  </span>
                </div>

                <h3
                  className={`font-serif font-medium text-[#292527] ${
                    isExpandedView ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                  }`}
                >
                  {value.practicalExample?.title || 'Điển hình thực tế'}
                </h3>

                <p
                  className={`text-[#292527] leading-relaxed ${
                    isExpandedView ? "text-base sm:text-lg leading-[1.8]" : "text-xs sm:text-sm md:text-[15px]"
                  }`}
                >
                  {value.practicalExample?.description}
                </p>

                {value.practicalExample?.keyTakeaway && (
                  <div
                    className={`bg-white rounded-2xl border border-[#E8AAB7]/70 space-y-1.5 shadow-xs ${
                      isExpandedView ? "p-5 sm:p-6 text-sm sm:text-base" : "p-4 text-xs sm:text-sm"
                    }`}
                  >
                    <span className="font-semibold text-[#292527] block text-xs sm:text-sm uppercase tracking-wide">
                      Thông điệp cốt lõi:
                    </span>
                    <p className={`font-serif italic text-[#292527] leading-relaxed ${isExpandedView ? "text-base sm:text-lg" : ""}`}>
                      &ldquo;{value.practicalExample.keyTakeaway}&rdquo;
                    </p>
                  </div>
                )}
              </div>

              {/* Thêm các tình huống ngắn gọn của học sinh */}
              {value.studentExamples && value.studentExamples.length > 0 && (
                <div className="space-y-4">
                  <h4
                    className={`font-semibold uppercase tracking-wider text-[#292527] ${
                      isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                    }`}
                  >
                    Những khoảnh khắc nhỏ thể hiện giá trị:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {value.studentExamples.map((ex, idx) => (
                      <div
                        key={idx}
                        className={`bg-white border border-[#F0E6E8] rounded-2xl text-[#777174] leading-relaxed shadow-xs flex flex-col justify-between ${
                          isExpandedView ? "p-5 sm:p-6 text-sm sm:text-base" : "p-4 text-xs"
                        }`}
                      >
                        <p>{ex}</p>
                        <span className="text-xs font-medium text-[#292527] pt-3 mt-3 border-t border-[#F0E6E8]">
                          Thực tiễn #{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB TRẮC NGHIỆM & TỰ VẤN NHẬN THỨC */}
          {/* ========================================================================= */}
          {activeTab === 'quiz' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="space-y-2.5">
                <span className="text-xs sm:text-sm font-medium text-[#777174] uppercase tracking-wider">
                  Trắc nghiệm nhận thức (Không chấm điểm đúng/sai)
                </span>
                <h3
                  className={`font-semibold text-[#292527] ${
                    isExpandedView ? "text-lg sm:text-xl lg:text-2xl" : "text-base sm:text-lg"
                  }`}
                >
                  {value.quiz?.question || 'Theo bạn, biểu hiện nào dưới đây thể hiện sự trưởng thành trong nhận thức?'}
                </h3>
                <p className={`text-[#777174] ${isExpandedView ? "text-sm sm:text-base" : "text-xs"}`}>
                  Bạn có thể chọn nhiều đáp án phù hợp với góc nhìn của bản thân.
                </p>
              </div>

              <div className="space-y-3">
                {value.quiz?.options?.map((opt) => {
                  const isSelected = selectedOptions.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleOption(opt.id)}
                      className={`w-full text-left rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                        isExpandedView ? "p-5 sm:p-6" : "p-4"
                      } ${
                        isSelected
                          ? 'bg-[#FFFDFD] border-[#E8AAB7] shadow-xs'
                          : 'bg-[#FFFFFF] border-[#F0E6E8] hover:border-[#E8AAB7]'
                      }`}
                    >
                      <div
                        className={`rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                          isExpandedView ? "w-6 h-6" : "w-5 h-5"
                        } ${
                          isSelected
                            ? 'bg-[#E8AAB7] border-[#E8AAB7] text-[#292527]'
                            : 'border-[#F0E6E8] bg-white'
                        }`}
                      >
                        {isSelected && <CheckCircle2 size={isExpandedView ? 15 : 13} />}
                      </div>
                      <span
                        className={`text-[#292527] leading-relaxed ${
                          isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                        }`}
                      >
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {quizSubmitted ? (
                <div
                  className={`bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] space-y-2.5 ${
                    isExpandedView ? "p-6 sm:p-7" : "p-4"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#292527]">
                    <CheckCircle2 size={18} className="text-[#E8AAB7]" />
                    <span>Đã ghi nhận nhận thức của bạn cho giá trị {value.name}!</span>
                  </div>
                  <p className={`text-[#777174] leading-relaxed ${isExpandedView ? "text-sm sm:text-base" : "text-xs"}`}>
                    {value.quiz?.note || 'Mỗi đáp án đều mang trong mình một lăng kính ứng xử đa chiều. Cảm ơn bạn đã suy ngẫm sâu sắc cùng 12 Giá Trị.'}
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleFinishQuiz}
                  disabled={selectedOptions.length === 0}
                  className={`w-full bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-xl font-medium transition-opacity disabled:opacity-40 cursor-pointer shadow-xs ${
                    isExpandedView ? "py-4 text-sm sm:text-base" : "py-3 text-xs"
                  }`}
                >
                  Xác nhận phản tư giá trị này
                </button>
              )}

              {/* Câu hỏi tự vấn sâu */}
              {value.reflectionQuestions && value.reflectionQuestions.length > 0 && (
                <div className="pt-6 border-t border-[#F0E6E8] space-y-4">
                  <h4
                    className={`font-semibold uppercase tracking-wider text-[#292527] flex items-center gap-2 ${
                      isExpandedView ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                    }`}
                  >
                    <HelpCircle size={isExpandedView ? 18 : 15} className="text-[#E8AAB7]" />
                    <span>Câu hỏi tự vấn & chiêm nghiệm</span>
                  </h4>
                  <div className="space-y-3">
                    {value.reflectionQuestions.map((q, idx) => (
                      <div
                        key={idx}
                        className={`bg-[#FFFDFD] border border-[#F0E6E8] rounded-2xl text-[#292527] italic font-serif leading-relaxed ${
                          isExpandedView ? "p-5 sm:p-6 text-sm sm:text-base" : "p-3.5 text-xs sm:text-sm"
                        }`}
                      >
                        &ldquo;{q}&rdquo;
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div
          className={`bg-[#FFFFFF] border-t border-[#F0E6E8] shrink-0 ${
            isExpandedView
              ? "px-6 sm:px-10 lg:px-12 py-5 shadow-[0_-2px_10px_rgba(41,37,39,0.02)]"
              : "p-4 sm:p-5"
          }`}
        >
          <div className={`flex items-center justify-between ${isExpandedView ? "max-w-6xl mx-auto" : "w-full"}`}>
            <button
              onClick={() => openMentor(value.name)}
              className={`flex items-center gap-2 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-xl font-medium transition-colors cursor-pointer ${
                isExpandedView ? "px-5 py-2.5 text-xs sm:text-sm" : "px-3.5 py-2 text-xs"
              }`}
            >
              <MessageCircle size={16} className="text-[#E8AAB7]" />
              <span>Hỏi Mây về giá trị này</span>
            </button>

            <button
              onClick={onClose}
              className={`flex items-center gap-2 bg-[#292527] hover:bg-black text-white rounded-xl font-medium transition-colors cursor-pointer ${
                isExpandedView ? "px-6 py-2.5 text-xs sm:text-sm" : "px-4 py-2 text-xs"
              }`}
            >
              <ArrowLeft size={16} />
              <span>&larr; Quay lại 12 giá trị sống</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
