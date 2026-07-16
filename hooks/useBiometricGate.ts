import { useState, useEffect, useRef, useCallback } from "react";
import { AppState } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BIOMETRIC_PREF_KEY = "biometricEnabled";
const INACTIVITY_TIMEOUT_MS = Number(process.env.EXPO_PUBLIC_BIOMETRIC_TIMEOUT_MS) || 30_000;

export type BiometricType = "faceid" | "fingerprint" | "iris" | null;

interface BiometricGateState {
  isAvailable: boolean;
  isLocked: boolean;
  isEnabled: boolean;
  biometricType: BiometricType;
  lock: () => void;
  authenticate: () => Promise<boolean>;
  enable: () => Promise<void>;
  disable: () => Promise<void>;
}

function toBiometricType(type: number): BiometricType {
  if (type === LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)
    return "faceid";
  if (type === LocalAuthentication.AuthenticationType.FINGERPRINT)
    return "fingerprint";
  if (type === LocalAuthentication.AuthenticationType.IRIS) return "iris";
  return null;
}

export function useBiometricGate(): BiometricGateState {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [biometricType, setBiometricType] = useState<BiometricType>(null);
  const appStateRef = useRef(AppState.currentState);
  const backgroundTimestamp = useRef(Date.now());

  useEffect(() => {
    (async () => {
      const [hasHardware, enrolled] = await Promise.all([
        LocalAuthentication.hasHardwareAsync(),
        LocalAuthentication.isEnrolledAsync(),
      ]);
      const available = hasHardware && enrolled;
      setIsAvailable(available);

      const pref = await AsyncStorage.getItem(BIOMETRIC_PREF_KEY);
      setIsEnabled(pref === "true");

      if (available) {
        const types =
          await LocalAuthentication.supportedAuthenticationTypesAsync();
        if (types.length > 0) setBiometricType(toBiometricType(types[0]));
      }
    })();
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener("change", async (state) => {
      if (
        appStateRef.current.match(/inactive|background/) &&
        state === "active"
      ) {
        const elapsed = Date.now() - backgroundTimestamp.current;
        if (elapsed >= INACTIVITY_TIMEOUT_MS) {
          const pref = await AsyncStorage.getItem(BIOMETRIC_PREF_KEY);
          if (pref === "true") setIsLocked(true);
        }
      }
      if (state === "background" || state === "inactive") {
        backgroundTimestamp.current = Date.now();
      }
      appStateRef.current = state;
    });
    return () => sub.remove();
  }, []);

  const lock = useCallback(() => setIsLocked(true), []);

  const authenticate = useCallback(async (): Promise<boolean> => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Déverrouiller Ora",
        fallbackLabel: "",
        cancelLabel: "Annuler",
      });
      if (result.success) {
        setIsLocked(false);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const enable = useCallback(async () => {
    await AsyncStorage.setItem(BIOMETRIC_PREF_KEY, "true");
    setIsEnabled(true);
  }, []);

  const disable = useCallback(async () => {
    await AsyncStorage.removeItem(BIOMETRIC_PREF_KEY);
    setIsEnabled(false);
    setIsLocked(false);
  }, []);

  return {
    isAvailable,
    isLocked,
    isEnabled,
    biometricType,
    lock,
    authenticate,
    enable,
    disable,
  };
}
