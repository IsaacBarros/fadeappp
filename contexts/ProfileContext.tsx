import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { profileService } from '@/api';
import { Profile, ProfileModel } from '@/api/models/Profile';

interface ProfileContextData {
  profile: ProfileModel | null;
  loading: boolean;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
  isProfileComplete: () => boolean;
  refreshProfile: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextData>({} as ProfileContextData);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileModel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const loadedProfile = await profileService.loadProfile();
      setProfile(loadedProfile);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (data: Partial<Profile>) => {
    try {
      const updatedProfile = await profileService.saveProfile(data);
      setProfile(updatedProfile);
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  const isProfileComplete = () => {
    return profileService.isProfileComplete();
  };

  const refreshProfile = async () => {
    await loadProfile();
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        loading,
        updateProfile,
        isProfileComplete,
        refreshProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
}
