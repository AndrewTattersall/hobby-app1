import React, { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';

export interface Skill {
  id: string;
  name: string;
  emoji: string;
  totalSessions: number;
  currentStreak: number;
  longestStreak: number;
  totalMinutes: number;
  level: number;
  xp: number;
  lastPracticed: string | null;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlockedAt: string | null;
  requirement: number;
  type: 'streak' | 'sessions' | 'skills' | 'minutes';
}

interface GameState {
  skills: Skill[];
  achievements: Achievement[];
  totalXp: number;
  globalStreak: number;
  longestGlobalStreak: number;
  lastActiveDate: string | null;
}

interface GameContextValue extends GameState {
  addSkill: (name: string, emoji: string) => void;
  logPractice: (skillId: string, minutes: number) => void;
  getLevel: (xp: number) => number;
  getXpForNextLevel: (level: number) => number;
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: 'First Steps', description: 'Complete your first practice session', emoji: '🎯', unlockedAt: null, requirement: 1, type: 'sessions' },
  { id: '2', title: 'Getting Started', description: 'Practice 5 sessions', emoji: '🌟', unlockedAt: null, requirement: 5, type: 'sessions' },
  { id: '3', title: 'Dedicated', description: 'Practice 25 sessions', emoji: '💪', unlockedAt: null, requirement: 25, type: 'sessions' },
  { id: '4', title: 'Streak Starter', description: 'Achieve a 3-day streak', emoji: '🔥', unlockedAt: null, requirement: 3, type: 'streak' },
  { id: '5', title: 'On Fire', description: 'Achieve a 7-day streak', emoji: '🔥🔥', unlockedAt: null, requirement: 7, type: 'streak' },
  { id: '6', title: 'Unstoppable', description: 'Achieve a 30-day streak', emoji: '🔥🔥🔥', unlockedAt: null, requirement: 30, type: 'streak' },
  { id: '7', title: 'Multi-talented', description: 'Learn 3 different skills', emoji: '🎨', unlockedAt: null, requirement: 3, type: 'skills' },
  { id: '8', title: 'Renaissance', description: 'Learn 5 different skills', emoji: '🎭', unlockedAt: null, requirement: 5, type: 'skills' },
  { id: '9', title: 'Hour Hero', description: 'Practice for 60 total minutes', emoji: '⏱️', unlockedAt: null, requirement: 60, type: 'minutes' },
  { id: '10', title: 'Time Master', description: 'Practice for 600 total minutes', emoji: '⌛', unlockedAt: null, requirement: 600, type: 'minutes' },
];

