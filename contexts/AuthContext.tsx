import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { api } from "@/services/api";
import {
  login as apiLogin,
  loginWithMfa as apiLoginWithMfa,
} from "@/services/auth";
import type { User } from "@/types/auth";
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearAuth,
  saveUser,
  setMfaToken,
  getMfaToken,
  getMfaContact,
  clearMfaToken,
} from "@/services/storage";
import {
  registerForPushNotifications,
  unregisterFromPushNotifications,
} from "@/services/push";
import { notificationSocket } from "@/services/socket";
import { initSocketToStore } from "@/stores/notificationStore";
import { useAuthStore } from "@/stores/authStore";

export type { User };

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isSubmitting: boolean;
  isAuthenticated: boolean;
  mfaPending: boolean;
  mfaContact: string | null;
}

interface AuthContextValue extends AuthState {
  login: (credentials: { contact: string; password: string }) => Promise<void>;
  loginWithMfa: (code: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isSubmitting: false,
    isAuthenticated: false,
    mfaPending: false,
    mfaContact: null,
  });

  const restoreSession = useCallback(async () => {
    try {
      const token = await getAccessToken();
      console.log("[Auth] restoreSession — token:", token ? "present" : "null");
      if (!token) {
        const mfaToken = await getMfaToken();
        const mfaContact = await getMfaContact();
        if (mfaToken) {
          setState({
            user: null,
            isLoading: false,
            isSubmitting: false,
            isAuthenticated: false,
            mfaPending: true,
            mfaContact,
          });
          return;
        }
        setState({
          user: null,
          isLoading: false,
          isSubmitting: false,
          isAuthenticated: false,
          mfaPending: false,
          mfaContact: null,
        });
        return;
      }

      // Check if token is expired — if so, try refresh before giving up
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.exp && payload.exp * 1000 < Date.now()) {
          const refreshToken = await getRefreshToken();
          if (!refreshToken) {
            console.log("[Auth] restoreSession — token expired, no refresh token");
            await clearAuth();
            setState({
              user: null,
              isLoading: false,
              isSubmitting: false,
              isAuthenticated: false,
              mfaPending: false,
              mfaContact: null,
            });
            return;
          }

          console.log("[Auth] restoreSession — token expired, attempting refresh");
          try {
            const res = await api.post("/auth/refresh", { refreshToken }, { _skipAuth: true } as any);
            const { accessToken: newAccess, refreshToken: newRefresh } = res.data;
            await setTokens(newAccess, newRefresh ?? refreshToken);
            console.log("[Auth] restoreSession — refresh successful");
            // Continue with new token for /auth/me call below
            return restoreSession();
          } catch {
            console.log("[Auth] restoreSession — refresh failed, clearing");
            await clearAuth();
            setState({
              user: null,
              isLoading: false,
              isSubmitting: false,
              isAuthenticated: false,
              mfaPending: false,
              mfaContact: null,
            });
            return;
          }
        }
      } catch {
        // Malformed token — clear it
        await clearAuth();
        setState({
          user: null,
          isLoading: false,
          isSubmitting: false,
          isAuthenticated: false,
          mfaPending: false,
          mfaContact: null,
        });
        return;
      }

      console.log("[Auth] restoreSession — calling /auth/me");
      const res = await api.get("/auth/me");
      const user = res.data?.user ?? res.data;
      await saveUser(user);
      if (user?.bankCustomerId) {
        useAuthStore.getState().setBankCustomerId(user.bankCustomerId);
      }
      if (token) {
        notificationSocket.connect(token);
        initSocketToStore();
      }
      setState({
        user,
        isLoading: false,
        isSubmitting: false,
        isAuthenticated: true,
        mfaPending: false,
        mfaContact: null,
      });
    } catch {
      // API call failed (including after failed token refresh) — don't use cached user
      await clearAuth();
      setState({
        user: null,
        isLoading: false,
        isSubmitting: false,
        isAuthenticated: false,
        mfaPending: false,
        mfaContact: null,
      });
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const login = useCallback(
    async (credentials: { contact: string; password: string }) => {
      setState((prev) => ({ ...prev, isSubmitting: true }));
      try {
        const res = await apiLogin(credentials);
        const { accessToken, refreshToken, user, mfaRequired, mfaToken } = res;

        if (mfaRequired && mfaToken) {
          await setMfaToken(mfaToken, credentials.contact);
          setState((prev) => ({
            ...prev,
            isSubmitting: false,
            mfaPending: true,
            mfaContact: credentials.contact,
          }));
          const err = new Error("MFA_REQUIRED") as any;
          err.mfaRequired = true;
          err.mfaContact = credentials.contact;
          throw err;
        }

        await setTokens(accessToken, refreshToken);
        await saveUser(user);
        if (user?.bankCustomerId) {
          useAuthStore.getState().setBankCustomerId(user.bankCustomerId);
        }
        notificationSocket.connect(accessToken);
        initSocketToStore();
        setState({
          user,
          isLoading: false,
          isSubmitting: false,
          isAuthenticated: true,
          mfaPending: false,
          mfaContact: null,
        });
        await registerForPushNotifications();
      } catch (e: any) {
        if (e?.mfaRequired) throw e;
        console.log("Login error:", e);

        setState((prev) => ({ ...prev, isSubmitting: false }));
        const msg =
          e?.response?.data?.message ||
          e?.message ||
          "Login échoué";
        const err = new Error(Array.isArray(msg) ? msg[0] : String(msg));
        if (e?.response?.data) (err as any).response = e.response;
        throw err;
      }
    },
    [],
  );

  const loginWithMfa = useCallback(
    async (code: string) => {
      const mfaToken = await getMfaToken();
      if (!mfaToken) {
        throw new Error("Session MFA expirée. Recommencez la connexion.");
      }

      setState((prev) => ({ ...prev, isSubmitting: true }));
      try {
        const res = await apiLoginWithMfa({ mfaToken, code });
        const { accessToken, refreshToken, user } = res;

        await clearMfaToken();
        await setTokens(accessToken, refreshToken);
        await saveUser(user);
        if (user?.bankCustomerId) {
          useAuthStore.getState().setBankCustomerId(user.bankCustomerId);
        }
        notificationSocket.connect(accessToken);
        initSocketToStore();
        setState({
          user,
          isLoading: false,
          isSubmitting: false,
          isAuthenticated: true,
          mfaPending: false,
          mfaContact: null,
        });
        await registerForPushNotifications();
      } catch (e) {
        console.log("MFA login error:", e);
        setState((prev) => ({ ...prev, isSubmitting: false }));
        throw new Error("Code MFA invalide");
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      const refreshToken = await getRefreshToken();
      if (refreshToken) {
        await api.post("/auth/logout", { refreshToken }, { _skipAuth: true } as any);
      }
    } catch {
      // ignore errors on logout
    }
    notificationSocket.disconnect();
    unregisterFromPushNotifications();
    await clearAuth();
    useAuthStore.getState().clearAuth();
    setState({
      user: null,
      isLoading: false,
      isSubmitting: false,
      isAuthenticated: false,
      mfaPending: false,
      mfaContact: null,
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{ ...state, login, loginWithMfa, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
