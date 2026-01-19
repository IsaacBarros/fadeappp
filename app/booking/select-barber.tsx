import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

interface Barber {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  avatar: string;
}

export default function SelectBarber() {
  const { id, name, customerName, customerPhone, selectedServices, totalPrice } = useLocalSearchParams<{
    id: string;
    name: string;
    customerName: string;
    customerPhone: string;
    selectedServices: string;
    totalPrice: string;
  }>();
  const router = useRouter();

  const [selectedBarber, setSelectedBarber] = useState<number | null>(null);

  // Barbeiros disponíveis - em produção viriam de uma API
  const barbers: Barber[] = [
    { id: 1, name: 'João Silva', specialty: 'Especialista em Barba', rating: 4.9, avatar: '👨‍🦱' },
    { id: 2, name: 'Pedro Santos', specialty: 'Cortes Modernos', rating: 4.8, avatar: '👨‍🦰' },
    { id: 3, name: 'Carlos Oliveira', specialty: 'Cortes Clássicos', rating: 4.7, avatar: '👨‍🦲' },
    { id: 4, name: 'Rafael Costa', specialty: 'Especialista em Platinado', rating: 4.9, avatar: '👨' },
    { id: 5, name: 'Lucas Pereira', specialty: 'Corte e Barba', rating: 4.6, avatar: '🧔' },
  ];

  const handleContinue = () => {
    if (!selectedBarber) {
      Alert.alert('Atenção', 'Por favor, selecione um barbeiro.');
      return;
    }

    const barber = barbers.find((b) => b.id === selectedBarber);

    router.push({
      pathname: '/booking/select-datetime',
      params: {
        id,
        name,
        customerName,
        customerPhone,
        selectedServices,
        totalPrice,
        barberId: selectedBarber.toString(),
        barberName: barber?.name || '',
      },
    } as any);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header com botão voltar */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>‹ Voltar</Text>
        </TouchableOpacity>

        {/* Título */}
        <Text style={styles.title}>Escolha seu Barbeiro</Text>
        <Text style={styles.subtitle}>
          Selecione o profissional que você prefere
        </Text>

        {/* Lista de Barbeiros */}
        <View style={styles.barbersList}>
          {barbers.map((barber) => {
            const isSelected = selectedBarber === barber.id;
            return (
              <TouchableOpacity
                key={barber.id}
                style={[
                  styles.barberItem,
                  isSelected && styles.barberItemSelected,
                ]}
                onPress={() => setSelectedBarber(barber.id)}
                activeOpacity={0.7}
              >
                <View style={styles.radioButton}>
                  {isSelected && <View style={styles.radioButtonInner} />}
                </View>

                <View style={styles.barberAvatar}>
                  <Text style={styles.barberAvatarText}>{barber.avatar}</Text>
                </View>

                <View style={styles.barberInfo}>
                  <Text style={styles.barberName}>{barber.name}</Text>
                  <Text style={styles.barberSpecialty}>{barber.specialty}</Text>
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingStar}>⭐</Text>
                    <Text style={styles.ratingText}>{barber.rating}</Text>
                  </View>
                </View>

                {isSelected && (
                  <View style={styles.checkIcon}>
                    <Text style={styles.checkIconText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Botão de Continuar */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedBarber && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          activeOpacity={0.8}
          disabled={!selectedBarber}
        >
          <Text style={styles.continueButtonText}>Continuar para Horário</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  backBtn: {
    paddingVertical: 16,
  },
  backBtnText: {
    fontSize: 18,
    color: '#FF9F5A',
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 24,
  },
  barbersList: {
    marginBottom: 24,
  },
  barberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  barberItemSelected: {
    backgroundColor: '#2A2A2A',
    borderColor: '#FF9F5A',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#666',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF9F5A',
  },
  barberAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  barberAvatarText: {
    fontSize: 32,
  },
  barberInfo: {
    flex: 1,
  },
  barberName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  barberSpecialty: {
    fontSize: 13,
    color: '#999',
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStar: {
    fontSize: 14,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFD700',
  },
  checkIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF9F5A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkIconText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  continueButton: {
    backgroundColor: '#FF9F5A',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  continueButtonDisabled: {
    backgroundColor: '#666',
    opacity: 0.5,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
});
