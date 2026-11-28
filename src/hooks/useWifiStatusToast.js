import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { requireNativeModule } from 'expo-modules-core';

let AndroidWifiState = null;
if (Platform.OS === 'android') {
  try { AndroidWifiState = requireNativeModule('WifiState'); }
  catch (_error) { /* Expo Go lacks the local native module; use NetInfo. */ }
}

export function useWifiStatusToast(setWifiToast) {
  const networkKnown = useRef(false);
  const lastWifi = useRef(null);
  const toastTimer = useRef(null);
  useEffect(() => {
    const showToast = (connected) => {
      setWifiToast(connected ? 'Connected to Wi-Fi Network' : 'Not Connected to Wi-Fi Network');
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setWifiToast(null), 3200);
    };
    if (AndroidWifiState) {
      const subscription = AndroidWifiState.addListener('onWifiStateChanged', ({ enabled }) => {
        if (!networkKnown.current) { networkKnown.current = true; lastWifi.current = enabled; return; }
        if (lastWifi.current !== enabled) { lastWifi.current = enabled; showToast(enabled); }
      });
      AndroidWifiState.getWifiEnabledAsync?.().then((enabled) => {
        if (!networkKnown.current) { networkKnown.current = true; lastWifi.current = enabled; }
      }).catch(() => {});
      return () => { subscription.remove(); if (toastTimer.current) clearTimeout(toastTimer.current); };
    }
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.type === 'wifi' && state.isConnected !== false;
      if (!networkKnown.current) { networkKnown.current = true; lastWifi.current = connected; }
      else if (lastWifi.current !== connected) { lastWifi.current = connected; showToast(connected); }
    });
    return () => { unsubscribe(); if (toastTimer.current) clearTimeout(toastTimer.current); };
  }, [setWifiToast]);
}
