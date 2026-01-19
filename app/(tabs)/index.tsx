import { establishmentService } from '@/api';
import { EstablishmentCard } from '@/componets/EstablishmentCard';
import { ImageViewer } from '@/componets/ImageViewer';
import { SearchBar } from '@/componets/SearchBar';
import { BorderRadius, Spacing, Typography } from '@/constants/theme';
import { useProfile } from '@/contexts/ProfileContext';
import { useTheme } from '@/hooks/useTheme';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PlaceholderImage = require('@/assets/images/barbearia.jpg');

export default function Index() {
  const router = useRouter();
  const { profile } = useProfile();
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);
  const listRef = useRef<View>(null);

  // Buscar estabelecimentos da API
  const allEstablishments = establishmentService.getAllEstablishments();
  const filteredEstablishments = searchQuery
    ? establishmentService.searchEstablishments(searchQuery)
    : allEstablishments;

  const showSearchResults = searchQuery.trim().length > 0;

  useEffect(() => {
    if (searchQuery && filteredEstablishments.length > 0) {
      // Scroll removido - agora aparece direto abaixo do buscador
    }
  }, [searchQuery, filteredEstablishments.length]);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView ref={scrollViewRef} style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>

        {/* Header com nome e avatar */}
        <View style={styles.headerContainer}>
          <View>
            <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>
              Se apronchegue!
            </Text>
            <Text style={[styles.userName, { color: colors.textPrimary }]}>
              {profile?.name || 'Usuário'}
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.avatarButton}
            onPress={() => router.push('/profile' as any)}
          >
            {profile?.photoUri ? (
              <Image source={{ uri: profile.photoUri }} style={styles.avatarSmall} />
            ) : (
              <View style={[styles.avatarSmall, { backgroundColor: colors.secondary }]}>
                <Text style={[styles.avatarSmallText, { color: colors.textPrimary }]}>
                  {profile?.name?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      

        <View style={[styles.searchWrapper, { backgroundColor: colors.background }]}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Catar descontos, barbearias..."
          />
          
          {/* Resultados da busca aparecem como dropdown */}
          {showSearchResults && (
            <View style={[styles.searchResults, { backgroundColor: colors.surface }]}>
              {filteredEstablishments.length > 0 ? (
                filteredEstablishments.map((establishment) => (
                  <EstablishmentCard
                    key={establishment.id}
                    id={establishment.id}
                    name={establishment.name}
                    address={establishment.address}
                    initial={establishment.initial}
                  />
                ))
              ) : (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>Nenhum resultado encontrado</Text>
                </View>
              )}
            </View>
          )}
        </View>

        <View style={styles.container}>
          <ImageViewer imgSource={PlaceholderImage} />
        </View>

        <View style={styles.header} ref={listRef}>
          <Text style={[styles.welcomeText, { color: colors.textPrimary }]}>Pertin de ti</Text>
        </View>

        {!showSearchResults && allEstablishments.map((establishment) => (
          <EstablishmentCard
            key={establishment.id}
            id={establishment.id}
            name={establishment.name}
            address={establishment.address}
            initial={establishment.initial}
          />
        ))}
          
      



      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  avatarButton: {
    padding: Spacing.xs,
  },
  avatarSmall: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarSmallText: {
    ...Typography.h3,
  },
  welcomeText: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  userName: {
    ...Typography.h2,
  },
  searchWrapper: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    position: 'relative',
    zIndex: 10,
  },
  searchResults: {
    marginTop: Spacing.sm,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    maxHeight: 400,
  },
  content: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  emptyState: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...Typography.body,
  },
});