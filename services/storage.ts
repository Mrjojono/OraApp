import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER: "user",
  MFA_TOKEN: "mfaToken",
  MFA_CONTACT: "mfaContact",
  MFA_NUDGE_SHOWN: "mfaNudgeShown",
};

export async function getAccessToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.ACCESS_TOKEN);
}

export async function setTokens(
  accessToken: string,
  refreshToken: string,
): Promise<void> {
  await Promise.all([
    AsyncStorage.setItem(KEYS.ACCESS_TOKEN, accessToken),
    AsyncStorage.setItem(KEYS.REFRESH_TOKEN, refreshToken),
  ]);
}

export async function getRefreshToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.REFRESH_TOKEN);
}

export async function saveUser(user: object): Promise<void> {
  await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export async function getUser<T = any>(): Promise<T | null> {
  const raw = await AsyncStorage.getItem(KEYS.USER);
  return raw ? JSON.parse(raw) : null;
}

export async function clearAuth(): Promise<void> {
  await Promise.all([
    AsyncStorage.removeItem(KEYS.ACCESS_TOKEN),
    AsyncStorage.removeItem(KEYS.REFRESH_TOKEN),
    AsyncStorage.removeItem(KEYS.USER),
    AsyncStorage.removeItem(KEYS.MFA_TOKEN),
    AsyncStorage.removeItem(KEYS.MFA_CONTACT),
  ]);
}

export async function setMfaToken(token: string, contact: string): Promise<void> {
  await Promise.all([
    AsyncStorage.setItem(KEYS.MFA_TOKEN, token),
    AsyncStorage.setItem(KEYS.MFA_CONTACT, contact),
  ]);
}

export async function getMfaToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.MFA_TOKEN);
}

export async function getMfaContact(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.MFA_CONTACT);
}

export async function clearMfaToken(): Promise<void> {
  await Promise.all([
    AsyncStorage.removeItem(KEYS.MFA_TOKEN),
    AsyncStorage.removeItem(KEYS.MFA_CONTACT),
  ]);
}

export async function getMfaNudgeShown(): Promise<boolean> {
  const val = await AsyncStorage.getItem(KEYS.MFA_NUDGE_SHOWN);
  return val === "true";
}

export async function setMfaNudgeShown(): Promise<void> {
  await AsyncStorage.setItem(KEYS.MFA_NUDGE_SHOWN, "true");
}
