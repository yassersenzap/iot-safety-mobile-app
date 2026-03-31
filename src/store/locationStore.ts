import * as Location from 'expo-location';
import { create } from 'zustand';

import { LocationPermissionState, PhoneLocation } from '@/types/telemetry';

interface LocationState {
  permission: LocationPermissionState;
  location: PhoneLocation | null;
  isLoading: boolean;
  error: string | null;
  requestAndCaptureLocation: () => Promise<PhoneLocation | null>;
}

export const useLocationStore = create<LocationState>((set) => ({
  permission: 'idle',
  location: null,
  isLoading: false,
  error: null,
  requestAndCaptureLocation: async () => {
    set({ isLoading: true, error: null });

    try {
      const servicesEnabled = await Location.hasServicesEnabledAsync();
      if (!servicesEnabled) {
        set({
          permission: 'unavailable',
          error: 'Services de localisation désactivés',
          isLoading: false,
        });
        return null;
      }

      const permissionResponse = await Location.requestForegroundPermissionsAsync();
      if (permissionResponse.status !== 'granted') {
        set({
          permission: 'denied',
          error: 'Autorisation de localisation refusée',
          isLoading: false,
        });
        return null;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const nextLocation: PhoneLocation = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        capturedAt: Date.now(),
      };

      set({
        permission: 'granted',
        location: nextLocation,
        isLoading: false,
        error: null,
      });

      return nextLocation;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue de localisation',
      });
      return null;
    }
  },
}));