const SAMPLE_SKILLS: Skill[] = [
  { id: '1', name: 'Guitar', emoji: '🎸', totalSessions: 12, currentStreak: 5, longestStreak: 7, totalMinutes: 180, level: 3, xp: 350, lastPracticed: new Date().toISOString().split('T')[0] },
  { id: '2', name: 'Painting', emoji: '🎨', totalSessions: 8, currentStreak: 2, longestStreak: 4, totalMinutes: 120, level: 2, xp: 180, lastPracticed: new Date().toISOString().split('T')[0] },
  { id: '3', name: 'Cooking', emoji: '👨‍🍳', totalSessions: 15, currentStreak: 0, longestStreak: 10, totalMinutes: 300, level: 4, xp: 520, lastPracticed: '2024-02-08' },
  { id: '4', name: 'Photography', emoji: '📷', totalSessions: 5, currentStreak: 1, longestStreak: 3, totalMinutes: 75, level: 1, xp: 95, lastPracticed: new Date().toISOString().split('T')[0] },
];

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [skills, setSkills] = useState<Skill[]>(SAMPLE_SKILLS);
  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    // Pre-unlock some achievements based on sample data
    const unlocked = [...DEFAULT_ACHIEVEMENTS];
    const totalSessions = SAMPLE_SKILLS.reduce((sum, s) => sum + s.totalSessions, 0);
    const totalMinutes = SAMPLE_SKILLS.reduce((sum, s) => sum + s.totalMinutes, 0);
    const maxStreak = Math.max(...SAMPLE_SKILLS.map(s => s.longestStreak));
    
    unlocked.forEach(a => {
      if (a.type === 'sessions' && totalSessions >= a.requirement) {
        a.unlockedAt = new Date().toISOString();
      }
      if (a.type === 'skills' && SAMPLE_SKILLS.length >= a.requirement) {
        a.unlockedAt = new Date().toISOString();
      }
      if (a.type === 'streak' && maxStreak >= a.requirement) {
        a.unlockedAt = new Date().toISOString();
      }
      if (a.type === 'minutes' && totalMinutes >= a.requirement) {
        a.unlockedAt = new Date().toISOString();
      }
    });
    return unlocked;
  });
  const [globalStreak, setGlobalStreak] = useState(5);
  const [longestGlobalStreak, setLongestGlobalStreak] = useState(10);
  const [lastActiveDate, setLastActiveDate] = useState<string | null>(new Date().toISOString().split('T')[0]);

  const totalXp = useMemo(() => skills.reduce((sum, skill) => sum + skill.xp, 0), [skills]);

  const getLevel = useCallback((xp: number) => {
    // XP thresholds: 0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700...
    let level = 1;
    let threshold = 100;
    let remaining = xp;
    while (remaining >= threshold) {
      remaining -= threshold;
      level++;
      threshold = 100 + (level - 1) * 50;
    }
    return level;
  }, []);

  const getXpForNextLevel = useCallback((level: number) => {
    return 100 + (level - 1) * 50;
  }, []);

  const checkAchievements = useCallback((updatedSkills: Skill[], newGlobalStreak: number) => {
    const totalSessions = updatedSkills.reduce((sum, s) => sum + s.totalSessions, 0);
    const totalMinutes = updatedSkills.reduce((sum, s) => sum + s.totalMinutes, 0);
    const maxStreak = Math.max(newGlobalStreak, ...updatedSkills.map(s => s.longestStreak));
    const now = new Date().toISOString();

    setAchievements(prev => prev.map(a => {
      if (a.unlockedAt) return a;
      
      let unlocked = false;
      if (a.type === 'sessions' && totalSessions >= a.requirement) unlocked = true;
      if (a.type === 'skills' && updatedSkills.length >= a.requirement) unlocked = true;
      if (a.type === 'streak' && maxStreak >= a.requirement) unlocked = true;
      if (a.type === 'minutes' && totalMinutes >= a.requirement) unlocked = true;
      
      return unlocked ? { ...a, unlockedAt: now } : a;
    }));
  }, []);

  const addSkill = useCallback((name: string, emoji: string) => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name,
      emoji,
      totalSessions: 0,
      currentStreak: 0,
      longestStreak: 0,
      totalMinutes: 0,
      level: 1,
      xp: 0,
      lastPracticed: null,
    };
    setSkills(prev => {
      const updated = [...prev, newSkill];
      checkAchievements(updated, globalStreak);
      return updated;
    });
  }, [globalStreak, checkAchievements]);

  const logPractice = useCallback((skillId: string, minutes: number) => {
    const today = new Date().toISOString().split('T')[0];
    const xpGained = Math.floor(minutes * 2);

    setSkills(prev => {
      const updated = prev.map(skill => {
        if (skill.id !== skillId) return skill;

        const isConsecutiveDay = skill.lastPracticed && 
          new Date(today).getTime() - new Date(skill.lastPracticed).getTime() <= 86400000;
        
        const newStreak = isConsecutiveDay ? skill.currentStreak + 1 : 1;
        const newXp = skill.xp + xpGained;

        return {
          ...skill,
          totalSessions: skill.totalSessions + 1,
          currentStreak: newStreak,
          longestStreak: Math.max(skill.longestStreak, newStreak),
          totalMinutes: skill.totalMinutes + minutes,
          xp: newXp,
          level: getLevel(newXp),
          lastPracticed: today,
        };
      });

      // Update global streak
      let newGlobalStreak = globalStreak;
      if (lastActiveDate !== today) {
        const isConsecutive = lastActiveDate && 
          new Date(today).getTime() - new Date(lastActiveDate).getTime() <= 86400000;
        newGlobalStreak = isConsecutive ? globalStreak + 1 : 1;
        setGlobalStreak(newGlobalStreak);
        setLongestGlobalStreak(prev => Math.max(prev, newGlobalStreak));
        setLastActiveDate(today);
      }

      checkAchievements(updated, newGlobalStreak);
      return updated;
    });
  }, [globalStreak, lastActiveDate, getLevel, checkAchievements]);

  const value = useMemo<GameContextValue>(() => ({
    skills,
    achievements,
    totalXp,
    globalStreak,
    longestGlobalStreak,
    lastActiveDate,
    addSkill,
    logPractice,
    getLevel,
    getXpForNextLevel,
  }), [skills, achievements, totalXp, globalStreak, longestGlobalStreak, lastActiveDate, addSkill, logPractice, getLevel, getXpForNextLevel]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
