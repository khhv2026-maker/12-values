import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { debateService, DebateConnectionStatus } from '../services/debateService';
import { storageService } from '../services/storageService';
import { DebateRoom, DebateMessage, DebateTeam } from '../types';
import { APP_PHOTOS } from '../data/photos';
import { SafeImage } from '../components/Common/SafeImage';
import {
  Users,
  Send,
  QrCode,
  Copy,
  Check,
  Shield,
  AlertCircle,
  Loader2,
  Wifi,
  WifiOff,
  ArrowLeftRight
} from 'lucide-react';
import { AIAvatar } from '../components/AI/AIAvatar';

export const Debate: React.FC = () => {
  const { user, recordDebateCompletion, showToast } = useApp();

  // Lobby vs Active Room states
  const [viewState, setViewState] = useState<'lobby' | 'room'>('lobby');
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [joinTeamChoice, setJoinTeamChoice] = useState<DebateTeam>('team1');
  const [copied, setCopied] = useState(false);

  // Loading & Error states
  const [isRestoring, setIsRestoring] = useState<boolean>(() =>
    Boolean(storageService.getActiveDebateSession())
  );
  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [isSwitchingTeam, setIsSwitchingTeam] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [lobbyError, setLobbyError] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] =
    useState<DebateConnectionStatus>('disconnected');

  // Active room data (server-authoritative)
  const [room, setRoom] = useState<DebateRoom | null>(null);
  const [chatTab, setChatTab] = useState<'public' | 'team'>('public');
  const [messageInput, setMessageInput] = useState('');
  const [isJudging, setIsJudging] = useState(false);

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const judgementCardRef = useRef<HTMLDivElement | null>(null);

  // Restore active room after page reload so history & membership persist seamlessly
  useEffect(() => {
    const saved = storageService.getActiveDebateSession();
    if (!saved || !user?.id || saved.playerId !== user.id) {
      setIsRestoring(false);
      return;
    }

    let cancelled = false;
    debateService
      .fetchRoom(saved.roomId, user.id)
      .then((restoredRoom) => {
        if (cancelled) return;
        setRoom(restoredRoom);
        setViewState('room');
      })
      .catch(() => {
        if (cancelled) return;
        storageService.clearActiveDebateSession();
      })
      .finally(() => {
        if (!cancelled) setIsRestoring(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  // Real-time WebSocket subscription for the active room
  useEffect(() => {
    if (viewState !== 'room' || !room?.id || !user?.id) {
      setConnectionStatus('disconnected');
      return;
    }

    const socketHandle = debateService.connectSocket({
      roomId: room.id,
      playerId: user.id,
      onSnapshot: (serverRoom) => {
        setRoom((prev) => {
          // If AI judgement just completed remotely, update cleanly
          return serverRoom;
        });
      },
      onNewMessage: (incomingMsg) => {
        setRoom((prev) => {
          if (!prev) return prev;
          const myTeam =
            prev.currentPlayerTeam ||
            prev.players.find((p) => p.id === user.id)?.team ||
            'team1';
          // Defense-in-depth team isolation check (server already enforces this)
          if (incomingMsg.isTeamOnly && incomingMsg.team !== myTeam) {
            return prev;
          }
          if (prev.messages.some((m) => m.id === incomingMsg.id)) {
            return prev;
          }
          return {
            ...prev,
            messages: [...prev.messages, incomingMsg]
          };
        });
      },
      onStatusChange: (status) => {
        setConnectionStatus(status);
      },
      onError: (errMsg) => {
        showToast(errMsg);
      }
    });

    return () => {
      socketHandle.close();
    };
  }, [viewState, room?.id, user?.id]);

  // Local countdown display synced with server round timing
  useEffect(() => {
    if (!room || !room.isRunning || room.timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setRoom((prev) => {
        if (!prev || !prev.isRunning) return prev;
        if (prev.timeRemaining <= 1) {
          const nextRound = (prev.currentRound + 1) as 1 | 2 | 3 | 4;
          if (nextRound > 3) {
            return {
              ...prev,
              currentRound: 4,
              isRunning: false,
              timeRemaining: 0
            };
          }
          return {
            ...prev,
            currentRound: nextRound,
            timeRemaining: 180
          };
        }
        return {
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [room?.isRunning, room?.currentRound, room?.id]);

  // Derived team membership & visible messages
  const myPlayer = room?.players.find((p) => p.id === user?.id);
  const myTeam: DebateTeam = room?.currentPlayerTeam || myPlayer?.team || 'team1';
  const team1Players = room?.players.filter((p) => p.team === 'team1') || [];
  const team2Players = room?.players.filter((p) => p.team === 'team2') || [];

  const visibleMessages: DebateMessage[] = (room?.messages || []).filter((m) =>
    chatTab === 'team' ? m.isTeamOnly && m.team === myTeam : !m.isTeamOnly
  );

  // Auto-scroll to bottom when visible messages change
  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [visibleMessages.length, chatTab]);

  const handleCreateRoom = async () => {
    if (!user?.id) {
      setLobbyError('Không tìm thấy thông tin người dùng. Vui lòng tải lại trang.');
      return;
    }
    setLobbyError(null);
    setIsCreating(true);
    try {
      const createdRoom = await debateService.createRoom({
        playerId: user.id,
        playerName: user.name || 'Bạn',
        team: 'team1'
      });

      storageService.saveActiveDebateSession({
        roomId: createdRoom.id,
        code: createdRoom.code,
        playerId: user.id
      });
      setRoom(createdRoom);
      setChatTab('public');
      setViewState('room');
      showToast('✨ Đã tạo phòng tranh biện mới! Mã phòng: ' + createdRoom.code);
    } catch (err: any) {
      const msg = err?.message || 'Không thể tạo phòng tranh biện lúc này.';
      setLobbyError(msg);
      showToast(msg);
    } finally {
      setIsCreating(false);
    }
  };

  const handleJoinRoom = async () => {
    const cleanCode = roomCodeInput.trim().toUpperCase();
    if (!cleanCode) {
      setLobbyError('Vui lòng nhập mã phòng trước khi tham gia.');
      return;
    }
    if (!user?.id) {
      setLobbyError('Không tìm thấy thông tin người dùng.');
      return;
    }

    setLobbyError(null);
    setIsJoining(true);
    try {
      const { room: joinedRoom } = await debateService.joinRoom({
        code: cleanCode,
        playerId: user.id,
        playerName: user.name || 'Thành viên',
        preferredTeam: joinTeamChoice
      });

      storageService.saveActiveDebateSession({
        roomId: joinedRoom.id,
        code: joinedRoom.code,
        playerId: user.id
      });
      setRoom(joinedRoom);
      setChatTab('public');
      setViewState('room');
      showToast('✨ Đã tham gia phòng tranh biện ' + joinedRoom.code);
    } catch (err: any) {
      const msg = err?.message || 'Không thể tham gia phòng. Vui lòng kiểm tra mã phòng.';
      setLobbyError(msg);
      showToast(msg);
    } finally {
      setIsJoining(false);
    }
  };

  const handleSwitchTeam = async (targetTeam: DebateTeam) => {
    if (!room || !user?.id || targetTeam === myTeam || isSwitchingTeam) return;
    setIsSwitchingTeam(true);
    try {
      const updatedRoom = await debateService.switchTeam({
        roomId: room.id,
        playerId: user.id,
        targetTeam
      });
      setRoom(updatedRoom);
      showToast(
        targetTeam === 'team1'
          ? 'Bạn đã chuyển sang Đội 1.'
          : 'Bạn đã chuyển sang Đội 2.'
      );
    } catch (err: any) {
      showToast(err?.message || 'Không thể chuyển đội lúc này.');
    } finally {
      setIsSwitchingTeam(false);
    }
  };

  const handleLeaveRoom = () => {
    storageService.clearActiveDebateSession();
    setRoom(null);
    setSendError(null);
    setViewState('lobby');
  };

  const handleCopyCode = () => {
    if (!room) return;
    navigator.clipboard.writeText(room.code);
    setCopied(true);
    showToast('📋 Đã sao chép mã phòng!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = messageInput.trim();
    if (!cleanText || !room || !user?.id || isSending) return;

    setSendError(null);
    setIsSending(true);
    try {
      const createdMsg = await debateService.sendMessage({
        roomId: room.id,
        playerId: user.id,
        text: cleanText,
        isTeamOnly: chatTab === 'team'
      });

      setMessageInput('');
      setRoom((prev) => {
        if (!prev) return prev;
        if (prev.messages.some((m) => m.id === createdMsg.id)) {
          return prev;
        }
        return {
          ...prev,
          messages: [...prev.messages, createdMsg]
        };
      });
    } catch (err: any) {
      const errMsg = err?.message || 'Gửi tin nhắn thất bại. Vui lòng thử lại.';
      setSendError(errMsg);
      showToast(errMsg);
    } finally {
      setIsSending(false);
    }
  };

  const handleTriggerAIJudgement = async () => {
    if (!room || !user?.id) return;
    setIsJudging(true);

    try {
      const { room: judgedRoom } = await debateService.judgeRoom(room.id, user.id);
      setRoom(judgedRoom);
      recordDebateCompletion();
      setTimeout(() => {
        judgementCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    } catch (e: any) {
      console.error('Judgement error', e);
      showToast(
        e?.message || 'Không thể tổng hợp nhận xét từ AI Trọng tài lúc này. Bạn thử lại nhé.'
      );
    } finally {
      setIsJudging(false);
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const roundNames: Record<number, string> = {
    1: 'Hiệp 1: Lập luận ban đầu',
    2: 'Hiệp 2: Phản biện & Đặt câu hỏi',
    3: 'Hiệp 3: Tổng kết & Lập luận cuối',
    4: 'AI Trọng tài phân tích học thuật'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 animate-in fade-in duration-300 font-sans">
      {/* Editorial Hero Banner */}
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-10 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#777174] font-medium">
              Đấu trường đối thoại đồng đội
            </span>

            <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#292527] tracking-tight leading-[1.1]">
              12 GIÁ TRỊ — 1 TÌNH HUỐNG
            </h1>

            <p className="text-[15px] sm:text-[16px] text-[#777174] leading-relaxed max-w-xl font-normal">
              Nơi hai đội cùng khai mở một tình huống đời sống phức tạp. 3 hiệp tranh luận tập trung vào sự lập luận chặt chẽ, tính đa chiều và giá trị nhân văn, dưới sự hỗ trợ phân tích của AI Trọng tài học thuật.
            </p>
          </div>

          <div className="lg:col-span-5 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden border border-[#F0E6E8] bg-[#FFFDFD]">
            <SafeImage
              src={APP_PHOTOS.editorial.natureDialogue}
              alt="Học sinh tranh luận nhóm sôi nổi"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Tranh biện đối thoại nhân văn"
              fallbackCategory="Tranh biện"
              useLocalFallback={true}
            />
          </div>
        </div>
      </div>

      {isRestoring ? (
        <div className="max-w-2xl mx-auto bg-[#FFFFFF] rounded-2xl p-10 border border-[#F0E6E8] text-center space-y-3">
          <Loader2 size={24} className="animate-spin text-[#E8AAB7] mx-auto" />
          <p className="text-xs sm:text-sm text-[#777174]">
            Đang khôi phục phòng tranh biện và lịch sử trò chuyện của bạn...
          </p>
        </div>
      ) : viewState === 'lobby' ? (
        /* ================= LOBBY SCREEN (STRUCTURED DISCUSSION CARD) ================= */
        <div className="max-w-2xl mx-auto bg-[#FFFFFF] rounded-2xl p-6 sm:p-10 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-8">
          {/* Structured Discussion Topic Card */}
          <div className="bg-[#FFFDFD] p-6 rounded-xl border border-[#F0E6E8] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#777174]">
              <span className="font-semibold text-[#292527] uppercase tracking-wider text-[11px]">
                Ngân hàng tình huống tranh biện:
              </span>
              <span>Thời lượng: 3 hiệp</span>
            </div>
            <h4 className="text-lg font-semibold text-[#292527]">
              Mỗi phòng mới — Một chủ đề thực tế khác biệt
            </h4>
            <p className="text-xs sm:text-sm text-[#777174] leading-relaxed">
              Khi khởi tạo phòng, hệ thống sẽ chọn ngẫu nhiên một tình huống chưa lặp lại gần đây từ các nhóm chủ đề Trường học, Tình bạn, Gia đình, Mạng xã hội, Cộng đồng và Đạo đức cá nhân.
            </p>

            {/* Perspectives & Arguments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-white rounded-xl border border-[#F0E6E8]">
                <span className="text-[11px] font-semibold text-[#292527] block mb-1">
                  Hai góc nhìn cân bằng
                </span>
                <p className="text-xs text-[#777174]">
                  Mỗi tình huống thiết kế hai lập trường đối lập có cơ sở giá trị sống rõ ràng để cả hai đội đều có lý lẽ bảo vệ.
                </p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-[#F0E6E8]">
                <span className="text-[11px] font-semibold text-[#292527] block mb-1">
                  Đồng bộ chung theo phòng
                </span>
                <p className="text-xs text-[#777174]">
                  Chủ đề được gắn cố định với mã phòng; tất cả thành viên tham gia đều thấy cùng một tình huống.
                </p>
              </div>
            </div>
          </div>

          {lobbyError && (
            <div className="p-3.5 rounded-xl bg-[#fff5f6] border border-[#f5c2cd] text-xs text-[#9b2c43] flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0" />
              <span>{lobbyError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Create Room */}
            <div className="p-6 bg-[#FFFFFF] rounded-xl border border-[#F0E6E8] hover:border-[#E8AAB7] transition-colors flex flex-col justify-between space-y-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] flex items-center justify-center mb-3">
                  <Users size={18} />
                </div>
                <h4 className="font-semibold text-sm text-[#292527]">Tạo phòng đấu mới</h4>
                <p className="text-xs text-[#777174] mt-1 leading-relaxed">
                  Khởi tạo một phòng mới, nhận mã phòng để chia sẻ với bạn bè hoặc thi đấu cùng người dùng khác.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCreateRoom}
                disabled={isCreating || isJoining}
                className="w-full py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors cursor-pointer active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isCreating && <Loader2 size={14} className="animate-spin" />}
                <span>{isCreating ? 'Đang khởi tạo...' : 'Khởi tạo phòng'}</span>
              </button>
            </div>

            {/* Join Room */}
            <div className="p-6 bg-[#FFFFFF] rounded-xl border border-[#F0E6E8] hover:border-[#E8AAB7] transition-colors flex flex-col justify-between space-y-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] flex items-center justify-center mb-3">
                  <QrCode size={18} />
                </div>
                <h4 className="font-semibold text-sm text-[#292527]">Tham gia bằng mã</h4>
                <p className="text-xs text-[#777174] mt-1 leading-relaxed">
                  Nhập mã phòng được bạn bè chia sẻ để tham gia ngay vào cuộc tranh biện.
                </p>
              </div>

              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Nhập mã (Ví dụ: VAL-1024)"
                  value={roomCodeInput}
                  onChange={(e) => {
                    setRoomCodeInput(e.target.value);
                    if (lobbyError) setLobbyError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleJoinRoom();
                    }
                  }}
                  className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7]"
                />

                {/* Team selection when joining */}
                <div className="grid grid-cols-2 gap-1.5 bg-[#FFFDFD] p-1 rounded-xl border border-[#F0E6E8]">
                  <button
                    type="button"
                    onClick={() => setJoinTeamChoice('team1')}
                    className={`py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                      joinTeamChoice === 'team1'
                        ? 'bg-[#E8AAB7]/30 text-[#292527] font-semibold'
                        : 'text-[#777174] hover:text-[#292527]'
                    }`}
                  >
                    Vào Đội 1
                  </button>
                  <button
                    type="button"
                    onClick={() => setJoinTeamChoice('team2')}
                    className={`py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                      joinTeamChoice === 'team2'
                        ? 'bg-[#292527] text-white font-semibold'
                        : 'text-[#777174] hover:text-[#292527]'
                    }`}
                  >
                    Vào Đội 2
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleJoinRoom}
                  disabled={isJoining || isCreating}
                  className="w-full py-2.5 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-xl text-xs font-medium transition-opacity cursor-pointer shadow-xs active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isJoining && <Loader2 size={14} className="animate-spin" />}
                  <span>{isJoining ? 'Đang vào phòng...' : 'Vào phòng'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= ACTIVE DEBATE ROOM ================= */
        <div className="space-y-6">
          {/* Room Header Banner */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777174]">
                  Phòng #{room?.code}
                </span>
                {room?.scenarioCategory && (
                  <>
                    <span aria-hidden="true" className="text-[#777174]">
                      ·
                    </span>
                    <span className="text-[11px] font-medium text-[#292527] bg-[#E8AAB7]/25 px-2.5 py-0.5 rounded-full">
                      {room.scenarioCategory}
                    </span>
                  </>
                )}
                <span aria-hidden="true" className="text-[#777174]">
                  ·
                </span>
                <span className="text-xs font-medium text-[#292527] bg-[#FFFDFD] border border-[#F0E6E8] px-2.5 py-0.5 rounded-full">
                  {roundNames[room?.currentRound || 1]}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#292527]">
                {room?.title}
              </h2>
              {room?.situation && (
                <p className="text-xs sm:text-sm text-[#777174] leading-relaxed mt-2 max-w-3xl">
                  {room.situation}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="text-center px-4 py-2 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8]">
                <span className="text-[10px] text-[#777174] block uppercase font-medium">
                  Thời gian còn lại
                </span>
                <span className="text-lg font-semibold text-[#292527] tabular-nums">
                  {formatTimer(room?.timeRemaining || 0)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="p-2.5 rounded-xl border border-[#F0E6E8] bg-white hover:border-[#E8AAB7] text-[#292527] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Sao chép mã phòng"
              >
                {copied ? <Check size={16} className="text-[#E8AAB7]" /> : <Copy size={16} />}
                <span className="hidden sm:inline">Mã phòng</span>
              </button>

              <button
                type="button"
                onClick={handleLeaveRoom}
                className="px-3.5 py-2 text-xs font-medium text-[#777174] hover:text-[#292527] cursor-pointer"
              >
                Thoát phòng
              </button>
            </div>
          </div>

          {/* Stance Split Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className={`bg-[#FFFDFD] rounded-xl p-4 border flex items-center justify-between gap-3 ${
                myTeam === 'team1' ? 'border-[#E8AAB7]' : 'border-[#F0E6E8]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#E8AAB7] text-[#292527] flex items-center justify-center font-semibold text-xs shrink-0">
                  Đ1
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[#292527] block">
                    Đội 1 {myTeam === 'team1' ? '(Bạn)' : ''}
                  </span>
                  <span className="text-[11px] text-[#777174] block truncate">
                    {room?.team1Stance}
                  </span>
                  {team1Players.length > 0 && (
                    <span className="text-[10px] text-[#777174] block truncate mt-0.5">
                      Thành viên: {team1Players.map((p) => p.name).join(', ')}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[10px] font-medium text-[#777174] uppercase">
                  {team1Players.length} thành viên
                </span>
                {myTeam !== 'team1' && (
                  <button
                    type="button"
                    disabled={isSwitchingTeam}
                    onClick={() => handleSwitchTeam('team1')}
                    className="text-[10px] font-medium text-[#292527] hover:text-[#E8AAB7] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <ArrowLeftRight size={10} />
                    <span>Chuyển sang Đội 1</span>
                  </button>
                )}
              </div>
            </div>

            <div
              className={`bg-[#FFFDFD] rounded-xl p-4 border flex items-center justify-between gap-3 ${
                myTeam === 'team2' ? 'border-[#E8AAB7]' : 'border-[#F0E6E8]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#292527] text-white flex items-center justify-center font-semibold text-xs shrink-0">
                  Đ2
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[#292527] block">
                    Đội 2 {myTeam === 'team2' ? '(Bạn)' : ''}
                  </span>
                  <span className="text-[11px] text-[#777174] block truncate">
                    {room?.team2Stance}
                  </span>
                  {team2Players.length > 0 && (
                    <span className="text-[10px] text-[#777174] block truncate mt-0.5">
                      Thành viên: {team2Players.map((p) => p.name).join(', ')}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[10px] font-medium text-[#777174] uppercase">
                  {team2Players.length} thành viên
                </span>
                {myTeam !== 'team2' && (
                  <button
                    type="button"
                    disabled={isSwitchingTeam}
                    onClick={() => handleSwitchTeam('team2')}
                    className="text-[10px] font-medium text-[#292527] hover:text-[#E8AAB7] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <ArrowLeftRight size={10} />
                    <span>Chuyển sang Đội 2</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Main Debate Chat Area & AI Judge */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex flex-col h-[520px] overflow-hidden">
            {/* Chat Tabs */}
            <div className="px-4 sm:px-6 py-3 border-b border-[#F0E6E8] flex flex-wrap items-center justify-between gap-2 bg-[#FFFDFD]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setChatTab('public')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    chatTab === 'public'
                      ? 'bg-[#FFFFFF] text-[#292527] shadow-xs border border-[#F0E6E8]'
                      : 'text-[#777174] hover:text-[#292527]'
                  }`}
                >
                  Kênh Tranh Luận Chung
                </button>
                <button
                  type="button"
                  onClick={() => setChatTab('team')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    chatTab === 'team'
                      ? 'bg-[#FFFFFF] text-[#292527] shadow-xs border border-[#F0E6E8]'
                      : 'text-[#777174] hover:text-[#292527]'
                  }`}
                >
                  {myTeam === 'team1' ? 'Kênh Nội Bộ Đội 1' : 'Kênh Nội Bộ Đội 2'}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border ${
                    connectionStatus === 'connected'
                      ? 'bg-[#f0f9f4] text-[#1b6b3e] border-[#d2edd9]'
                      : connectionStatus === 'connecting' || connectionStatus === 'reconnecting'
                        ? 'bg-[#fff8eb] text-[#8a5b00] border-[#ffe0ad]'
                        : 'bg-[#fff5f6] text-[#9b2c43] border-[#f5c2cd]'
                  }`}
                >
                  {connectionStatus === 'connected' ? (
                    <Wifi size={11} />
                  ) : connectionStatus === 'disconnected' ? (
                    <WifiOff size={11} />
                  ) : (
                    <Loader2 size={11} className="animate-spin" />
                  )}
                  <span>
                    {connectionStatus === 'connected'
                      ? 'Đồng bộ trực tiếp'
                      : connectionStatus === 'reconnecting'
                        ? 'Đang kết nối lại...'
                        : connectionStatus === 'connecting'
                          ? 'Đang kết nối...'
                          : 'Mất kết nối'}
                  </span>
                </span>

                {room?.currentRound === 3 && (
                  <button
                    type="button"
                    onClick={handleTriggerAIJudgement}
                    disabled={isJudging}
                    className="px-3.5 py-1.5 bg-[#292527] hover:bg-black text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all shadow-xs disabled:opacity-50 cursor-pointer active:scale-95"
                  >
                    <Shield size={13} className="text-[#E8AAB7]" />
                    <span>{isJudging ? 'Đang phân tích...' : 'Mời AI Trọng Tài'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div ref={messagesContainerRef} className="flex-1 p-6 overflow-y-auto space-y-4">
              {visibleMessages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center">
                  <p className="text-xs text-[#777174] max-w-sm leading-relaxed">
                    {chatTab === 'team'
                      ? `Chưa có tin nhắn nào trong Kênh Nội Bộ ${
                          myTeam === 'team1' ? 'Đội 1' : 'Đội 2'
                        }. Tin nhắn tại đây chỉ hiển thị cho các thành viên cùng đội.`
                      : 'Chưa có tin nhắn nào trong Kênh Tranh Luận Chung.'}
                  </p>
                </div>
              ) : (
                visibleMessages.map((msg) => {
                  const isSelf = msg.senderId === user?.id;
                  const isSys = msg.senderId === 'sys';

                  if (isSys) {
                    return (
                      <div key={msg.id} className="text-center py-2">
                        <span className="inline-block text-[11px] font-normal text-[#777174] bg-[#FFFDFD] px-3 py-1 rounded-full border border-[#F0E6E8]">
                          {msg.text}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] text-[#777174] mb-1">
                        <span className="font-semibold text-[#292527]">{msg.senderName}</span>
                        <span>({msg.team === 'team1' ? 'Đội 1' : 'Đội 2'})</span>
                        <span aria-hidden="true">·</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <div
                        className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          isSelf
                            ? 'bg-[#292527] text-white rounded-tr-xs'
                            : 'bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8] rounded-tl-xs'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Send error notice if any */}
            {sendError && (
              <div className="px-4 py-2 bg-[#fff5f6] border-t border-[#f5c2cd] text-[11px] text-[#9b2c43] flex items-center gap-1.5">
                <AlertCircle size={13} className="shrink-0" />
                <span>{sendError}</span>
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={handleSendMessage}
              className="p-4 border-t border-[#F0E6E8] flex items-center gap-3 bg-[#FFFFFF]"
            >
              <input
                type="text"
                value={messageInput}
                onChange={(e) => {
                  setMessageInput(e.target.value);
                  if (sendError) setSendError(null);
                }}
                disabled={isSending}
                placeholder={
                  chatTab === 'team'
                    ? `Bàn luận chiến lược kín với đồng đội ${
                        myTeam === 'team1' ? 'Đội 1' : 'Đội 2'
                      }...`
                    : 'Đưa ra luận điểm phản biện văn minh...'
                }
                className="flex-1 px-4 py-2.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs sm:text-sm text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSending || !messageInput.trim()}
                className="px-4 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95 disabled:opacity-50"
              >
                {isSending ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Send size={13} />
                )}
                <span>{isSending ? 'Đang gửi...' : 'Gửi'}</span>
              </button>
            </form>
          </div>

          {/* AI Judgement Outcome Card (Round 4) */}
          {room?.judgement && (() => {
            const j = room.judgement;
            const t1Strengths =
              j.team1Evaluation?.strengths || j.strengthsTeam1?.join(' ') || '';
            const t1Weaknesses =
              j.team1Evaluation?.weaknesses || j.improvementsTeam1?.join(' ') || '';
            const t1Suggestion = j.team1Evaluation?.suggestion || '';

            const t2Strengths =
              j.team2Evaluation?.strengths || j.strengthsTeam2?.join(' ') || '';
            const t2Weaknesses =
              j.team2Evaluation?.weaknesses || j.improvementsTeam2?.join(' ') || '';
            const t2Suggestion = j.team2Evaluation?.suggestion || '';

            const conclusionText = j.refereeConclusion || j.perspectiveSynthesis || '';

            return (
              <div
                ref={judgementCardRef}
                className="bg-[#FFFDFD] rounded-2xl border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <AIAvatar size="sm" />
                    <span className="text-sm font-semibold text-[#292527]">
                      Phân tích học thuật từ AI Trọng tài
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#292527] bg-[#FFFFFF] px-3 py-1.5 rounded-xl border border-[#F0E6E8]">
                    ĐIỂM SỐ: Đội 1: {j.gameScore.team1}/100 | Đội 2: {j.gameScore.team2}/100
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Đội 1 */}
                  <div className="bg-[#FFFFFF] rounded-xl border border-[#E8AAB7]/70 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-[#E8AAB7] text-[#292527] flex items-center justify-center font-semibold text-[11px]">
                        Đ1
                      </span>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#292527]">
                        ĐÁNH GIÁ ĐỘI 1
                      </h4>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#292527] leading-relaxed">
                      {t1Strengths && (
                        <li>
                          <span className="font-semibold">Điểm mạnh:</span>{' '}
                          <span className="text-[#4a4447]">{t1Strengths}</span>
                        </li>
                      )}
                      {t1Weaknesses && (
                        <li>
                          <span className="font-semibold">Điểm cần cải thiện:</span>{' '}
                          <span className="text-[#4a4447]">{t1Weaknesses}</span>
                        </li>
                      )}
                      {t1Suggestion && (
                        <li>
                          <span className="font-semibold">Gợi ý:</span>{' '}
                          <span className="text-[#4a4447]">{t1Suggestion}</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Đội 2 */}
                  <div className="bg-[#FFFFFF] rounded-xl border border-[#F0E6E8] p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-[#292527] text-white flex items-center justify-center font-semibold text-[11px]">
                        Đ2
                      </span>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#292527]">
                        ĐÁNH GIÁ ĐỘI 2
                      </h4>
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#292527] leading-relaxed">
                      {t2Strengths && (
                        <li>
                          <span className="font-semibold">Điểm mạnh:</span>{' '}
                          <span className="text-[#4a4447]">{t2Strengths}</span>
                        </li>
                      )}
                      {t2Weaknesses && (
                        <li>
                          <span className="font-semibold">Điểm cần cải thiện:</span>{' '}
                          <span className="text-[#4a4447]">{t2Weaknesses}</span>
                        </li>
                      )}
                      {t2Suggestion && (
                        <li>
                          <span className="font-semibold">Gợi ý:</span>{' '}
                          <span className="text-[#4a4447]">{t2Suggestion}</span>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* Kết luận & Lý do chấm điểm */}
                <div className="bg-[#FFFFFF] rounded-xl border border-[#F0E6E8] p-4 space-y-2.5">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#292527] mb-1">
                      KẾT LUẬN TRỌNG TÀI
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#292527] leading-relaxed">
                      {conclusionText}
                    </p>
                  </div>

                  {j.gameScore.explanation && (
                    <div className="pt-2 border-t border-[#F0E6E8] text-xs text-[#777174] leading-relaxed">
                      <span className="font-semibold text-[#292527]">Lý do chấm điểm: </span>
                      <span>{j.gameScore.explanation}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
