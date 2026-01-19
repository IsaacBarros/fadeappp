import { establishmentService } from '@/api';
import { EstablishmentDTO } from '@/api/dtos/EstablishmentDTO';
import { EmptyState } from '@/componets/EmptyState';
import { EstablishmentCard } from '@/componets/EstablishmentCard';
import { FilterButtons } from '@/componets/FilterButtons';
import { SearchBar } from '@/componets/SearchBar';
import { Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function pesquisa() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('nome');
  const [allEstablishments, setAllEstablishments] = useState<EstablishmentDTO[]>([]);

  // Carregar estabelecimentos da API
  useEffect(() => {
    const establishments = establishmentService.getAllEstablishments();
    setAllEstablishments(establishments);
  }, []);

  const filteredEstablishments = allEstablishments.filter(est => {
    const query = searchQuery.toLowerCase();
    
    if (!query) return false; // Não mostra resultados sem busca
    
    switch (selectedFilter) {
      case 'nome':
        return est.name.toLowerCase().includes(query);
      case 'cidade':
        return est.address.toLowerCase().includes(query);
      case 'proximas':
        // Aqui você implementaria lógica de geolocalização
        return est.name.toLowerCase().includes(query);
      default:
        return false;
    }
  });
  const showResults = searchQuery.length > 0;


  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView 
        style={[styles.container, { backgroundColor: colors.background }]} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Seja bem vindo(a)</Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>Quarta, 14 jan 2026</Text>
        </View>

        {/* Search Bar */}
        <SearchBar 
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Pesquisar pelo nome"
        />

        {/* Filter Buttons */}
        <FilterButtons 
          selected={selectedFilter}
          onSelect={setSelectedFilter}
        />

        {/* Results or Empty State */}
        {showResults ? (
          filteredEstablishments.length > 0 ? (
            <View style={styles.resultsContainer}>
              {filteredEstablishments.map((establishment) => (
                <EstablishmentCard
                  key={establishment.id}
                  id={establishment.id}
                  name={establishment.name}
                  address={establishment.address}
                  initial={establishment.name.charAt(0)}
                />
              ))}
            </View>
          ) : (
            <EmptyState 
              title="Encontre um estabelecimento"
              subtitle="Pesquise pelo nome ou cidade do estabelecimento"
            />
          )
        ) : (
          <EmptyState 
            title="Encontre um estabelecimento"
            subtitle="Pesquise pelo nome ou cidade do estabelecimento"
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );

}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    paddingTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    marginBottom: Spacing.xs,
  },
  date: {
    ...Typography.caption,
  },
  resultsContainer: {
    marginTop: Spacing.lg,
  },
});
