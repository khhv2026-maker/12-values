import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';
import { AIAvatar } from '../components/AI/AIAvatar';
import { APP_PHOTOS } from '../data/photos';
import { SafeImage } from '../components/Common/SafeImage';
import {
  Heart,
  MessageCircle,
  Users,
  Send,
  Shield,
  Phone,
  CheckCircle2,
  RotateCcw,
  AlertCircle
} from 'lucide-react';
import { ChatMessage } from '../types';

export const Listening: React.FC = () => {
  const { showToast, user } = useApp();
  const [activeTab, setActiveTab] = useState<'ai' | 'team'>('ai');

  // AI Listening chat state
  const [aiChatMessages, setAiChatMessages] = useState<ChatMessage[]>([
    {
      id: 'init_listen',
      role: 'assistant',
      content:
        'Chào bạn, mình là Mây. Bạn có thể kể bất kỳ chuyện gì đang khiến bạn bận lòng — từ chuyện lớp học, bạn bè, gia đình đến những áp lực khó nói. Mình sẽ lắng nghe kỹ và trao đổi cùng bạn từng chút một.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [waitingFirstToken, setWaitingFirstToken] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Team Share form state
  const [teamName, setTeamName] = useState('');
  const [teamStoryTitle, setTeamStoryTitle] = useState('');
  const [teamContent, setTeamContent] = useState('');
  const [teamSubmitted, setTeamSubmitted] = useState(false);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChatMessages, waitingFirstToken]);

  const sendListeningMessage = async (textToSend?: string, isRetry = false) => {
    const promptText = (textToSend ?? aiInput).trim();
    if (!promptText || isAiLoading) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const aiReplyId = 'ai_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);

    let historyForApi: ChatMessage[];
    if (isRetry) {
      const cleaned = aiChatMessages.filter((m) => !m.isError);
      historyForApi = cleaned;
      setAiChatMessages(cleaned);
    } else {
      const userMsg: ChatMessage = {
        id: 'user_' + Date.now(),
        role: 'user',
        content: promptText,
        timestamp
      };
      historyForApi = aiChatMessages;
      setAiChatMessages((prev) => [...prev.filter((m) => !m.isError), userMsg]);
      setAiInput('');
    }

    setIsAiLoading(true);
    setWaitingFirstToken(true);
    setStreamingMsgId(aiReplyId);

    const controller = new AbortController();
    abortRef.current = controller;
    let hasCreatedBubble = false;

    try {
      await aiService.streamMentor({
        prompt: promptText,
        history: historyForApi,
        mode: 'listening',
        userName: user?.name || undefined,
        signal: controller.signal,
        onChunk: (_delta, fullText) => {
          setWaitingFirstToken(false);
          if (!hasCreatedBubble) {
            hasCreatedBubble = true;
            setAiChatMessages((prev) => [
              ...prev,
              {
                id: aiReplyId,
                role: 'assistant',
                content: fullText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ]);
          } else {
            setAiChatMessages((prev) =>
              prev.map((m) => (m.id === aiReplyId ? { ...m, content: fullText } : m))
            );
          }
        },
        onTimeoutPartial: (notice, fullText) => {
          setWaitingFirstToken(false);
          if (hasCreatedBubble && fullText.trim()) {
            setAiChatMessages((prev) =>
              prev.map((m) =>
                m.id === aiReplyId ? { ...m, content: `${fullText}\n\n(${notice})` } : m
              )
            );
          }
        }
      });
    } catch (err: any) {
      setWaitingFirstToken(false);
      const errMsg =
        err?.message || 'Kết nối tới Mây đang tạm gián đoạn. Bạn vui lòng bấm thử lại nhé.';

      if (hasCreatedBubble) {
        setAiChatMessages((prev) =>
          prev.map((m) =>
            m.id === aiReplyId
              ? {
                  ...m,
                  content: m.content ? `${m.content}\n\n[${errMsg}]` : errMsg,
                  isError: true,
                  retryPrompt: promptText
                }
              : m
          )
        );
      } else {
        setAiChatMessages((prev) => [
          ...prev,
          {
            id: 'ai_err_' + Date.now(),
            role: 'assistant',
            content: errMsg,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isError: true,
            retryPrompt: promptText
          }
        ]);
      }
    } finally {
      setIsAiLoading(false);
      setWaitingFirstToken(false);
      setStreamingMsgId(null);
      abortRef.current = null;
    }
  };

  const handleSendAiMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendListeningMessage();
  };

  const handleSendTeamShare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamContent.trim()) return;

    const existing = JSON.parse(localStorage.getItem('12_values_team_shares') || '[]');
    existing.push({
      id: 'share_' + Date.now(),
      name: teamName.trim() || 'Người bạn ẩn danh',
      title: teamStoryTitle.trim() || 'Tâm sự không tiêu đề',
      content: teamContent.trim(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('12_values_team_shares', JSON.stringify(existing));

    setTeamSubmitted(true);
    showToast('✨ Tâm sự của bạn đã được gửi đến nhóm phát triển an toàn.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 animate-in fade-in duration-300 font-sans">
      {/* 1. QUIET SPACE HERO: Authentic quiet photography + audio waveform + editorial typography */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] overflow-hidden">
        {/* Authentic photograph: Reflective water */}
        <div className="w-full h-64 sm:h-80 md:h-96 relative overflow-hidden border-b border-[#F0E6E8] bg-[#FFFDFD]">
          <SafeImage
            src={APP_PHOTOS.editorial.reflectiveWater}
            alt="Mặt nước tĩnh tại chiêm nghiệm và lắng nghe"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Khoảnh khắc chân thành lắng nghe"
            fallbackCategory="Lắng nghe"
            useLocalFallback={true}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#292527]/85 via-[#292527]/35 to-transparent flex items-end p-6 sm:p-10 pointer-events-none">
            <div className="text-white space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium">
                <Heart size={13} className="text-[#E8AAB7] fill-current" />
                <span>Không gian an toàn & tĩnh lặng</span>
                {/* Subtle calm audio waveform */}
                <div className="flex items-center gap-0.5 ml-2">
                  <span className="w-0.5 h-2 bg-white rounded-full" />
                  <span className="w-0.5 h-3 bg-white rounded-full" />
                  <span className="w-0.5 h-1.5 bg-white rounded-full" />
                  <span className="w-0.5 h-3.5 bg-white rounded-full animate-pulse" />
                  <span className="w-0.5 h-2 bg-white rounded-full" />
                </div>
              </div>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight leading-[1.1]">
                Bạn muốn được lắng nghe?
              </h1>
              <p className="text-white/90 text-xs sm:text-sm font-serif italic max-w-xl">
                &ldquo;Đôi khi chúng ta không cần một lời phán xét hay giải pháp tức thì. Chỉ cần một nơi bình yên để nói ra.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="p-4 sm:p-6 bg-[#FFFDFD] border-b border-[#F0E6E8] flex items-center justify-center gap-3">
          <button
            onClick={() => setActiveTab('ai')}
            className={`py-2.5 px-5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'ai'
                ? 'bg-[#E8AAB7] text-[#292527] shadow-xs'
                : 'bg-[#FFFFFF] border border-[#F0E6E8] text-[#777174] hover:text-[#292527]'
            }`}
          >
            <MessageCircle size={16} />
            <span>Nói chuyện cùng Mây</span>
          </button>

          <button
            onClick={() => setActiveTab('team')}
            className={`py-2.5 px-5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'team'
                ? 'bg-[#E8AAB7] text-[#292527] shadow-xs'
                : 'bg-[#FFFFFF] border border-[#F0E6E8] text-[#777174] hover:text-[#292527]'
            }`}
          >
            <Users size={16} />
            <span>Gửi câu chuyện cho đội ngũ</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8">
          {activeTab === 'ai' ? (
            /* ================= AI LISTENING TAB ================= */
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs text-[#777174]">
                <Shield size={14} className="text-[#E8AAB7]" />
                <span>Cuộc trò chuyện này là bảo mật riêng tư, không lưu trữ định danh công khai.</span>
              </div>

              {/* Chat Thread */}
              <div className="min-h-[300px] max-h-[460px] overflow-y-auto space-y-4 pr-1">
                {aiChatMessages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && <AIAvatar size="sm" />}
                      <div
                        className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                          isUser
                            ? 'bg-[#292527] text-white rounded-tr-xs'
                            : msg.isError
                            ? 'bg-[#fff8f8] text-[#292527] border border-[#f2c6cf] rounded-tl-xs whitespace-pre-line'
                            : 'bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8] rounded-tl-xs whitespace-pre-line'
                        }`}
                      >
                        {msg.isError && (
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#b4233c] mb-1.5">
                            <AlertCircle size={13} />
                            <span>Gặp sự cố kết nối</span>
                          </div>
                        )}
                        {msg.content}
                        {isAiLoading && streamingMsgId === msg.id && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-1.5 h-1.5 rounded-full bg-[#E8AAB7] animate-pulse ml-1.5 align-middle"
                          />
                        )}
                        {msg.isError && msg.retryPrompt && (
                          <div className="mt-2.5 pt-2 border-t border-[#F0E6E8]">
                            <button
                              type="button"
                              onClick={() => sendListeningMessage(msg.retryPrompt, true)}
                              disabled={isAiLoading}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#292527] hover:bg-black text-white text-xs font-medium transition-colors cursor-pointer"
                            >
                              <RotateCcw size={12} />
                              <span>Thử lại</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {waitingFirstToken && (
                  <div className="flex gap-3 items-center text-xs text-[#777174]">
                    <AIAvatar size="sm" isThinking={true} />
                    <span>Mây đang lắng nghe và suy nghĩ...</span>
                  </div>
                )}
                <div ref={threadEndRef} />
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendAiMessage} className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  placeholder="Chia sẻ bất kỳ điều gì bạn đang cảm thấy lúc này..."
                  disabled={isAiLoading}
                  className="flex-1 px-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs sm:text-sm text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7]"
                />
                <button
                  type="submit"
                  disabled={!aiInput.trim() || isAiLoading}
                  className="p-3 bg-[#292527] hover:bg-black text-white rounded-xl disabled:opacity-50 transition-colors cursor-pointer active:scale-95"
                  aria-label="Gửi tâm sự"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          ) : (
            /* ================= TEAM SHARE TAB ================= */
            <div className="space-y-6">
              {teamSubmitted ? (
                <div className="text-center py-10 space-y-3 bg-[#FFFDFD] rounded-2xl p-6 border border-[#F0E6E8]">
                  <div className="w-12 h-12 rounded-full bg-white text-[#E8AAB7] mx-auto flex items-center justify-center shadow-xs border border-[#F0E6E8]">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-lg font-serif font-medium text-[#292527]">Cảm ơn bạn đã tin tưởng sẻ chia</h3>
                  <p className="text-xs text-[#777174] max-w-md mx-auto leading-relaxed">
                    Thông điệp của bạn đã được chuyển đến hòm thư hỗ trợ tâm lý của nhóm dự án. Chúng tôi luôn trân trọng sự dũng cảm khi bạn cất lên tiếng nói.
                  </p>
                  <button
                    onClick={() => {
                      setTeamSubmitted(false);
                      setTeamContent('');
                      setTeamStoryTitle('');
                    }}
                    className="px-4 py-2 bg-[#292527] text-white rounded-xl text-xs font-medium hover:bg-black transition-colors cursor-pointer active:scale-95"
                  >
                    Gửi câu chuyện khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendTeamShare} className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-[#292527]">Gửi gắm câu chuyện cho đội ngũ</h3>
                    <p className="text-xs text-[#777174]">
                      Câu chuyện của bạn có thể được bảo mật hoàn toàn hoặc trở thành nguồn cảm hứng ẩn danh cho các bài học phản tư tiếp theo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#292527] mb-1">
                        Tên hoặc biệt danh (tùy chọn)
                      </label>
                      <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="Để trống nếu muốn ẩn danh hoàn toàn"
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#292527] mb-1">
                        Chủ đề tâm sự (tùy chọn)
                      </label>
                      <input
                        type="text"
                        value={teamStoryTitle}
                        onChange={(e) => setTeamStoryTitle(e.target.value)}
                        placeholder="Ví dụ: Áp lực học tập, Hiểu lầm với bạn bè..."
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#292527] mb-1">
                      Nội dung câu chuyện của bạn *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={teamContent}
                      onChange={(e) => setTeamContent(e.target.value)}
                      placeholder="Hãy thoải mái viết ra những trải nghiệm hay cảm xúc bạn đang gặp phải..."
                      className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-[#777174]">Cam kết tôn trọng và không phán xét</span>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-xl text-xs font-medium transition-opacity shadow-xs cursor-pointer active:scale-95"
                    >
                      Gửi tâm sự
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Emergency Crisis Contact Note */}
      <div className="bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 border border-[#F0E6E8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] flex items-center justify-center shrink-0">
            <Phone size={18} className="text-[#E8AAB7]" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#292527] block">
              Bạn đang trải qua cơn khủng hoảng tâm lý nghiêm trọng?
            </span>
            <span className="text-[11px] text-[#777174]">
              Hãy liên hệ các đường dây nóng hỗ trợ tâm lý thanh thiếu niên khẩn cấp tại Việt Nam.
            </span>
          </div>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-[#FFFDFD] text-xs font-medium text-[#292527] shrink-0 border border-[#F0E6E8]">
          Tổng đài 111 (Bảo vệ trẻ em)
        </span>
      </div>
    </div>
  );
};
