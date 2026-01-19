import React, { useState, useEffect } from 'react';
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
import { bookingService } from '@/api';
import { Colors, Spacing, BorderRadius, Typography } from '@/constants/theme';

export default function SelectDateTime() {
  const params = useLocalSearchParams();
  const {
    establishmentId,
    establishmentName,
    customerName,
    customerPhone,
    serviceIds,
    serviceNames,
    totalPrice,
    professionalId,
    professionalName,
  } = params;
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableTimes, setAvailableTimes] = useState<Array<{ time: string; isAvailable: boolean }>>([]);

  // Gerar próximos 7 dias
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        full: date.toISOString().split('T')[0],
        day: date.getDate(),
        month: date.toLocaleDateString('pt-BR', { month: 'short' }),
        weekday: date.toLocaleDateString('pt-BR', { weekday: 'short' }),
      });
    }
    return dates;
  };

  // Buscar horários disponíveis quando selecionar data
  useEffect(() => {
    if (selectedDate && professionalId) {
      const date = new Date(selectedDate);
      const slots = bookingService.getAvailableTimeSlots(Number(professionalId), date);
      setAvailableTimes(slots);
    }
  }, [selectedDate, professionalId]);

  const dates = generateDates();

  const handleConfirm = () => {
    if (!selectedDate) {
      Alert.alert('Atenção', 'Por favor, selecione uma data.');
      return;
    }

    if (!selectedTime) {
      Alert.alert('Atenção', 'Por favor, selecione um horário.');
      return;
    }

    // Pegar apenas o primeiro serviço (ou você pode salvar múltiplos bookings)
    const serviceIdArray = JSON.parse(serviceIds as string);
    const firstServiceId = serviceIdArray[0];

    console.log('[Booking] Criando agendamento com:', {
      establishmentId: Number(establishmentId),
      professionalId: Number(professionalId),
      serviceId: firstServiceId,
      clientName: customerName,
      clientPhone: customerPhone,
      date: selectedDate,
      time: selectedTime,
    });

    // Criar o agendamento
    const booking = bookingService.createBooking({
      establishmentId: Number(establishmentId),
      professionalId: Number(professionalId),
      serviceId: firstServiceId,
      clientName: customerName as string,
      clientPhone: customerPhone as string,
      date: selectedDate,
      time: selectedTime,
      notes: `Serviços: ${serviceNames}`,
    });

    console.log('[Booking] Agendamento criado:', booking);

    if (!booking) {
      Alert.alert('Erro', 'Não foi possível criar o agendamento.');
      return;
    }

    Alert.alert(
      'Sucesso! 🎉',
      'Seu agendamento foi confirmado!',
      [
        {
          text: 'Ver Agendamentos',
          onPress: () => router.replace('/(tabs)/agendamento' as any),
        },
        {
          text: 'Voltar ao Início',
          onPress: () => router.replace('/(tabs)' as any),
        },
      ]
    );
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

        {/* Resumo */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>{establishmentName}</Text>
          <Text style={styles.summaryBarber}>Profissional: {professionalName}</Text>
          <Text style={styles.summaryTotal}>Total: R$ {totalPrice}</Text>
        </View>

        {/* Título */}
        <Text style={styles.title}>Escolha a Data</Text>
        <Text style={styles.subtitle}>Selecione um dia disponível</Text>

        {/* Seletor de Data */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.datesScroll}
          contentContainerStyle={styles.datesScrollContent}
        >
          {dates.map((date) => {
            const isSelected = selectedDate === date.full;
            return (
              <TouchableOpacity
                key={date.full}
                style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                onPress={() => setSelectedDate(date.full)}
                activeOpacity={0.7}
              >
                <Text style={[styles.dateWeekday, isSelected && styles.dateTextSelected]}>
                  {date.weekday}
                </Text>
                <Text style={[styles.dateDay, isSelected && styles.dateTextSelected]}>
                  {date.day}
                </Text>
                <Text style={[styles.dateMonth, isSelected && styles.dateTextSelected]}>
                  {date.month}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Título Horários */}
        <Text style={styles.title}>Escolha o Horário</Text>
        <Text style={styles.subtitle}>Horários disponíveis para o dia selecionado</Text>

        {/* Grid de Horários */}
        <View style={styles.timesGrid}>
          {availableTimes.map((slot) => {
            const isSelected = selectedTime === slot.time;
            const isAvailable = slot.isAvailable;
            return (
              <TouchableOpacity
                key={slot.time}
                style={[
                  styles.timeCard,
                  isSelected && styles.timeCardSelected,
                  !isAvailable && styles.timeCardDisabled,
                ]}
                onPress={() => isAvailable && setSelectedTime(slot.time)}
                activeOpacity={0.7}
                disabled={!isAvailable}
              >
                <Text style={[
                  styles.timeText,
                  isSelected && styles.timeTextSelected,
                  !isAvailable && styles.timeTextDisabled,
                ]}>
                  {slot.time}
                </Text>
                {!isAvailable && (
                  <Text style={styles.unavailableText}>Ocupado</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Botão de Confirmar */}
        <TouchableOpacity
          style={[
            styles.confirmButton,
            (!selectedDate || !selectedTime) && styles.confirmButtonDisabled,
          ]}
          onPress={handleConfirm}
          activeOpacity={0.8}
          disabled={!selectedDate || !selectedTime}
        >
          <Text style={styles.confirmButtonText}>Confirmar Agendamento</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl * 2,
  },
  backBtn: {
    paddingVertical: Spacing.md,
  },
  backBtnText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '500',
  },
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  summaryTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  summaryBarber: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  summaryTotal: {
    ...Typography.bodyBold,
    color: Colors.primary,
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  datesScroll: {
    marginBottom: Spacing.xl,
  },
  datesScrollContent: {
    paddingRight: Spacing.lg,
  },
  dateCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginRight: Spacing.sm,
    minWidth: 70,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  dateCardSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dateWeekday: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    textTransform: 'capitalize',
  },
  dateDay: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  dateMonth: {
    ...Typography.small,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
  },
  dateTextSelected: {
    color: Colors.textOnPrimary,
  },
  timesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  timeCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    minWidth: '30%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  timeCardSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeCardDisabled: {
    backgroundColor: Colors.surface,
    opacity: 0.5,
  },
  timeText: {
    ...Typography.bodyBold,
    color: Colors.textPrimary,
  },
  timeTextSelected: {
    color: Colors.textOnPrimary,
  },
  timeTextDisabled: {
    color: Colors.textTertiary,
  },
  unavailableText: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  confirmButtonDisabled: {
    backgroundColor: Colors.textTertiary,
    opacity: 0.5,
  },
  confirmButtonText: {
    ...Typography.bodyBold,
    color: Colors.textOnPrimary,
  },
});
