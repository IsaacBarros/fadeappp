import { BorderRadius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


type Props = {
  id: number;
  name: string;
  address: string;
  initial: string;
};

export function EstablishmentCard({ id, name, address, initial }: Props) {
  const router = useRouter();
  const { colors } = useTheme();
  
  const handlePress = () => {
    router.push(`/establishment/${id}?name=${encodeURIComponent(name)}` as any);
  };
return (
    <TouchableOpacity 
      style={[styles.container, { backgroundColor: colors.primary }]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
        <Text style={[styles.iconText, { color: colors.primary }]}>{initial}</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={[styles.name, { color: colors.textOnPrimary }]}>{name}</Text>
        <Text style={[styles.address, { color: colors.textOnPrimary }]} numberOfLines={1}>{address}</Text>
      </View>

      <View style={styles.arrowContainer}>
        <Text style={[styles.arrow, { color: colors.textOnPrimary }]}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

// Resto dos styles...

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadows.green,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  iconText: {
    ...Typography.h3,
    fontWeight: '600',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    ...Typography.bodyBold,
    marginBottom: Spacing.xs,
  },
  address: {
    ...Typography.caption,
    opacity: 0.9,
  },
  arrowContainer: {
    marginLeft: Spacing.sm,
  },
  arrow: {
    fontSize: 28,
    fontWeight: '300',
  },
});