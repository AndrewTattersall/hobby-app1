import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface StreakBadgeProps {
  currentStreak: number;
  longestStreak: number;
  isGlobal?: boolean;
}

export function StreakBadge({ currentStreak, longestStreak, isGlobal = false }: StreakBadgeProps) {
  const isHot = currentStreak >= 3;
  const isOnFire = currentStreak >= 7;

  const flameStyle = useAnimatedStyle(() => {
    if (!isHot) return {};
    return {
      transform: [
        {
          scale: withRepeat(
            withSequence(
              withTiming(1.1, { duration: 500 }),
              withTiming(1, { duration: 500 })
            ),
            -1,
            true
          ),
        },
      ],
    };
  });

  const getFlameEmoji = () => {
    if (isOnFire) return '🔥🔥🔥';
    if (isHot) return '🔥';
    return '❄️';
  };

  const getStreakColor = () => {
    if (isOnFire) return '#FF4500';
    if (isHot) return '#FF8C00';
    return '#4A90D9';
  };

  return (
    <ThemedView style={[styles.container, { borderColor: getStreakColor() }]}>
      <View style={styles.header}>
        <Animated.Text style={[styles.flameEmoji, flameStyle]}>
          {getFlameEmoji()}
        </Animated.Text>
        <ThemedText type="subtitle" style={styles.title}>
          {isGlobal ? 'Daily Streak' : 'Skill Streak'}
        </ThemedText>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <ThemedText style={[styles.streakNumber, { color: getStreakColor() }]}>
            {currentStreak}
          </ThemedText>
          <ThemedText style={styles.statLabel}>Current</ThemedText>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.statItem}>
          <ThemedText style={styles.streakNumber}>{longestStreak}</ThemedText>
          <ThemedText style={styles.statLabel}>Best</ThemedText>
        </View>
      </View>

      {isHot && (
        <ThemedText style={styles.motivationText}>
          {isOnFire ? "You're unstoppable! 🚀" : "Keep it going! 💪"}
        </ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  flameEmoji: {
    fontSize: 28,
    marginRight: 8,
  },
  title: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  streakNumber: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#ccc',
    opacity: 0.3,
  },
  motivationText: {
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
  },
});
