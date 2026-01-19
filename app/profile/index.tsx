import { BorderRadius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useProfile } from '@/contexts/ProfileContext';
import { useTheme } from '@/hooks/useTheme';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile, loading: profileLoading } = useProfile();
  const { colors } = useTheme();
  
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile?.name || 'Usuário');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [email, setEmail] = useState(profile?.email || 'usuario@email.com');
  const [photoUri, setPhotoUri] = useState(profile?.photoUri);
  const [loading, setLoading] = useState(false);

  // Atualizar campos quando o perfil carregar
  React.useEffect(() => {
    if (profile) {
      setName(profile.name);
      setPhone(profile.phone);
      setEmail(profile.email);
      setPhotoUri(profile.photoUri);
    }
  }, [profile]);

  const formatPhone = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 10) {
      return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  const handlePhoneChange = (text: string) => {
    const formatted = formatPhone(text);
    setPhone(formatted);
  };

  const pickImage = async () => {
    // Pedir permissão para acessar a galeria
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permissão negada', 'Você precisa permitir acesso à galeria para escolher uma foto.');
      return;
    }

    // Abrir galeria
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Atenção', 'O nome não pode estar vazio.');
      return;
    }

    setLoading(true);
    try {
      await updateProfile({ name, phone, email, photoUri });
      Alert.alert('Sucesso!', 'Perfil atualizado com sucesso!');
      setIsEditing(false);
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Erro ao salvar perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {
            router.replace('/(tabs)' as any);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backBtnText, { color: colors.primary }]}>‹ Voltar</Text>
        </TouchableOpacity>

        {/* Avatar e Nome */}
        <View style={styles.profileHeader}>
          <TouchableOpacity 
            style={[styles.avatarLarge, { backgroundColor: colors.primary }]}
            onPress={pickImage}
            activeOpacity={0.7}
          >
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.avatarImage} />
            ) : (
              <Text style={[styles.avatarLargeText, { color: colors.textOnPrimary }]}>
                {name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            )}
            <View style={[styles.cameraIcon, { backgroundColor: colors.primary, borderColor: colors.background }]}>
              <Text style={styles.cameraIconText}>📷</Text>
            </View>
          </TouchableOpacity>

          {!isEditing ? (
            <>
              <Text style={[styles.userName, { color: colors.textPrimary }]}>{profile?.name || name || 'Usuário'}</Text>
              <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{profile?.email || email}</Text>
              {(profile?.phone || phone) && <Text style={[styles.userPhone, { color: colors.textSecondary }]}>{profile?.phone || phone}</Text>}
              
              <TouchableOpacity
                style={[styles.editButton, { backgroundColor: colors.primary }]}
                onPress={() => setIsEditing(true)}
              >
                <Text style={[styles.editButtonText, { color: colors.textOnPrimary }]}>Editar Perfil</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.editForm}>
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, { color: colors.textPrimary }]}>Nome</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.surface, color: colors.textPrimary, borderColor: colors.border }]}
                  value={name}
                  onChangeText={setName}
                  placeholder="Seu nome"
                  placeholderTextColor={colors.textTertiary}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, { color: colors.textPrimary }]}>Telefone</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.surface, color: colors.textPrimary, borderColor: colors.border }]}
                  value={phone}
                  onChangeText={handlePhoneChange}
                  placeholder="(00) 00000-0000"
                  placeholderTextColor={colors.textTertiary}
                  keyboardType="phone-pad"
                  maxLength={15}
                />
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.button, styles.cancelButton, { borderColor: colors.border }]}
                  onPress={() => {
                    setName(profile?.name || 'Usuário');
                    setPhone(profile?.phone || '');
                    setEmail(profile?.email || 'usuario@email.com');
                    setPhotoUri(profile?.photoUri);
                    setIsEditing(false);
                  }}
                >
                  <Text style={[styles.cancelButtonText, { color: colors.textPrimary }]}>Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.button, styles.saveButton, { backgroundColor: colors.primary }]}
                  onPress={handleSave}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color={colors.textOnPrimary} />
                  ) : (
                    <Text style={[styles.saveButtonText, { color: colors.textOnPrimary }]}>Salvar</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Informações da Conta */}
       

        {/* Experimentar IA */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={[styles.aiCard, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/ai-haircut/try-on' as any)}
            activeOpacity={0.8}
          >
            <View style={styles.aiCardContent}>
              <Text style={styles.aiCardIcon}>✨</Text>
              <View style={styles.aiCardText}>
                <Text style={[styles.aiCardTitle, { color: colors.textOnPrimary }]}>Experimentar Cortes com IA</Text>
                <Text style={[styles.aiCardSubtitle, { color: colors.textOnPrimary }]}>
                  Veja como você fica com diferentes cortes usando inteligência artificial
                </Text>
              </View>
              <Text style={[styles.aiCardArrow, { color: colors.textOnPrimary }]}>›</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Ações */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Ações</Text>
          
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={styles.actionIcon}>🔔</Text>
            <Text style={[styles.actionText, { color: colors.textPrimary }]}>Notificações</Text>
            <Text style={[styles.actionArrow, { color: colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={styles.actionIcon}>🔒</Text>
            <Text style={[styles.actionText, { color: colors.textPrimary }]}>Alterar Senha</Text>
            <Text style={[styles.actionArrow, { color: colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={styles.actionIcon}>❓</Text>
            <Text style={[styles.actionText, { color: colors.textPrimary }]}>Ajuda</Text>
            <Text style={[styles.actionArrow, { color: colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionCard, styles.dangerCard, { backgroundColor: colors.surface, borderColor: colors.error }]}
            onPress={handleLogout}
          >
            <Text style={styles.actionIcon}>🚪</Text>
            <Text style={[styles.actionText, styles.dangerText, { color: colors.error }]}>Sair da Conta</Text>
            <Text style={[styles.actionArrow, { color: colors.textTertiary }]}>›</Text>
          </TouchableOpacity>
        </View>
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
  backBtn: {
    paddingVertical: Spacing.md,
  },
  backBtnText: {
    ...Typography.body,
    fontWeight: '500',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    position: 'relative',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: BorderRadius.round,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  cameraIconText: {
    fontSize: 16,
  },
  avatarLargeText: {
    fontSize: 40,
    fontWeight: '700',
  },
  userName: {
    ...Typography.h1,
    marginBottom: Spacing.sm,
  },
  userEmail: {
    ...Typography.body,
    marginBottom: Spacing.xs,
  },
  userPhone: {
    ...Typography.body,
    marginBottom: Spacing.lg,
  },
  editButton: {
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
  },
  editButtonText: {
    ...Typography.body,
    fontWeight: '600',
  },
  editForm: {
    width: '100%',
    marginTop: Spacing.md,
  },
  inputContainer: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    ...Typography.small,
    marginBottom: Spacing.sm,
    fontWeight: '500',
  },
  input: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    ...Typography.body,
    borderWidth: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  button: {
    flex: 1,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  cancelButtonText: {
    ...Typography.body,
    fontWeight: '600',
  },
  saveButton: {
  },
  saveButtonText: {
    ...Typography.body,
    fontWeight: '600',
  },
  section: {
    marginTop: Spacing.xl * 2,
  },
  sectionTitle: {
    ...Typography.small,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
    letterSpacing: 1,
  },
  infoCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
  },
  infoRow: {
    paddingVertical: Spacing.sm,
  },
  infoLabel: {
    ...Typography.small,
    marginBottom: Spacing.xs,
  },
  infoValue: {
    ...Typography.body,
    fontWeight: '500',
  },
  divider: {
    height: 1,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  actionText: {
    flex: 1,
    ...Typography.body,
    fontWeight: '500',
  },
  actionArrow: {
    fontSize: 24,
  },
  dangerCard: {
  },
  dangerText: {
  },
  aiCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.green,
  },
  aiCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiCardIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  aiCardText: {
    flex: 1,
  },
  aiCardTitle: {
    ...Typography.h3,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  aiCardSubtitle: {
    ...Typography.small,
    opacity: 0.9,
    lineHeight: 18,
  },
  aiCardArrow: {
    fontSize: 28,
    marginLeft: Spacing.sm,
  },
});
