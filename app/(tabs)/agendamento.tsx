import { bookingService } from '@/api';
import { BookingDTO } from '@/api/dtos/EstablishmentDTO';
import { BorderRadius, Spacing, Typography } from '@/constants/theme';
import { useProfile } from '@/contexts/ProfileContext';
import { useTheme } from '@/hooks/useTheme';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AgendamentoScreen() {
  const { profile } = useProfile();
  const { colors } = useTheme();
  const [bookings, setBookings] = useState<BookingDTO[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming');

  // Recarregar bookings quando a tela ganhar foco
  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [profile])
  );

  const loadBookings = () => {
    if (!profile?.phone) {
      console.log('[Agendamento] Perfil sem telefone, não há bookings');
      setBookings([]);
      return;
    }
    
    console.log('[Agendamento] Buscando bookings para:', profile.phone);
    // Buscar bookings apenas deste cliente (por telefone)
    const clientBookings = bookingService.getBookingsByClient(profile.phone);
    console.log('[Agendamento] Bookings encontrados:', clientBookings.length);
    setBookings(clientBookings);
  };

  const handleCancelBooking = (bookingId: string) => {
    Alert.alert(
      'Cancelar Agendamento',
      'Tem certeza que deseja cancelar este agendamento?',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, cancelar',
          style: 'destructive',
          onPress: () => {
            const success = bookingService.cancelBooking(bookingId);
            if (success) {
              Alert.alert('Sucesso', 'Agendamento cancelado com sucesso!');
              loadBookings();
            }
          },
        },
      ]
    );
  };

  const filteredBookings = bookings.filter(booking => {
    const bookingDate = new Date(booking.date);
    bookingDate.setHours(0, 0, 0, 0);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    
    if (filter === 'upcoming') {
      return bookingDate >= now && booking.status !== 'cancelled' && booking.status !== 'completed';
    } else if (filter === 'past') {
      return bookingDate < now || booking.status === 'completed' || booking.status === 'cancelled';
    }
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return '#4CAF50';
      case 'completed':
        return '#2196F3';
      case 'cancelled':
        return '#F44336';
      default:
        return '#999';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmado';
      case 'completed':
        return 'Concluído';
      case 'cancelled':
        return 'Cancelado';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Meus Agendamentos</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {filteredBookings.length} {filteredBookings.length === 1 ? 'agendamento' : 'agendamentos'}
          </Text>
        </View>

        {/* Filtros */}
        <View style={styles.filterContainer}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
              filter === 'past' && { backgroundColor: colors.primary, borderColor: colors.primary }
            ]}
            onPress={() => setFilter('past')}
          >
            <Text style={[
              styles.filterText,
              { color: colors.textSecondary },
              filter === 'past' && { color: colors.textOnPrimary }
            ]}>
              Próximos
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
              filter === 'upcoming' && { backgroundColor: colors.primary, borderColor: colors.primary }
            ]}
            onPress={() => setFilter('upcoming')}
          >
            <Text style={[
              styles.filterText,
              { color: colors.textSecondary },
              filter === 'upcoming' && { color: colors.textOnPrimary }
            ]}>
              Anteriores
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.filterButton,
              { backgroundColor: colors.surface, borderColor: colors.border },
              filter === 'all' && { backgroundColor: colors.primary, borderColor: colors.primary }
            ]}
            onPress={() => setFilter('all')}
          >
            <Text style={[
              styles.filterText,
              { color: colors.textSecondary },
              filter === 'all' && { color: colors.textOnPrimary }
            ]}>
              Todos
            </Text>
          </TouchableOpacity>
        </View>

        {/* Lista de Agendamentos */}
        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <View key={booking.id} style={[styles.bookingCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {/* Status Badge */}
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(booking.status) },
                ]}
              >
                <Text style={[styles.statusText, { color: colors.textPrimary }]}>{getStatusText(booking.status)}</Text>
              </View>

              {/* Estabelecimento */}
              <View style={styles.bookingHeader}>
                <View style={[styles.establishmentIcon, { backgroundColor: colors.primary }]}>
                  <Text style={[styles.establishmentIconText, { color: colors.textOnPrimary }]}>
                    {booking.establishmentName.charAt(0)}
                  </Text>
                </View>
                <View style={styles.bookingHeaderInfo}>
                  <Text style={[styles.establishmentName, { color: colors.textPrimary }]}>
                    {booking.establishmentName}
                  </Text>
                  <Text style={[styles.barberName, { color: colors.textSecondary }]}>Com {booking.professionalName}</Text>
                </View>
              </View>

              {/* Divider */}
              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              {/* Detalhes */}
              <View style={styles.bookingDetails}>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>📅 Data:</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{formatDate(booking.date)}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>🕐 Horário:</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{booking.time}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>✂️ Serviço:</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{booking.serviceName}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>💰 Valor:</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>R$ {booking.price.toFixed(2).replace('.', ',')}</Text>
                </View>
              </View>

              {/* Ações */}
              {booking.status === 'pending' || booking.status === 'confirmed' ? (
                <TouchableOpacity
                  style={[styles.cancelButton, { borderColor: colors.error }]}
                  onPress={() => handleCancelBooking(booking.id)}
                >
                  <Text style={[styles.cancelButtonText, { color: colors.error }]}>Cancelar Agendamento</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>Nenhum agendamento</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              {filter === 'upcoming' 
                ? 'Você não tem agendamentos futuros' 
                : filter === 'past'
                ? 'Você não tem agendamentos anteriores'
                : 'Você ainda não fez nenhum agendamento'}
            </Text>
          </View>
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  header: {
    paddingTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.caption,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  filterButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  filterText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  bookingCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  statusText: {
    ...Typography.small,
    fontWeight: '700',
  },
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  establishmentIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  establishmentIconText: {
    ...Typography.h3,
    fontWeight: '700',
  },
  bookingHeaderInfo: {
    flex: 1,
  },
  establishmentName: {
    ...Typography.bodyBold,
    marginBottom: Spacing.xs / 2,
  },
  barberName: {
    ...Typography.caption,
  },
  divider: {
    height: 1,
    marginBottom: Spacing.md,
  },
  bookingDetails: {
    gap: Spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    ...Typography.body,
  },
  detailValue: {
    ...Typography.body,
    fontWeight: '600',
  },
  cancelButton: {
    marginTop: Spacing.md,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  cancelButtonText: {
    ...Typography.caption,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl * 2,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    ...Typography.h2,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    ...Typography.body,
    textAlign: 'center',
  },
});

