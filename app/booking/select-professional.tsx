import { Text, View, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ProfessionalCard } from '@/componets/ProfessionalCard';
import { establishmentService } from '@/api';
import { ProfessionalDTO } from '@/api/dtos/EstablishmentDTO';

interface Professional extends ProfessionalDTO {
  reviewCount?: number | null;
  image?: string | null;
  available: boolean;
}

export default function SelectProfessional() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const establishmentId = params.establishmentId || params.id;
  const establishmentName = params.establishmentName || params.name || 'Estabelecimento';
  const customerName = params.customerName;
  const customerPhone = params.customerPhone;

  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);

  // Buscar profissionais da API baseado no estabelecimento
  const establishment = establishmentId ? establishmentService.getEstablishmentById(Number(establishmentId)) : null;
  const apiProfessionals = establishment?.professionals || [];
  
  // Mapear profissionais da API para o formato esperado
  const professionals: Professional[] = [
    ...apiProfessionals.map(prof => ({
      ...prof,
      reviewCount: null,
      image: prof.avatar || null,
      available: true,
    })),
    {
      id: 0,
      name: 'Sem preferência',
      specialty: 'Primeiro disponível',
      bio: '',
      rating: 0,
      reviewCount: null,
      image: null,
      available: true,
    },
  ];

  const handleContinue = (): void => {
    if (!selectedProfessional) {
      return;
    }

    // Navegar para seleção de horário
    router.push({
      pathname: '/booking/select-datetime' as any,
      params: {
        ...params,
        professionalId: selectedProfessional.id,
        professionalName: selectedProfessional.name,
      }
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Escolher Profissional</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Estabelecimento Info */}
        <View style={styles.establishmentInfo}>
          <Ionicons name="location" size={18} color="#FF9F5A" />
          <Text style={styles.establishmentName}>{establishmentName}</Text>
        </View>

        {/* Lista de Profissionais */}
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.sectionTitle}>Selecione um profissional</Text>
          <Text style={styles.sectionSubtitle}>
            Escolha quem você prefere que faça seu atendimento
          </Text>

          <View style={styles.professionalsContainer}>
            {professionals.map((professional) => (
              <ProfessionalCard
                key={professional.id}
                professional={professional}
                isSelected={selectedProfessional?.id === professional.id}
                onSelect={() => setSelectedProfessional(professional)}
              />
            ))}
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>

        {/* Botão fixo no rodapé */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={[
              styles.continueButton, 
              !selectedProfessional && styles.continueButtonDisabled
            ]}
            onPress={handleContinue}
            disabled={!selectedProfessional}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continuar</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  placeholder: {
    width: 40,
  },
  establishmentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },
  establishmentName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 20,
    lineHeight: 20,
  },
  professionalsContainer: {
    gap: 12,
  },
  bottomSpacer: {
    height: 100,
  },
  footer: {
    backgroundColor: '#25292e',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  continueButton: {
    backgroundColor: '#FF9F5A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  continueButtonDisabled: {
    backgroundColor: '#666',
    opacity: 0.5,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});