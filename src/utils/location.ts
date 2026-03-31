import { LocationPermissionState } from '@/types/telemetry';

export const getLocationPermissionLabel = (permission: LocationPermissionState): string => {
  switch (permission) {
    case 'idle':
      return 'Autorisation non encore demandée';
    case 'granted':
      return 'Autorisation accordée';
    case 'denied':
      return 'Autorisation refusée';
    case 'unavailable':
      return 'Service de localisation indisponible';
    default:
      return 'Statut de localisation inconnu';
  }
};

