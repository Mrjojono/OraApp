import { useState, useEffect, useRef } from "react";
import { api } from "@/services/api";

const PING_INTERVAL = 30_000;
const PING_TIMEOUT = 5_000;

interface NetworkStatus {
  isConnected: boolean;
}

function createNetInfo() {
  try {
    const NetInfo = require("@react-native-community/netinfo");
    return { available: true, NetInfo };
  } catch {
    return { available: false, NetInfo: null };
  }
}

const { available, NetInfo } = createNetInfo();

async function checkBackend(): Promise<boolean> {
  if (!api.defaults.baseURL) return true;
  try {
    await api.get("/ping", { timeout: PING_TIMEOUT });
    return true;
  } catch {
    return false;
  }
}

export function useNetworkStatus(): NetworkStatus {
  const [deviceOnline, setDeviceOnline] = useState(true);
  const [backendOnline, setBackendOnline] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!available || !NetInfo) return;

    const unsubscribe = NetInfo.addEventListener((state: { isConnected: boolean | null }) => {
      setDeviceOnline(state.isConnected ?? true);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const ping = async () => {
      const ok = await checkBackend();
      setBackendOnline(ok);
    };

    ping();
    intervalRef.current = setInterval(ping, PING_INTERVAL);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const isConnected = deviceOnline && backendOnline;

  return { isConnected };
}
