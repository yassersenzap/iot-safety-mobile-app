export type Severity = 'normal' | 'leger' | 'grave';

export interface TelemetryBase {
  deviceId: string;
  zoneId: string;
  timestampMs: number;
  severity: Severity;
  eventType: string;
  confirmed: boolean;
  ax: number;
  ay: number;
  az: number;
  accMag: number;
  angleDeg: number;
  angleDiff: number;
  distCm: number;
}

export interface CurrentStatus extends TelemetryBase {
  updatedAt: number;
}

export interface IncidentEvent extends TelemetryBase {
  id: string;
  createdAt: number;
}

export interface PhoneLocation {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  capturedAt: number;
}

export type LocationPermissionState = 'idle' | 'granted' | 'denied' | 'unavailable';
