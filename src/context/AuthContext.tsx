/**
 * Authentication Context for THE WEALTHY CHURCH INTERNATIONAL CMS
 * Supports Firebase Auth & Role-Based Access Control
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AdminUser, UserRole } from '../types';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: AdminUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  switchRoleDemo: (role: UserRole) => void;
  hasPermission: (requiredRoles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setIsLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          let userRole: UserRole = 'editor';
          let displayName = fbUser.displayName || fbUser.email?.split('@')[0] || 'Church Admin';
          let title = 'CMS Administrator';
          let photoURL = fbUser.photoURL || undefined;

          // Attempt to retrieve user profile & role from Firestore
          if (db) {
            try {
              const userDocRef = doc(db, 'users', fbUser.uid);
              const docSnap = await getDoc(userDocRef);

              if (docSnap.exists()) {
                const data = docSnap.data();
                if (data.role) userRole = data.role as UserRole;
                if (data.displayName) displayName = data.displayName;
                if (data.title) title = data.title;
                if (data.photoURL) photoURL = data.photoURL;

                // Update last login
                setDoc(userDocRef, { lastLogin: new Date().toISOString() }, { merge: true }).catch(() => {});
              } else {
                // If user doc doesn't exist in Firestore, create default user record
                const newProfile = {
                  uid: fbUser.uid,
                  email: fbUser.email || '',
                  displayName,
                  role: userRole,
                  title,
                  photoURL: photoURL || null,
                  createdAt: new Date().toISOString(),
                  lastLogin: new Date().toISOString(),
                };
                await setDoc(userDocRef, newProfile, { merge: true });
              }
            } catch (fsErr) {
              console.warn('Firestore user profile fetch error:', fsErr);
            }
          }

          const adminUser: AdminUser = {
            uid: fbUser.uid,
            email: fbUser.email || '',
            displayName,
            role: userRole,
            title,
            photoURL,
            lastLogin: new Date().toISOString(),
          };

          setUser(adminUser);
        } catch (e) {
          console.error('Error establishing user session:', e);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    if (!auth) {
      setIsLoading(false);
      return { success: false, message: 'Authentication service is not configured or unavailable.' };
    }

    try {
      await signInWithEmailAndPassword(auth, email, pass);
      setIsLoading(false);
      return { success: true };
    } catch (e: any) {
      setIsLoading(false);
      let message = 'Login failed. Please check your credentials.';
      if (e.code === 'auth/invalid-credential' || e.code === 'auth/user-not-found' || e.code === 'auth/wrong-password') {
        message = 'Invalid email address or password.';
      } else if (e.code === 'auth/too-many-requests') {
        message = 'Too many failed login attempts. Please try again later.';
      } else if (e.message) {
        message = e.message;
      }
      return { success: false, message };
    }
  };

  const logout = async () => {
    if (auth) {
      try {
        await signOut(auth);
      } catch (e) {
        console.error('Logout error:', e);
      }
    }
    setUser(null);
  };

  const resetPassword = async (email: string) => {
    if (auth) {
      try {
        await sendPasswordResetEmail(auth, email);
        return { success: true, message: `Password reset link sent to ${email}` };
      } catch (e: any) {
        return { success: false, message: e.message || 'Failed to send password reset email.' };
      }
    }
    return { success: false, message: 'Authentication service unavailable.' };
  };

  const switchRoleDemo = (newRole: UserRole) => {
    if (!user) return;
    setUser({ ...user, role: newRole });
  };

  const hasPermission = (requiredRoles: UserRole[]) => {
    if (!user) return false;
    if (user.role === 'super_admin') return true;
    return requiredRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'editor',
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        resetPassword,
        switchRoleDemo,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
