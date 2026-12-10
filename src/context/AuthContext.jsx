import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  auth,
  googleProvider,
  githubProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  signOut,
  updateProfile,
  onAuthStateChanged
} from '../firebase/config';

const AuthContext = createContext(null);

export const ROLES = {
  STUDENT: 'student',
  ACADEMIC: 'academic',
  INSTITUTION: 'institution',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login'); // 'login' | 'signup'
  const [initialSelectedRole, setInitialSelectedRole] = useState(ROLES.STUDENT);

  // Helper to save and retrieve registered users
  const getRegisteredUsers = () => {
    try {
      return JSON.parse(localStorage.getItem('bm_registered_users') || '[]');
    } catch {
      return [];
    }
  };

  const addRegisteredUser = (userData) => {
    try {
      const users = getRegisteredUsers();
      const existingIdx = users.findIndex(u => u.email?.toLowerCase() === userData.email?.toLowerCase());
      if (existingIdx >= 0) {
        users[existingIdx] = { ...users[existingIdx], ...userData };
      } else {
        users.push(userData);
      }
      localStorage.setItem('bm_registered_users', JSON.stringify(users));
    } catch (e) {
      console.error(e);
    }
  };

  const isUserRegistered = (email) => {
    if (!email) return false;
    const users = getRegisteredUsers();
    return users.some(u => u.email?.toLowerCase() === email.toLowerCase());
  };

  // Helper to save user role in localStorage mapping
  const saveRoleMapping = (uid, role) => {
    try {
      const roleMap = JSON.parse(localStorage.getItem('bm_user_roles') || '{}');
      roleMap[uid] = role;
      localStorage.setItem('bm_user_roles', JSON.stringify(roleMap));
    } catch (e) {
      console.error(e);
    }
  };

  const getRoleMapping = (uid) => {
    try {
      const roleMap = JSON.parse(localStorage.getItem('bm_user_roles') || '{}');
      return roleMap[uid] || ROLES.STUDENT;
    } catch {
      return ROLES.STUDENT;
    }
  };

  // Real-time Firebase Authentication State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const userRole = getRoleMapping(fbUser.uid);
        const registered = isUserRegistered(fbUser.email);
        
        // If not registered in local tracking, auto-register them if they came through signup
        if (!registered && fbUser.email) {
          addRegisteredUser({
            id: fbUser.uid,
            name: fbUser.displayName || fbUser.email.split('@')[0],
            email: fbUser.email,
            role: userRole,
            avatar: fbUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(fbUser.email)}`
          });
        }

        const activeUser = {
          id: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          email: fbUser.email,
          role: userRole,
          avatar: fbUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(fbUser.email || fbUser.uid)}`,
          provider: fbUser.providerData?.[0]?.providerId || 'password'
        };
        setUser(activeUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Open / Close modal helpers
  const openAuthModal = (mode = 'login', role = ROLES.STUDENT) => {
    setAuthModalMode(mode);
    setInitialSelectedRole(role);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  // Firebase Error Translator
  const parseFirebaseError = (error) => {
    const code = error?.code || '';
    if (code === 'auth/user-not-found' || code === 'auth/invalid-credential') {
      return 'No registered account found with this email. Please Create an Account (Sign Up) first!';
    }
    if (code === 'auth/wrong-password') {
      return 'Incorrect password. Please check your password and try again.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists! Please click Login instead.';
    }
    if (code === 'auth/weak-password') {
      return 'Password should be at least 6 characters long.';
    }
    if (code === 'auth/invalid-email') {
      return 'Please enter a valid email address.';
    }
    if (code === 'auth/popup-closed-by-user') {
      return 'Google sign-in popup was closed before completion.';
    }
    if (code === 'auth/cancelled-popup-request') {
      return 'Sign-in was cancelled. Please try again.';
    }
    if (code === 'auth/popup-blocked') {
      return 'Popup was blocked by your browser. Please allow popups for localhost.';
    }
    return error.message || 'Authentication error. Please try again.';
  };

  // 1. Firebase Email Sign Up (Create Account)
  const signup = async ({ name, email, password, role, institution, phone, designation, department, companyName, industryType }) => {
    const chosenRole = role || ROLES.STUDENT;
    const cleanEmail = email.trim().toLowerCase();

    if (isUserRegistered(cleanEmail)) {
      throw new Error('An account with this email is already registered! Please Login instead.');
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      const fbUser = res.user;

      if (name?.trim()) {
        await updateProfile(fbUser, { displayName: name.trim() });
      }

      saveRoleMapping(fbUser.uid, chosenRole);

      const appUser = {
        id: fbUser.uid,
        name: name?.trim() || cleanEmail.split('@')[0],
        email: cleanEmail,
        phone: phone || '',
        institution: institution || '',
        designation: designation || '',
        department: department || '',
        companyName: companyName || '',
        industryType: industryType || '',
        role: chosenRole,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`,
        provider: 'password',
        createdAt: new Date().toISOString()
      };

      addRegisteredUser(appUser);
      setUser(appUser);
      closeAuthModal();
      return appUser;
    } catch (err) {
      throw new Error(parseFirebaseError(err));
    }
  };

  // 2. Firebase Email Login (Sign In)
  const login = async ({ email, password, role }) => {
    const cleanEmail = email.trim().toLowerCase();

    // STRICT CHECK: User must have created an account first
    if (!isUserRegistered(cleanEmail)) {
      throw new Error('No account found for this email. Please Create an Account (Sign Up) first!');
    }

    try {
      const res = await signInWithEmailAndPassword(auth, cleanEmail, password);
      const fbUser = res.user;

      const effectiveRole = role || getRoleMapping(fbUser.uid) || ROLES.STUDENT;
      saveRoleMapping(fbUser.uid, effectiveRole);

      const registeredUsers = getRegisteredUsers();
      const existingData = registeredUsers.find(u => u.email?.toLowerCase() === cleanEmail) || {};

      const appUser = {
        id: fbUser.uid,
        name: fbUser.displayName || existingData.name || cleanEmail.split('@')[0],
        email: fbUser.email,
        phone: existingData.phone || '',
        institution: existingData.institution || '',
        role: effectiveRole,
        avatar: fbUser.photoURL || existingData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`,
        provider: 'password'
      };

      setUser(appUser);
      closeAuthModal();
      return appUser;
    } catch (err) {
      throw new Error(parseFirebaseError(err));
    }
  };

  // 3. Firebase Google Sign-In with Real Popup (Distinguishes between Sign Up and Login)
  const socialLogin = async (provider = 'google', role = ROLES.STUDENT, isSignUpMode = false) => {
    const chosenRole = role || ROLES.STUDENT;
    const authProvider = provider === 'github' ? githubProvider : googleProvider;

    try {
      const res = await signInWithPopup(auth, authProvider);
      const fbUser = res.user;
      const cleanEmail = (fbUser.email || '').toLowerCase();

      // Retrieve any previous registration or role mapping
      const registeredUsers = getRegisteredUsers();
      const existingUser = registeredUsers.find(u => u.email?.toLowerCase() === cleanEmail);
      const effectiveRole = chosenRole || getRoleMapping(fbUser.uid) || existingUser?.role || ROLES.STUDENT;

      saveRoleMapping(fbUser.uid, effectiveRole);

      const appUser = {
        id: fbUser.uid,
        name: fbUser.displayName || existingUser?.name || cleanEmail.split('@')[0] || 'User',
        email: cleanEmail,
        role: effectiveRole,
        avatar: fbUser.photoURL || existingUser?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanEmail)}`,
        provider
      };

      addRegisteredUser(appUser);
      setUser(appUser);
      closeAuthModal();
      return appUser;
    } catch (err) {
      throw new Error(parseFirebaseError(err));
    }
  };

  // 4. Firebase Forgot Password
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { success: true, message: `Password reset link sent to ${email}. Check your inbox!` };
    } catch (err) {
      throw new Error(parseFirebaseError(err));
    }
  };

  // 5. Firebase Sign Out
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (e) {
      console.error(e);
    }
  };

  // 6. Switch Role
  const switchRole = (newRole) => {
    if (!user) return;
    const updated = { ...user, role: newRole };
    setUser(updated);
    saveRoleMapping(user.id, newRole);
  };

  // Role path helper
  const getPortalPathForRole = (role) => {
    switch (role) {
      case ROLES.STUDENT:
        return '/student';
      case ROLES.ACADEMIC:
        return '/academic';
      case ROLES.INSTITUTION:
        return '/institution';
      default:
        return '/';
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    role: user?.role,
    loading,
    authModalOpen,
    authModalMode,
    initialSelectedRole,
    openAuthModal,
    closeAuthModal,
    setAuthModalMode,
    login,
    signup,
    socialLogin,
    resetPassword,
    switchRole,
    logout,
    getPortalPathForRole
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
