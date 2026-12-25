import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';

export interface NetworkStatus {
  isConnected: boolean;
  isInternetReachable: boolean;
  isOffline: boolean;
  type: string;
}

function mapNetInfoState(state: NetInfoState): NetworkStatus {
  const isConnected = state.isConnected ?? true;
  const isInternetReachable = state.isInternetReachable ?? isConnected;
  return {
    isConnected,
    isInternetReachable,
    isOffline: !isConnected || !isInternetReachable,
    type: state.type,
  };
}

const DEFAULT_ONLINE: NetworkStatus = {
  isConnected: true,
  isInternetReachable: true,
  isOffline: false,
  type: 'unknown',
};

export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>(DEFAULT_ONLINE);

  useEffect(() => {
    if (Platform.OS === 'web') {
      return undefined;
    }

    let active = true;
    void NetInfo.fetch().then((state) => {
      if (active) {
        setStatus(mapNetInfoState(state));
      }
    });

    const unsubscribe = NetInfo.addEventListener((state) => {
      if (active) {
        setStatus(mapNetInfoState(state));
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return status;
}
