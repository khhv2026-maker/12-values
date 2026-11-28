import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService } from '../../services/aiService';
import { AIAvatar } from './AIAvatar';
import { X, Send, RotateCcw, AlertCircle } from 'lucide-react';
import { ChatMessage } from '../../types';

export const AIChatDrawer: React.FC = () => {
  const { isMentorOpen, closeMentor, mentorPrefill, user } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [waitingFirstToken, setWaitingFirstToken] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [activeContext, setActiveContext] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const buildGreetingMessage = (): ChatMessage => ({
    id: 'msg-init-' + Date.now(),
    role: 'assistant',
    content: `Chào ${user?.name || 'bạn'}! Mình là Mây – AI Mentor của VERATIS.\n\nBạn có thể hỏi mình về kiến thức giá trị sống, kể một tình huống đang gặp ở trường hay với bạn bè, hoặc cùng trao đổi một vấn đề còn băn khoăn. Bạn đang muốn nói về điều gì?`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  });

  // Initialize greeting on open
  useEffect(() => {
    if (isMentorOpen && messages.length === 0) {
      setMessages([buildGreetingMessage()]);
    }
  }, [isMentorOpen, user?.name]);

  // Handle prefilled prompts
  useEffect(() => {
    if (mentorPrefill) {
      setInput(mentorPrefill);
      setActiveContext(mentorPrefill);
    }
  }, [mentorPrefill]);

  // Scroll to bottom
  useEffect(() => {
    if (isMentorOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, waitingFirstToken, isMentorOpen]);

  // Abort ongoing stream on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  if (!isMentorOpen) return null;

  const handleResetChat = () => {
    abortControllerRef.current?.abort();
    setLoading(false);
    setWaitingFirstToken(false);
    setStreamingMsgId(null);
    setActiveContext('');
    setMessages([buildGreetingMessage()]);
  };

  const handleSend = async (textToSend?: string, isRetry = false) => {
    const promptText = (textToSend || input).trim();
    if (!promptText || loading) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const aiMsgId = 'msg_ai_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);

    let historyForApi: ChatMessage[];
    if (isRetry) {
      // Remove previous error placeholder before retrying
      const cleaned = messages.filter((m) => !m.isError);
      historyForApi = cleaned;
      setMessages(cleaned);
    } else {
      const userMsg: ChatMessage = {
        id: 'msg_' + Date.now(),
        role: 'user',
        content: promptText,
        timestamp
      };
      historyForApi = messages;
      setMessages((prev) => [...prev.filter((m) => !m.isError), userMsg]);
      setInput('');
    }

    const contextForTurn =
      activeContext && historyForApi.filter((m) => m.role === 'user').length === 0
        ? activeContext
        : undefined;

    setLoading(true);
    setWaitingFirstToken(true);
    setStreamingMsgId(aiMsgId);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    let hasCreatedStreamBubble = false;

    try {
      await aiService.streamMentor({
        prompt: promptText,
        history: historyForApi,
        context: contextForTurn,
        mode: 'mentor',
        userName: user?.name || undefined,
        signal: controller.signal,
        onChunk: (_delta, fullText) => {
          setWaitingFirstToken(false);
          if (!hasCreatedStreamBubble) {
            hasCreatedStreamBubble = true;
            setMessages((prev) => [
              ...prev,
              {
                id: aiMsgId,
                role: 'assistant',
                content: fullText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ]);
          } else {
            setMessages((prev) =>
              prev.map((m) => (m.id === aiMsgId ? { ...m, content: fullText } : m))
            );
          }
        },
        onTimeoutPartial: (notice, fullText) => {
          setWaitingFirstToken(false);
          if (hasCreatedStreamBubble && fullText.trim()) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === aiMsgId ? { ...m, content: `${fullText}\n\n(${notice})` } : m
              )
            );
          }
        }
      });
    } catch (err: any) {
      setWaitingFirstToken(false);
      const errMessage =
        err?.message ||
        'Mây đang gặp chút gián đoạn kết nối. Bạn vui lòng bấm thử lại nhé.';

      if (hasCreatedStreamBubble) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiMsgId
              ? {
                  ...m,
                  content: m.content ? `${m.content}\n\n[${errMessage}]` : errMessage,
                  isError: true,
                  retryPrompt: promptText
                }
              : m
          )
        );
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: 'msg_err_' + Date.now(),
            role: 'assistant',
            content: errMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isError: true,
            retryPrompt: promptText
          }
        ]);
      }
    } finally {
      setLoading(false);
      setWaitingFirstToken(false);
      setStreamingMsgId(null);
      abortControllerRef.current = null;
    }
  };

  const quickPrompts = [
    'Thế nào là lòng khoan dung? Cho mình ví dụ học đường',
    'Mình bị các bạn trong lớp cô lập, không ai chơi cùng',
    'Mình học nhiều nhưng điểm thấp và hay bị bố mẹ so sánh',
    'Nói dối để bảo vệ bạn thì có hoàn toàn sai không?'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-[#292527]/30 backdrop-blur-xs transition-opacity animate-in fade-in duration-200 font-sans">
      <div className="w-full max-w-md bg-[#FFFFFF] shadow-2xl flex flex-col h-full border-l border-[#F0E6E8]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#F0E6E8] flex items-center justify-between bg-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <AIAvatar size="md" isThinking={loading} />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-serif font-medium text-[#292527] text-base">Mây – AI Mentor</h3>
                <span className="text-[11px] bg-[#FFFDFD] text-[#292527] font-medium px-2 py-0.5 rounded-full border border-[#F0E6E8]">
                  Đối thoại
                </span>
              </div>
              <p className="text-xs text-[#777174]">Lắng nghe, phân tích và gợi mở đa góc nhìn</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {messages.length > 1 && (
              <button
                onClick={handleResetChat}
                className="p-2 text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD] rounded-xl transition-colors cursor-pointer"
                title="Cuộc trò chuyện mới"
                aria-label="Cuộc trò chuyện mới"
              >
                <RotateCcw size={16} />
              </button>
            )}
            <button
              onClick={closeMentor}
              className="p-2 text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD] rounded-xl transition-colors cursor-pointer"
              aria-label="Đóng"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#FFFDFD]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#E8AAB7] text-[#292527] font-medium rounded-br-xs shadow-xs'
                    : msg.isError
                    ? 'bg-[#fff8f8] text-[#292527] rounded-bl-xs border border-[#f2c6cf] shadow-2xs whitespace-pre-line'
                    : 'bg-[#FFFFFF] text-[#292527] rounded-bl-xs border border-[#F0E6E8] shadow-2xs whitespace-pre-line'
                }`}
              >
                {msg.isError && (
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#b4233c] mb-1.5">
                    <AlertCircle size={13} />
                    <span>Gặp sự cố kết nối</span>
                  </div>
                )}
                {msg.content}
                {loading && streamingMsgId === msg.id && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 rounded-full bg-[#E8AAB7] animate-pulse ml-1.5 align-middle"
                  />
                )}
                {msg.isError && msg.retryPrompt && (
                  <div className="mt-2.5 pt-2 border-t border-[#F0E6E8]">
                    <button
                      type="button"
                      onClick={() => handleSend(msg.retryPrompt, true)}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#292527] hover:bg-black text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      <RotateCcw size={12} />
                      <span>Thử lại</span>
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-[#777174] mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {waitingFirstToken && (
            <div className="flex items-center space-x-2 text-xs text-[#777174] p-2.5 bg-white rounded-xl border border-[#F0E6E8] inline-flex">
              <AIAvatar size="sm" isThinking={true} />
              <span>Mây đang suy ngẫm...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="p-3 bg-[#FFFFFF] border-t border-[#F0E6E8] overflow-x-auto whitespace-nowrap space-x-2 no-scrollbar">
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              disabled={loading}
              className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFFFFF] text-[#292527] hover:border-[#E8AAB7] transition-colors border border-[#F0E6E8] cursor-pointer disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <div className="p-4 bg-[#FFFFFF] border-t border-[#F0E6E8]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Chia sẻ câu chuyện hoặc câu hỏi của bạn..."
              disabled={loading}
              className="flex-1 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-xl font-medium transition-opacity disabled:opacity-40 cursor-pointer shadow-xs active:scale-95"
              aria-label="Gửi tin nhắn"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
