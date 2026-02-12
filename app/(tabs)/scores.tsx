import { ScrollView, StyleSheet, View } from 'react-native';
import { useMemo } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StreakBadge, SkillProgressCard, AchievementBadge } from '@/components/gamification';
import { useGame } from '@/contexts/game-context';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function ScoresScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const { 
    skills, 
    achievements, 
    totalXp, 
    globalStreak, 
    longestGlobalStreak,
    getLevel,
    getXpForNextLevel,
  } = useGame();

  const globalLevel = getLevel(totalXp);
  const unlockedCount = achievements.filter(a => a.unlockedAt).length;

  const sortedSkills = useMemo(() => 
    [...skills].sort((a, b) => b.xp - a.xp),
    [skills]
  );

  const sortedAchievements = useMemo(() => 
    [...achievements].sort((a, b) => {
      // Unlocked first, then by type
      if (a.unlockedAt && !b.unlockedAt) return -1;
      if (!a.unlockedAt && b.unlockedAt) return 1;
      return 0;
    }),
    [achievements]
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor }]}>
      <ThemedView style={styles.content}>
        {/* Header Stats */}
        <View style={styles.headerStats}>
          <ThemedText type="title" style={styles.pageTitle}>High Scores</ThemedText>
          <View style={styles.globalStats}>
            <View style={styles.globalStatItem}>
              <ThemedText style={styles.globalStatValue}>🏆</ThemedText>
              <ThemedText style={styles.globalStatLabel}>Level {globalLevel}</ThemedText>
            </View>
            <View style={styles.globalStatItem}>
              <ThemedText style={styles.globalStatValue}>⭐</ThemedText>
              <ThemedText style={styles.globalStatLabel}>{totalXp} XP</ThemedText>
            </View>
            <View style={styles.globalStatItem}>
              <ThemedText style={styles.globalStatValue}>🎖️</ThemedText>
              <ThemedText style={styles.globalStatLabel}>{unlockedCount}/{achievements.length}</ThemedText>
            </View>
          </View>
        </View>

        {/* Hot Streak */}
        <View style={styles.section}>
          <StreakBadge 
            currentStreak={globalStreak} 
            longestStreak={longestGlobalStreak}
            isGlobal 
          />
        </View>

        {/* Skills Leaderboard */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Skills Leaderboard
          </ThemedText>
          <ThemedText style={styles.sectionSubtitle}>
            Your skills ranked by XP
          </ThemedText>
          {sortedSkills.map((skill, index) => (
            <View key={skill.id} style={styles.skillWrapper}>
              <View style={styles.rankBadge}>
                <ThemedText style={styles.rankText}>
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </ThemedText>
              </View>
              <View style={styles.skillCard}>
                <SkillProgressCard 
                  skill={skill} 
                  getXpForNextLevel={getXpForNextLevel} 
                />
              </View>
            </View>
          ))}
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Achievements
          </ThemedText>
          <ThemedText style={styles.sectionSubtitle}>
            {unlockedCount} of {achievements.length} unlocked
          </ThemedText>
          {sortedAchievements.map(achievement => (
            <AchievementBadge key={achievement.id} achievement={achievement} />
          ))}
        </View>

        {/* Bottom padding */}
        <View style={styles.bottomPadding} />
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  headerStats: {
    marginBottom: 24,
  },
  pageTitle: {
    marginBottom: 16,
    textAlign: 'center',
  },
  globalStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  globalStatItem: {
    alignItems: 'center',
  },
  globalStatValue: {
    fontSize: 28,
    marginBottom: 4,
  },
  globalStatLabel: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    opacity: 0.6,
    marginBottom: 16,
  },
  skillWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  rankBadge: {
    width: 36,
    paddingTop: 18,
    alignItems: 'center',
  },
  rankText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  skillCard: {
    flex: 1,
  },
  bottomPadding: {
    height: 40,
  },
});
