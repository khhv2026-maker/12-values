import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, UserReflection, Achievement, PuzzlePiece } from '../types';
import { storageService } from '../services/storageService';
import { PUZZLE_PIECES_DATA } from '../data/achievements';
import confetti from 'canvas-confetti';

interface AppContextType {
  user: UserProfile | null;
  streak: number;
  pieces: number[];
  achievements: Achievement[];
  isMentorOpen: boolean;
  mentorPrefill: string;
  newPieceUnlocked: PuzzlePiece | null;
  toastMessage: string | null;
  isDemoActive: boolean;
  openMentor: (prefillPrompt?: string) => void;
  closeMentor: () => void;
  showToast: (msg: string) => void;
  clearNewPiece: () => void;
  saveUserProfile: (name: string, bio?: string) => void;
  markLessonComplete: (valueId: string) => void;
  saveSituationReflection: (reflection: UserReflection, pieceId: number) => void;
  recordDebateCompletion: () => void;
  resetAllData: () => void;
  triggerCelebration: () => void;
  startDemo: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => storageService.getUser());
  const [streak, setStreak] = useState<number>(() => user?.streak || 1);
  const [pieces, setPieces] = useState<number[]>(() => user?.earnedPieces || []);
  const [achievements, setAchievements] = useState<Achievement[]>(() => storageService.getAchievements());
  const [isMentorOpen, setIsMentorOpen] = useState(false);
  const [mentorPrefill, setMentorPrefill] = useState('');
  const [newPieceUnlocked, setNewPieceUnlocked] = useState<PuzzlePiece | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDemoActive, setIsDemoActive] = useState(false);

  useEffect(() => {
    // Check & update daily streak on app load
    if (user) {
      const streakInfo = storageService.updateStreak();
      setStreak(streakInfo.streak);
      setUser(storageService.getUser());

      // Daily reflection reminder toast (once per day)
      const todayStr = new Date().toISOString().split('T')[0];
      const lastDailyToastKey = '12_values_last_daily_toast';
      const lastDailyToast = localStorage.getItem(lastDailyToastKey);
      if (lastDailyToast !== todayStr) {
        localStorage.setItem(lastDailyToastKey, todayStr);
        setTimeout(() => {
          showToast('🌱 Chào bạn! Hãy dành 3 phút hôm nay để phản tư và nuôi dưỡng một giá trị sống nhé.');
        }, 1200);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  };

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Safely ignore if canvas not supported
    }
  };

  const openMentor = (prefillPrompt?: string) => {
    if (prefillPrompt) {
      setMentorPrefill(prefillPrompt);
    }
    setIsMentorOpen(true);
  };

  const closeMentor = () => {
    setIsMentorOpen(false);
    setMentorPrefill('');
  };

  const clearNewPiece = () => {
    setNewPieceUnlocked(null);
  };

  const saveUserProfile = (name: string, bio?: string) => {
    const updated = storageService.initUser(name, bio);
    setUser(updated);
    setStreak(updated.streak);
    setPieces(updated.earnedPieces || []);
    setAchievements(storageService.getAchievements());
    showToast(`Chào mừng bạn, ${name}! Mây đã sẵn sàng đồng hành.`);
  };

  const markLessonComplete = (valueId: string) => {
    storageService.recordLessonComplete(valueId);
    setUser(storageService.getUser());
    setAchievements(storageService.getAchievements());
    showToast('✨ Bạn đã hoàn thành một bài học giá trị sống!');
  };

  const saveSituationReflection = (reflection: UserReflection, pieceId: number) => {
    storageService.saveReflection(reflection);
    const pieceResult = storageService.addPiece(pieceId);
    
    setUser(storageService.getUser());
    setPieces(storageService.getPieces());
    setAchievements(storageService.getAchievements());

    if (pieceResult.added) {
      const pieceData = PUZZLE_PIECES_DATA.find(p => p.id === pieceId) || {
        id: pieceId,
        title: `Mảnh ghép số ${pieceId}`,
        associatedValue: 'Giá trị sống',
        unlocked: true,
        quote: 'Mỗi suy ngẫm là một bước tiến trên hành trình thấu hiểu bản thân.',
        illustrationSeed: 'gem'
      };
      setNewPieceUnlocked(pieceData);
      triggerCelebration();
    } else {
      showToast('Đã lưu bài phản tư của bạn thành công!');
    }
  };

  const recordDebateCompletion = () => {
    storageService.recordDebateComplete();
    setUser(storageService.getUser());
    setAchievements(storageService.getAchievements());
    showToast('⚔️ Bạn vừa hoàn thành một phiên tranh biện học thuật!');
  };

  const resetAllData = () => {
    storageService.resetAllData();
    setUser(null);
    setStreak(1);
    setPieces([]);
    setAchievements(storageService.getAchievements());
    setIsDemoActive(false);
    showToast('Đã đặt lại dữ liệu mẫu của ứng dụng.');
  };

  const startDemo = () => {
    const demoUser = storageService.initUser(
      'Tuấn Minh (Giám khảo Demo)',
      'Học sinh lớp 11 đam mê Tâm lý học hành vi & Giáo dục khai phóng'
    );
    // Add 4 pieces for instant demo richness
    storageService.addPiece(1);
    storageService.addPiece(2);
    storageService.addPiece(3);
    storageService.addPiece(4);
    storageService.recordLessonComplete('yeu-thuong');
    storageService.recordLessonComplete('trach-nhiem');

    setUser(storageService.getUser());
    setPieces(storageService.getPieces());
    setAchievements(storageService.getAchievements());
    setIsDemoActive(true);
    triggerCelebration();
    showToast('🎬 Đã kích hoạt chế độ Demo Trình Diễn!');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        streak,
        pieces,
        achievements,
        isMentorOpen,
        mentorPrefill,
        newPieceUnlocked,
        toastMessage,
        isDemoActive,
        openMentor,
        closeMentor,
        showToast,
        clearNewPiece,
        saveUserProfile,
        markLessonComplete,
        saveSituationReflection,
        recordDebateCompletion,
        resetAllData,
        triggerCelebration,
        startDemo
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
