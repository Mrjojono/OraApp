import { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PREFS_KEY = "notificationPrefs";

export interface NotificationPrefs {
  pushEnabled: boolean;
  types: Record<string, boolean>;
}

const DEFAULTS: NotificationPrefs = {
  pushEnabled: true,
  types: {
    SCORE_CHANGE: true,
    ADVICE: true,
    ELIGIBILITY: true,
    EDUCATIONAL: true,
    WEEKLY_DIGEST: true,
  },
};

export function useLocalNotificationPrefs() {
  const [prefs, setPrefs] = useState<NotificationPrefs>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(PREFS_KEY).then((raw) => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          setPrefs({ ...DEFAULTS, ...parsed, types: { ...DEFAULTS.types, ...parsed?.types } });
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const setPushEnabled = useCallback((val: boolean) => {
    setPrefs((prev) => {
      const next = { ...prev, pushEnabled: val };
      AsyncStorage.setItem(PREFS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setTypeEnabled = useCallback((key: string, val: boolean) => {
    setPrefs((prev) => {
      const next = { ...prev, types: { ...prev.types, [key]: val } };
      AsyncStorage.setItem(PREFS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { prefs, loaded, setPushEnabled, setTypeEnabled };
}
