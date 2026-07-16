import { useCallback } from "react";
import { create } from "zustand";
import { api } from "@/services/api";

const PING_INTERVAL = Number(process.env.EXPO_PUBLIC_PING_INTERVAL_MS) || 30_000;
const PING_TIMEOUT = Number(process.env.EXPO_PUBLIC_PING_TIMEOUT_MS) || 5_000;

export type ConnectionStatus = "connected" | "no-network" | "server-down";

interface NetworkStatus {
  isConnected: boolean;
  connectionStatus: ConnectionStatus;
  isChecking: boolean;
  recheck: () => Promise<void>;
}

let netInfoModule: any = null;

try {
  netInfoModule = require("@react-native-community/netinfo");
} catch {}

async function checkBackend(): Promise<boolean> {
  if (!api.defaults.baseURL) return true;
  try {
    await api.get("/ping", { timeout: PING_TIMEOUT });
    return true;
  } catch {
    return false;
  }
}

interface NetworkStore {
  deviceOnline: boolean;
  backendOnline: boolean;
  isChecking: boolean;
}

const useNetworkStore = create<NetworkStore>(() => ({
  deviceOnline: true,
  backendOnline: true,
  isChecking: false,
}));

let netInitDone = false;

export function initNetworkMonitoring() {
  if (netInitDone) return;
  netInitDone = true;

  if (netInfoModule) {
    netInfoModule.addEventListener(
      (state: { isConnected: boolean | null }) => {
        useNetworkStore.setState({ deviceOnline: state.isConnected ?? true });
      },
    );
  }

  const ping = async () => {
    const ok = await checkBackend();
    useNetworkStore.setState({ backendOnline: ok });
  };
  ping();
  setInterval(ping, PING_INTERVAL);
}

export function useNetworkStatus(): NetworkStatus {
  const deviceOnline = useNetworkStore((s) => s.deviceOnline);
  const backendOnline = useNetworkStore((s) => s.backendOnline);
  const isChecking = useNetworkStore((s) => s.isChecking);

  const isConnected = deviceOnline && backendOnline;
  const connectionStatus: ConnectionStatus = !deviceOnline
    ? "no-network"
    : !backendOnline
      ? "server-down"
      : "connected";

  const recheck = useCallback(async () => {
    useNetworkStore.setState({ isChecking: true });
    await Promise.resolve();

    let deviceOk = true;
    if (netInfoModule) {
      try {
        const state = await netInfoModule.fetch();
        deviceOk = state.isConnected ?? true;
      } catch {
        deviceOk = true;
      }
    }

    const backendOk = deviceOk ? await checkBackend() : false;
    useNetworkStore.setState({
      deviceOnline: deviceOk,
      backendOnline: backendOk,
      isChecking: false,
    });
  }, []);

  return { isConnected, connectionStatus, isChecking, recheck };
}
