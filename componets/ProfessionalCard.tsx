import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Professional {
  id: number;
  name: string;
  specialty: string;
  rating?: number | null;
  reviewCount?: number | null;
  image?: string | null;
  available: boolean;
}

interface ProfessionalCardProps {
  professional: Professional;
  isSelected: boolean;
  onSelect: () => void;
}

export function ProfessionalCard({ professional, isSelected, onSelect }: ProfessionalCardProps) {
  const { name, specialty, rating, reviewCount, image, available } = professional;
  const { colors } = useTheme();

  // Card especial para "Sem preferência"
  if (professional.id === 0) {
    return (
      <TouchableOpacity
        style={[
          styles.container,
          { backgroundColor: colors.surface, borderColor: 'transparent' },
          styles.noPreferenceContainer,
          { backgroundColor: `${colors.secondary}26`, borderColor: colors.secondary },
          isSelected && { borderColor: colors.secondary, backgroundColor: `${colors.secondary}1A` },
          !available && styles.containerDisabled,
        ]}
        onPress={onSelect}
        disabled={!available}
        activeOpacity={0.7}
      >
        <View style={[styles.noPreferenceIcon, { backgroundColor: `${colors.secondary}33` }]}>
          <Ionicons name="people-outline" size={32} color={colors.secondary} />
        </View>

        <View style={styles.info}>
          <Text style={[styles.name, { color: colors.textPrimary }]}>{name}</Text>
          <Text style={[styles.specialty, { color: colors.textSecondary }]}>{specialty}</Text>
        </View>

        <View style={styles.checkboxContainer}>
          <View style={[styles.checkbox, { borderColor: colors.border }, isSelected && { backgroundColor: colors.secondary, borderColor: colors.secondary }]}>
            {isSelected && <Ionicons name="checkmark" size={18} color="#fff" />}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: 'transparent' },
        isSelected && { borderColor: colors.secondary, backgroundColor: `${colors.secondary}1A` },
        !available && styles.containerDisabled,
      ]}
      onPress={onSelect}
      disabled={!available}
      activeOpacity={0.7}
    >
      {/* Foto do profissional */}
      <View style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image }} style={[styles.image, { backgroundColor: colors.border }]} />
        ) : (
          <View style={[styles.imagePlaceholder, { backgroundColor: colors.border }]}>
            <Ionicons name="person" size={32} color={colors.textTertiary} />
          </View>
        )}
        {!available && (
          <View style={styles.unavailableBadge}>
            <Text style={styles.unavailableText}>Indisponível</Text>
          </View>
        )}
      </View>

      {/* Informações */}
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.textPrimary }, !available && { color: colors.textTertiary }]}>{name}</Text>
        <Text style={[styles.specialty, { color: colors.textSecondary }, !available && { color: colors.textTertiary }]}>
          {specialty}
        </Text>
        
        {rating && (
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.rating}>{rating.toFixed(1)}</Text>
            <Text style={[styles.reviewCount, { color: colors.textTertiary }]}>({reviewCount} avaliações)</Text>
          </View>
        )}
      </View>

      {/* Checkbox */}
      <View style={styles.checkboxContainer}>
        <View style={[styles.checkbox, { borderColor: colors.border }, isSelected && { backgroundColor: colors.secondary, borderColor: colors.secondary }]}>
          {isSelected && <Ionicons name="checkmark" size={18} color="#fff" />}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
  },
  containerDisabled: {
    opacity: 0.5,
  },
  noPreferenceContainer: {
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  imageContainer: {
    position: 'relative',
    marginRight: 16,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  imagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noPreferenceIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  unavailableBadge: {
    position: 'absolute',
    bottom: -4,
    left: 0,
    right: 0,
    backgroundColor: '#ef4444',
    paddingVertical: 2,
    borderRadius: 8,
    alignItems: 'center',
  },
  unavailableText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#fff',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 14,
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFD700',
  },
  reviewCount: {
    fontSize: 12,
  },
  checkboxContainer: {
    marginLeft: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});