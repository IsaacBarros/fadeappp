import { BorderRadius, getColors, Spacing, Typography } from '@/constants/theme';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useProfile } from '@/contexts/ProfileContext';
import { useRouter } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MenuScreen() {
  const router = useRouter();
  const { profile } = useProfile();
  const { isHighContrast, toggleHighContrast } = useAccessibility();
  const Colors = getColors(isHighContrast);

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
    <SafeAreaView style={[styles.safeArea, { backgroundColor: Colors.background }]}>
      <ScrollView 
        style={[styles.container, { backgroundColor: Colors.background }]} 
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header do Perfil */}
        <TouchableOpacity 
          style={[styles.profileHeader, { borderBottomColor: Colors.border }]}
          onPress={() => router.push('/profile' as any)}
          activeOpacity={0.7}
        >
          {profile?.photoUri ? (
            <Image source={{ uri: profile.photoUri }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: Colors.primary }]}>
              <Text style={[styles.avatarText, { color: Colors.textOnPrimary }]}>
                {profile?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
          )}
          <Text style={[styles.userName, { color: Colors.textPrimary }]}>{profile?.name || 'Usuário'}</Text>
          <Text style={[styles.userEmail, { color: Colors.textSecondary }]}>{profile?.email || 'usuario@email.com'}</Text>
          <View style={[styles.viewProfileBadge, { backgroundColor: Colors.primary }]}>
            <Text style={[styles.viewProfileText, { color: Colors.textOnPrimary }]}>Ver Perfil Completo ›</Text>
          </View>
        </TouchableOpacity>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: Colors.textSecondary }]}>Conta</Text>

          <TouchableOpacity 
            style={[styles.menuItem, { backgroundColor: Colors.surface }]}
            onPress={() => router.push('/profile' as any)}
          >
            <Text style={styles.menuIcon}>👤</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Meu Perfil</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>📍</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Endereços</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>💳</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Pagamentos</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: Colors.textSecondary }]}>Configurações</Text>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>🔔</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Notificações</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>🌙</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Tema</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>🌐</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Idioma</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: Colors.textSecondary }]}>Acessibilidade</Text>

          <View style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>👁️</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Modo Alto Contraste</Text>
            <Switch
              value={isHighContrast}
              onValueChange={toggleHighContrast}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.textPrimary}
            />
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: Colors.textSecondary }]}>Suporte</Text>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>❓</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Ajuda</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>📄</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Termos de Uso</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: Colors.surface }]}>
            <Text style={styles.menuIcon}>🔒</Text>
            <Text style={[styles.menuText, { color: Colors.textPrimary }]}>Privacidade</Text>
            <Text style={[styles.menuArrow, { color: Colors.textTertiary }]}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: Colors.error }]} 
          onPress={handleLogout}
        >
          <Text style={[styles.logoutButtonText, { color: Colors.textPrimary }]}>Sair da Conta</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: Colors.textTertiary }]}>Versão 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000', // Will be overridden dynamically
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    borderBottomWidth: 1,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.round,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000000', // Will be overridden dynamically
  },
  userName: {
    ...Typography.h2,
    color: '#FFFFFF', // Will be overridden dynamically
    marginBottom: Spacing.xs,
  },
  userEmail: {
    ...Typography.caption,
    color: '#999999', // Will be overridden dynamically
  },
  viewProfileBadge: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: '#B4FF39', // Will be overridden dynamically
    borderRadius: BorderRadius.lg,
  },
  viewProfileText: {
    ...Typography.caption,
    fontWeight: '700',
    color: '#000000', // Will be overridden dynamically
  },
  menuSection: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.small,
    fontWeight: '700',
    color: '#999999', // Will be overridden dynamically
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
    letterSpacing: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#404040', // Will be overridden dynamically
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  menuText: {
    flex: 1,
    ...Typography.body,
    color: '#FFFFFF', // Will be overridden dynamically
    fontWeight: '500',
  },
  menuArrow: {
    fontSize: 24,
    color: '#666666', // Will be overridden dynamically
  },
  logoutButton: {
    backgroundColor: '#FF5252', // Will be overridden dynamically
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  logoutButtonText: {
    ...Typography.bodyBold,
    color: '#FFFFFF', // Will be overridden dynamically
  },
  version: {
    textAlign: 'center',
    ...Typography.small,
    marginTop: Spacing.lg,
  },
});
