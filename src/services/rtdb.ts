import {
  DataSnapshot,
  limitToLast,
  onValue,
  query,
  ref,
  Unsubscribe,
} from 'firebase/database';
import { FirebaseError } from 'firebase/app';

import { firebaseConfigError, getFirebaseDatabase, isFirebaseConfigured } from '@/lib/firebase';
import { CurrentStatus, IncidentEvent, Severity, TelemetryBase } from '@/types/telemetry';
import { severityPriority } from '@/utils/severity';

const CURRENT_STATUS_PATH = 'currentStatus/latest';
const EVENTS_PATH = 'events';

const asNumber = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const asString = (value: unknown, fallback = 'N/A'): string => {
  return typeof value === 'string' && value.trim().length > 0 ? value : fallback;
};

const asBoolean = (value: unknown): boolean => {
  return typeof value === 'boolean' ? value : Boolean(value);
};

const asSeverity = (value: unknown): Severity => {
  if (value === 'normal' || value === 'leger' || value === 'grave') {
    return value;
  }
  return 'normal';
};

const mapTelemetryBase = (payload: unknown): TelemetryBase => {
  const record = (payload ?? {}) as Record<string, unknown>;

  return {
    deviceId: asString(record.deviceId),
    zoneId: asString(record.zoneId),
    timestampMs: asNumber(record.timestampMs),
    severity: asSeverity(record.severity),
    eventType: asString(record.eventType, 'unknown'),
    confirmed: asBoolean(record.confirmed),
    ax: asNumber(record.ax),
    ay: asNumber(record.ay),
    az: asNumber(record.az),
    accMag: asNumber(record.accMag),
    angleDeg: asNumber(record.angleDeg),
    angleDiff: asNumber(record.angleDiff),
    distCm: asNumber(record.distCm),
  };
};

const mapCurrentStatus = (payload: unknown): CurrentStatus => {
  const record = (payload ?? {}) as Record<string, unknown>;
  return {
    ...mapTelemetryBase(payload),
    updatedAt: asNumber(record.updatedAt ?? record.timestampMs),
  };
};

const mapIncident = (id: string, payload: unknown): IncidentEvent => {
  const record = (payload ?? {}) as Record<string, unknown>;
  return {
    id,
    ...mapTelemetryBase(payload),
    createdAt: asNumber(record.createdAt ?? record.timestampMs),
  };
};

const failFastIfMissingConfig = (onError: (error: string) => void): boolean => {
  if (!isFirebaseConfigured) {
    onError(firebaseConfigError ?? 'Configuration Firebase invalide');
    return true;
  }
  return false;
};

const toFriendlyDbError = (error: Error): string => {
  const firebaseError = error as FirebaseError;
  const code = firebaseError.code ?? 'unknown';
  return `RTDB error [${code}]: ${error.message}`;
};

export const subscribeCurrentStatus = (
  onData: (data: CurrentStatus | null) => void,
  onError: (error: string) => void
): Unsubscribe => {
  if (failFastIfMissingConfig(onError)) {
    onData(null);
    return () => undefined;
  }

  const db = getFirebaseDatabase();
  const statusRef = ref(db, CURRENT_STATUS_PATH);

  return onValue(
    statusRef,
    (snapshot: DataSnapshot) => {
      if (!snapshot.exists()) {
        onData(null);
        return;
      }
      onData(mapCurrentStatus(snapshot.val()));
    },
    (error: Error) => {
      onError(toFriendlyDbError(error));
    }
  );
};

export const subscribeIncidents = (
  onData: (events: IncidentEvent[]) => void,
  onError: (error: string) => void,
  limit = 200
): Unsubscribe => {
  if (failFastIfMissingConfig(onError)) {
    onData([]);
    return () => undefined;
  }

  const db = getFirebaseDatabase();
  const eventsQuery = query(ref(db, EVENTS_PATH), limitToLast(limit));

  return onValue(
    eventsQuery,
    (snapshot: DataSnapshot) => {
      if (!snapshot.exists()) {
        onData([]);
        return;
      }

      const raw = snapshot.val() as Record<string, unknown>;
      const mapped = Object.entries(raw).map(([id, payload]) => mapIncident(id, payload));
      const sorted = mapped.sort((a, b) => {
        if (a.createdAt !== b.createdAt) {
          return b.createdAt - a.createdAt;
        }
        if (a.timestampMs !== b.timestampMs) {
          return b.timestampMs - a.timestampMs;
        }
        return severityPriority[b.severity] - severityPriority[a.severity];
      });
      onData(sorted);
    },
    (error: Error) => {
      onError(toFriendlyDbError(error));
    }
  );
};
