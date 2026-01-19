import AsyncStorage from '@react-native-async-storage/async-storage';
import { Profile, ProfileModel } from '../models/Profile';

const PROFILE_KEY = '@cortaai:profile';

export class ProfileService {
  private static instance: ProfileService;
  private profile: ProfileModel | null = null;

  private constructor() {}

  static getInstance(): ProfileService {
    if (!ProfileService.instance) {
      ProfileService.instance = new ProfileService();
    }
    return ProfileService.instance;
  }

  async loadProfile(): Promise<ProfileModel> {
    try {
      const stored = await AsyncStorage.getItem(PROFILE_KEY);
      console.log('[ProfileService] Stored profile:', stored);
      if (stored) {
        const data = JSON.parse(stored);
        this.profile = new ProfileModel(data);
        console.log('[ProfileService] Profile loaded:', this.profile);
        return this.profile;
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }

    // Retornar perfil padrão se não existir
    this.profile = new ProfileModel({
      name: 'Isaac',
      phone: '(11) 99999-9999',
      email: 'isaac@email.com',
    });
    console.log('[ProfileService] Default profile:', this.profile);
    return this.profile;
  }

  async saveProfile(data: Partial<Profile>): Promise<ProfileModel> {
    try {
      const updatedProfile = new ProfileModel({
        ...this.profile,
        ...data,
        createdAt: this.profile?.createdAt || new Date().toISOString(),
      });

      console.log('[ProfileService] Saving profile:', updatedProfile);
      await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));
      this.profile = updatedProfile;
      return updatedProfile;
    } catch (error) {
      console.error('Error saving profile:', error);
      throw error;
    }
  }

  getProfile(): ProfileModel | null {
    return this.profile;
  }

  async clearProfile(): Promise<void> {
    try {
      await AsyncStorage.removeItem(PROFILE_KEY);
      this.profile = null;
    } catch (error) {
      console.error('Error clearing profile:', error);
    }
  }

  // Método auxiliar para verificar se o perfil está completo
  isProfileComplete(): boolean {
    return !!(this.profile?.name && this.profile?.phone);
  }
}

export const profileService = ProfileService.getInstance();
