import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import type { Achievement } from '@/contexts/game-context';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const isUnlocked = achievement.unlockedAt !== null;

  return (
    <ThemedView style={[styles.container, !isUnlocked && styles.locked]}>
      <View style={[styles.emojiContainer, !isUnlocked && styles.emojiLocked]}>
        <ThemedText style={styles.emoji}>
          {isUnlocked ? achievement.emoji : '🔒'}
        </ThemedText>
      </View>
      <View style={styles.content}>
        <ThemedText 
          type="defaultSemiBold" 
          style={[styles.title, !isUnlocked && styles.textLocked]}
        >
          {achievement.title}
        </ThemedText>
        <ThemedText style={[styles.description, !isUnlocked && styles.textLocked]}>
          {achievement.description}
        </ThemedText>
      </View>
      {isUnlocked && (
        <View style={styles.checkmark}>
          <ThemedText style={styles.checkmarkText}>✓</ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  locked: {
    opacity: 0.5,
  },
  emojiContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emojiLocked: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  emoji: {
    fontSize: 22,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
    opacity: 0.7,
  },
  textLocked: {
    opacity: 0.5,
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
