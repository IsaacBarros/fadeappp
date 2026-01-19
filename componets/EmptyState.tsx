import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
};

export function EmptyState({ title, subtitle }: Props ) {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={[styles.searchIconWrapper, { backgroundColor: colors.surface }]}>
          <Ionicons name="search" size={60} color={colors.accent} />
          
          {/* Dots decorativos */}
          <View style={[styles.dot, styles.dot1, { backgroundColor: colors.accent }]} />
          <View style={[styles.dot, styles.dot2, { backgroundColor: colors.accent }]} />
          <View style={[styles.dot, styles.dot3, { backgroundColor: colors.accent }]} />
          <View style={[styles.dot, styles.dot4, { backgroundColor: colors.accent }]} />
          <View style={[styles.dot, styles.dot5, { backgroundColor: colors.accent }]} />
        </View>
      </View>

      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
  },
  iconContainer: {
    marginBottom: 24,
    position: 'relative',
  },
  searchIconWrapper: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dot1: {
    top: 20,
    right: 30,
    width: 6,
    height: 6,
  },
  dot2: {
    bottom: 25,
    left: 15,
    width: 10,
    height: 10,
  },
  dot3: {
    top: 50,
    left: -5,
    width: 7,
    height: 7,
  },
  dot4: {
    bottom: 45,
    right: 10,
  },
  dot5: {
    top: 15,
    right: -8,
    width: 5,
    height: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
  },
});