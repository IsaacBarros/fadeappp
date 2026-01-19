import { BorderRadius, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  selected: string;
  onSelect: (filterId: string) => void;
};
export function FilterButtons({ selected, onSelect }: Props) {
  const { colors } = useTheme();
  const filters = [
    { id: 'nome', label: 'Nome', icon: 'storefront-outline' },
    { id: 'cidade', label: 'Cidade', icon: 'business-outline' },
    { id: 'proximas', label: 'Próximas', icon: 'location-outline' },
  ];

  return (
    <View style={styles.container}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter.id}
          style={[
            styles.filterButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
            selected === filter.id && { backgroundColor: colors.primary, borderColor: colors.primary }
          ]}
          onPress={() => onSelect(filter.id)}
          activeOpacity={0.7}
        >
          <Ionicons 
            name={filter.icon as any} 
            size={18} 
            color={selected === filter.id ? colors.textOnPrimary : colors.textSecondary} 
            style={styles.icon}
          />
          <Text 
            style={[
              styles.filterText,
              { color: colors.textSecondary },
              selected === filter.id && { color: colors.textOnPrimary }
            ]}
          >
            {filter.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
  },
  icon: {
    marginRight: Spacing.xs,
  },
  filterText: {
    ...Typography.caption,
    fontWeight: '500',
  },
});