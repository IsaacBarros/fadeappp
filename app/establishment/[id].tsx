import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { establishmentService } from '@/api';
import { useProfile } from '@/contexts/ProfileContext';

export default function EstablishmentDetails() {
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const router = useRouter();
  const { profile, isProfileComplete } = useProfile();
  
  const [customerName, setCustomerName] = useState(profile?.name || '');
  const [customerPhone, setCustomerPhone] = useState(profile?.phone || '');
  
  const scrollViewRef = useRef<ScrollView>(null);
  const nameInputRef = useRef<View>(null);
  const phoneInputRef = useRef<View>(null);

  // Atualizar campos quando o perfil mudar
  React.useEffect(() => {
    if (profile) {
      setCustomerName(profile.name);
      setCustomerPhone(profile.phone);
    }
  }, [profile]);

  // Buscar dados da API
  const establishment = id ? establishmentService.getEstablishmentById(Number(id)) : null;

  const formatPhone = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 10) {
      return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  const handlePhoneChange = (text: string) => {
    const formatted = formatPhone(text);
    setCustomerPhone(formatted);
  };

  const handleSubmit = () => {
    if (!customerName.trim()) {
      Alert.alert(
        'Complete seu perfil', 
        'Por favor, complete seu perfil antes de fazer um agendamento.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Ir para Perfil', onPress: () => router.push('/profile' as any) },
        ]
      );
      return;
    }

    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 10) {
      Alert.alert(
        'Complete seu perfil',
        'Por favor, adicione um telefone válido no seu perfil.',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Ir para Perfil', onPress: () => router.push('/profile' as any) },
        ]
      );
      return;
    }

    // Navega para a página de seleção de serviços
    router.push({
      pathname: '/booking/services',
      params: {
        id: id || '',
        name: establishment?.name || '',
        customerName: customerName,
        customerPhone: customerPhone,
      },
    } as any);
  };

  if (!establishment) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Estabelecimento não encontrado</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.container}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
        {/* Header com botão voltar */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>‹ Voltar</Text>
        </TouchableOpacity>

        {/* Informações do Estabelecimento */}
        <View style={styles.establishmentHeader}>
          <View style={styles.iconLarge}>
            <Text style={styles.iconLargeText}>{establishment.initial}</Text>
          </View>
          <Text style={styles.establishmentName}>{establishment.name}</Text>
          <Text style={styles.establishmentCity}>{establishment.city}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ℹ️ Sobre</Text>
            <Text style={styles.infoValue}>{establishment.description}</Text>
          </View>
        </View>

        {/* Formulário de Contato */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Agendar Horário</Text>
          <Text style={styles.formSubtitle}>
            Preencha seus dados para continuar
          </Text>

          <View style={styles.inputContainer} ref={nameInputRef}>
            <Text style={styles.inputLabel}>Nome completo</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              placeholderTextColor="#666"
              value={customerName}
              onChangeText={setCustomerName}
              onFocus={() => {
                setTimeout(() => {
                  nameInputRef.current?.measureLayout(
                    scrollViewRef.current as any,
                    (x, y) => {
                      scrollViewRef.current?.scrollTo({ y: y - 50, animated: true });
                    },
                    () => {}
                  );
                }, 100);
              }}
            />
          </View>

          <View style={styles.inputContainer} ref={phoneInputRef}>
            <Text style={styles.inputLabel}>Telefone</Text>
            <TextInput
              style={styles.input}
              placeholder="(00) 00000-0000"
              placeholderTextColor="#666"
              value={customerPhone}
              onChangeText={handlePhoneChange}
              keyboardType="phone-pad"
              maxLength={15}
              onFocus={() => {
                setTimeout(() => {
                  phoneInputRef.current?.measureLayout(
                    scrollViewRef.current as any,
                    (x, y) => {
                      scrollViewRef.current?.scrollTo({ y: y - 50, animated: true });
                    },
                    () => {}
                  );
                }, 100);
              }}
            />
          </View>

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <Text style={styles.submitButtonText}>Continuar para Serviços</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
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
    paddingBottom: Spacing.xl,
  },
  backBtn: {
    paddingVertical: Spacing.md,
  },
  backBtnText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '500',
  },
  establishmentHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  iconLarge: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconLargeText: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.textOnPrimary,
  },
  establishmentName: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  establishmentCity: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoRow: {
    paddingVertical: Spacing.sm,
  },
  infoLabel: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
    fontWeight: '500',
  },
  infoValue: {
    ...Typography.body,
    color: Colors.textPrimary,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  formCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
  
  },
  formTitle: {
    ...Typography.h2,
    color: Colors.textOnPrimary,
    marginBottom: Spacing.xs,
  },
  formSubtitle: {
    ...Typography.small,
    color: Colors.textOnPrimary,
    opacity: 0.8,
    marginBottom: Spacing.xl,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    ...Typography.small,
    color: Colors.textOnPrimary,
    marginBottom: Spacing.sm,
    fontWeight: '600',
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Typography.body,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  submitButton: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.textOnPrimary,
  },
  submitButtonText: {
    ...Typography.bodyBold,
    color: Colors.primary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  errorText: {
    ...Typography.body,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  backButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
  },
  backButtonText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.textOnPrimary,
  },
});
