import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { establishmentService } from '@/api';

export default function ServicesSelection() {
  const { id, name, customerName, customerPhone } = useLocalSearchParams<{
    id: string;
    name: string;
    customerName: string;
    customerPhone: string;
  }>();
  const router = useRouter();

  const [selectedServices, setSelectedServices] = useState<number[]>([]);

  // Buscar serviços da API baseado no estabelecimento
  const establishment = id ? establishmentService.getEstablishmentById(Number(id)) : null;
  const services = establishment?.services || [];

  const toggleService = (serviceId: number) => {
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };

  const calculateTotal = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = services.find((s) => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);
  };

  const handleSubmit = () => {
    if (selectedServices.length === 0) {
      Alert.alert('Atenção', 'Por favor, selecione pelo menos um serviço.');
      return;
    }

    const selectedServiceNames = selectedServices
      .map((id) => services.find((s) => s.id === id)?.name)
      .join(', ');

    const total = calculateTotal();

    router.push({
      pathname: '/booking/select-professional',
      params: {
        establishmentId: id || '',
        establishmentName: name || '',
        customerName: customerName || '',
        customerPhone: customerPhone || '',
        serviceIds: JSON.stringify(selectedServices),
        serviceNames: selectedServiceNames,
        totalPrice: total.toFixed(2).replace('.', ','),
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

        {/* Card do Estabelecimento */}
        <View style={styles.establishmentCard}>
          <View style={styles.establishmentIcon}>
            <Text style={styles.establishmentIconText}>
              {name ? name.charAt(0).toUpperCase() : 'B'}
            </Text>
          </View>
          <View style={styles.establishmentInfo}>
            <Text style={styles.establishmentName}>{name}</Text>
            <Text style={styles.customerInfo}>Cliente: {customerName}</Text>
          </View>
        </View>

        {/* Título */}
        <Text style={styles.title}>Selecione os Serviços</Text>
        <Text style={styles.subtitle}>
          Escolha um ou mais serviços que deseja agendar
        </Text>

        {/* Lista de Serviços */}
        <View style={styles.servicesList}>
          {services.map((service) => {
            const isSelected = selectedServices.includes(service.id);
            return (
              <TouchableOpacity
                key={service.id}
                style={[
                  styles.serviceItem,
                  isSelected && styles.serviceItemSelected,
                ]}
                onPress={() => toggleService(service.id)}
                activeOpacity={0.7}
              >
                <View style={styles.checkbox}>
                  {isSelected && (
                    <View style={styles.checkboxInner}>
                      <Text style={styles.checkmark}>✓</Text>
                    </View>
                  )}
                </View>

                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.serviceDuration}>{service.duration} min</Text>
                </View>

                <Text style={styles.servicePrice}>R$ {service.price.toFixed(2).replace('.', ',')}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Total e Botão de Enviar */}
        {selectedServices.length > 0 && (
          <View style={styles.footer}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalValue}>
                R$ {calculateTotal().toFixed(2).replace('.', ',')}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitButtonText}>
                Continuar para Barbeiro ({selectedServices.length}{' '}
                {selectedServices.length === 1 ? 'serviço' : 'serviços'})
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
  establishmentCard: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  establishmentIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF9F5A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  establishmentIconText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFF',
  },
  establishmentInfo: {
    flex: 1,
  },
  establishmentName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  customerInfo: {
    fontSize: 14,
    color: '#999',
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
  servicesList: {
    marginBottom: 24,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  serviceItemSelected: {
    backgroundColor: '#2A2A2A',
    borderColor: '#FF9F5A',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#666',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInner: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: '#FF9F5A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    marginBottom: 4,
  },
  serviceDuration: {
    fontSize: 13,
    color: '#999',
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF9F5A',
  },
  footer: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 20,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FF9F5A',
  },
  submitButton: {
    backgroundColor: '#FF9F5A',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
});
