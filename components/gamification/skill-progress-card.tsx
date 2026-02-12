import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import type { Skill } from '@/contexts/game-context';

interface SkillProgressCardProps {
  skill: Skill;
  getXpForNextLevel: (level: number) => number;
}

export function SkillProgressCard({ skill, getXpForNextLevel }: SkillProgressCardProps) {
  const xpForCurrentLevel = getXpForNextLevel(skill.level);
  const previousLevelXp = skill.level > 1 
    ? Array.from({ length: skill.level - 1 }, (_, i) => 100 + i * 50).reduce((a, b) => a + b, 0)
    : 0;
  const currentLevelXp = skill.xp - previousLevelXp;
  const progress = Math.min(currentLevelXp / xpForCurrentLevel, 1);

  const getLevelColor = (level: number) => {
    if (level >= 10) return '#FFD700'; // Gold
    if (level >= 7) return '#C0C0C0'; // Silver
    if (level >= 4) return '#CD7F32'; // Bronze
    return '#4A90D9'; // Blue
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.emojiContainer}>
          <ThemedText style={styles.emoji}>{skill.emoji}</ThemedText>
        </View>
        <View style={styles.titleContainer}>
          <ThemedText type="subtitle" style={styles.skillName}>{skill.name}</ThemedText>
          <View style={styles.levelBadge}>
            <ThemedText style={[styles.levelText, { color: getLevelColor(skill.level) }]}>
              Lv. {skill.level}
            </ThemedText>
          </View>
        </View>
        {skill.currentStreak > 0 && (
          <View style={styles.streakBadge}>
            <ThemedText style={styles.streakText}>🔥 {skill.currentStreak}</ThemedText>
          </View>
        )}
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${progress * 100}%`, backgroundColor: getLevelColor(skill.level) }
            ]} 
          />
        </View>
        <ThemedText style={styles.xpText}>
          {currentLevelXp} / {xpForCurrentLevel} XP
        </ThemedText>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <ThemedText style={styles.statValue}>{skill.totalSessions}</ThemedText>
          <ThemedText style={styles.statLabel}>Sessions</ThemedText>
        </View>
        <View style={styles.stat}>
          <ThemedText style={styles.statValue}>{formatTime(skill.totalMinutes)}</ThemedText>
          <ThemedText style={styles.statLabel}>Total Time</ThemedText>
        </View>
        <View style={styles.stat}>
          <ThemedText style={styles.statValue}>{skill.longestStreak}</ThemedText>
          <ThemedText style={styles.statLabel}>Best Streak</ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emojiContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emoji: {
    fontSize: 24,
  },
  titleContainer: {
    flex: 1,
  },
  skillName: {
    fontSize: 18,
  },
  levelBadge: {
    marginTop: 2,
  },
  levelText: {
    fontSize: 13,
    fontWeight: '700',
  },
  streakBadge: {
    backgroundColor: 'rgba(255, 100, 0, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  streakText: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  xpText: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'right',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    opacity: 0.6,
    marginTop: 2,
  },
});
