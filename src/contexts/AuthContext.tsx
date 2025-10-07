import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth as useClerkAuth, useUser } from '@clerk/clerk-expo';
import { User } from '../types';
import { xpService } from '../services/xpService';
import { NotificationPermissionService } from '../services/notificationPermissionService';
import { locationService } from '../services/locationService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoaded, isSignedIn, signOut } = useClerkAuth();
  const { user: clerkUser } = useUser();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = async () => {
    try {
      // Stop background sharing and remove user location if logged in
      if (user?.id) {
        try {
          await locationService.disableSharing(user.id);
        } catch (e) {
          console.warn('Failed to stop location sharing on logout:', e);
        }
      }
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  useEffect(() => {
    if (!isLoaded) {
      setLoading(true);
      return;
    }

    const run = async () => {
      if (isSignedIn && clerkUser) {
        const appUser: User = {
          id: clerkUser.id,
          emailAddresses: clerkUser.emailAddresses,
          firstName: clerkUser.firstName || undefined,
          lastName: clerkUser.lastName || undefined,
          imageUrl: clerkUser.imageUrl || undefined,
          username: clerkUser.username || undefined,
          // Legacy fields for backward compatibility
          uid: clerkUser.id,
          email: clerkUser.emailAddresses[0]?.emailAddress || '',
          displayName: clerkUser.fullName || undefined,
          photoURL: clerkUser.imageUrl || undefined,
        };
        setUser(appUser);

        // Award daily login XP (handled with daily limit in service)
        try {
          await xpService.awardForDailyLogin(appUser.id);
        } catch (e) {
          console.warn('Daily login XP award failed:', e);
        }

        // Request notification permissions after successful login
        try {
          // Small delay to ensure user sees the login success
          setTimeout(async () => {
            await NotificationPermissionService.requestNotificationPermissions(appUser.id);
          }, 1000);
        } catch (e) {
          console.warn('Notification permission request failed:', e);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    run();
  }, [isLoaded, isSignedIn, clerkUser]);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}; 