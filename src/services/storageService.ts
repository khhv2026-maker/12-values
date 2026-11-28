import { UserProfile, UserReflection, SupportTicket, MediaItem, Achievement } from '../types';
import { INITIAL_ACHIEVEMENTS } from '../data/achievements';
import { MEDIA_DATA } from '../data/media';

const STORAGE_KEYS = {
  USER: '12_values_user',
  PIECES: '12_values_pieces',
  REFLECTIONS: '12_values_reflections',
  ACHIEVEMENTS: '12_values_achievements',
  MEDIA: '12_values_media',
  TICKETS: '12_values_tickets',
  THEME: '12_values_theme',
  ACTIVE_DEBATE: '12_values_active_debate_room'
};

const DEFAULT_USER: UserProfile = {
  id: 'user_' + Date.now(),
  name: '',
  bio: '',
  joinedAt: new Date().toISOString(),
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedDates: [new Date().toISOString().split('T')[0]],
  completedLessons: [],
  completedSituations: [],
  earnedPieces: [],
  debateCount: 0,
  reflections: []
};

export const storageService = {
  getUser(): UserProfile | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      if (!data) return null;
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  saveUser(user: UserProfile): void {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (e) {
      console.error('Failed to save user', e);
    }
  },

  initUser(name: string, bio?: string): UserProfile {
    const today = new Date().toISOString().split('T')[0];
    const randomSuffix = Math.random().toString(36).slice(2, 8);
    const user: UserProfile = {
      ...DEFAULT_USER,
      id: `user_${Date.now()}_${randomSuffix}`,
      name: name.trim(),
      bio: bio?.trim() || '',
      joinedAt: new Date().toISOString(),
      lastActiveDate: today,
      completedDates: [today]
    };
    this.saveUser(user);
    return user;
  },

  updateStreak(): { streak: number; isNewDay: boolean } {
    const user = this.getUser();
    if (!user) return { streak: 1, isNewDay: false };

    const today = new Date().toISOString().split('T')[0];
    if (user.lastActiveDate === today) {
      return { streak: user.streak, isNewDay: false };
    }

    const lastDate = new Date(user.lastActiveDate);
    const currDate = new Date(today);
    const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

    let newStreak = user.streak;
    if (diffDays === 1) {
      newStreak += 1;
    } else if (diffDays > 1) {
      newStreak = 1;
    }

    const completedDates = Array.from(new Set([...(user.completedDates || []), today]));
    const updatedUser: UserProfile = {
      ...user,
      streak: newStreak,
      lastActiveDate: today,
      completedDates
    };
    this.saveUser(updatedUser);
    return { streak: newStreak, isNewDay: true };
  },

  getPieces(): number[] {
    const user = this.getUser();
    return user?.earnedPieces || [];
  },

  addPiece(pieceId: number): { added: boolean; total: number; allCompleted: boolean } {
    const user = this.getUser();
    if (!user) return { added: false, total: 0, allCompleted: false };

    const currentPieces = new Set(user.earnedPieces || []);
    const wasNew = !currentPieces.has(pieceId);
    currentPieces.add(pieceId);

    const updatedPieces = Array.from(currentPieces);
    user.earnedPieces = updatedPieces;
    this.saveUser(user);

    // Update achievements
    this.updateAchievementProgress('puzzle-collector', updatedPieces.length);
    if (updatedPieces.length >= 12) {
      this.updateAchievementProgress('master-journey', 12);
    }

    return {
      added: wasNew,
      total: updatedPieces.length,
      allCompleted: updatedPieces.length >= 12
    };
  },

  getReflections(): UserReflection[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REFLECTIONS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveReflection(reflection: UserReflection): void {
    try {
      const current = this.getReflections();
      const updated = [reflection, ...current.filter(r => r.id !== reflection.id)];
      localStorage.setItem(STORAGE_KEYS.REFLECTIONS, JSON.stringify(updated));

      const user = this.getUser();
      if (user) {
        const completed = new Set(user.completedSituations || []);
        completed.add(reflection.situationId);
        user.completedSituations = Array.from(completed);
        user.reflections = updated;
        this.saveUser(user);

        // Update achievements
        this.updateAchievementProgress('keen-observer', completed.size);
        this.updateAchievementProgress('deep-reflector', completed.size);
      }
    } catch (e) {
      console.error('Failed to save reflection', e);
    }
  },

  recordLessonComplete(valueId: string): void {
    const user = this.getUser();
    if (!user) return;

    const lessons = new Set(user.completedLessons || []);
    lessons.add(valueId as any);
    user.completedLessons = Array.from(lessons) as any;
    this.saveUser(user);

    this.updateAchievementProgress('first-step', 1);
  },

  recordDebateComplete(): void {
    const user = this.getUser();
    if (!user) return;
    user.debateCount = (user.debateCount || 0) + 1;
    this.saveUser(user);

    this.updateAchievementProgress('debater', user.debateCount);
  },

  getAchievements(): Achievement[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
      if (!data) return INITIAL_ACHIEVEMENTS;
      return JSON.parse(data);
    } catch {
      return INITIAL_ACHIEVEMENTS;
    }
  },

  updateAchievementProgress(achievementId: string, current: number): void {
    try {
      const achievements = this.getAchievements();
      const updated = achievements.map(ach => {
        if (ach.id === achievementId) {
          const newCurrent = Math.max(ach.current, current);
          const unlocked = newCurrent >= ach.target;
          return {
            ...ach,
            current: newCurrent,
            unlocked,
            unlockedAt: unlocked && !ach.unlocked ? new Date().toISOString() : ach.unlockedAt
          };
        }
        return ach;
      });
      localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to update achievements', e);
    }
  },

  getMedia(): MediaItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEDIA);
      if (!data) return MEDIA_DATA;
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        const customItems = parsed.filter((m: any) => m.isCustom);
        // Prepend custom items, followed by MEDIA_DATA
        return [...customItems, ...MEDIA_DATA];
      }
      return MEDIA_DATA;
    } catch {
      return MEDIA_DATA;
    }
  },

  addMedia(item: Omit<MediaItem, 'id'>): MediaItem {
    const newItem: MediaItem = {
      ...item,
      id: 'custom_med_' + Date.now(),
      isCustom: true
    };
    const current = this.getMedia();
    const updated = [newItem, ...current];
    try {
      localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save media', e);
    }
    return newItem;
  },

  getTickets(): SupportTicket[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TICKETS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveTicket(ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'status'>): SupportTicket {
    const newTicket: SupportTicket = {
      ...ticket,
      id: 'ticket_' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'Đã tiếp nhận'
    };
    try {
      const current = this.getTickets();
      const updated = [newTicket, ...current];
      localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save ticket', e);
    }
    return newTicket;
  },

  getActiveDebateSession(): { roomId: string; code: string; playerId: string } | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ACTIVE_DEBATE);
      if (!data) return null;
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed.roomId === 'string' && typeof parsed.playerId === 'string') {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  },

  saveActiveDebateSession(session: { roomId: string; code: string; playerId: string }): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_DEBATE, JSON.stringify(session));
    } catch (e) {
      console.error('Failed to save active debate session', e);
    }
  },

  clearActiveDebateSession(): void {
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_DEBATE);
  },

  resetAllData(): void {
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.PIECES);
    localStorage.removeItem(STORAGE_KEYS.REFLECTIONS);
    localStorage.removeItem(STORAGE_KEYS.ACHIEVEMENTS);
    localStorage.removeItem(STORAGE_KEYS.MEDIA);
    localStorage.removeItem(STORAGE_KEYS.TICKETS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_DEBATE);
  }
};
