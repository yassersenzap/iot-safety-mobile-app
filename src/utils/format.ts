export const formatNumber = (value: number | null | undefined, digits = 2): string => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '--';
  }

  return value.toFixed(digits);
};

type TimestampKind = 'epochMs' | 'epochSec' | 'sensorMs' | 'invalid';

const getTimestampKind = (value: number): TimestampKind => {
  if (Number.isNaN(value)) {
    return 'invalid';
  }
  if (value > 1_000_000_000_000) {
    return 'epochMs';
  }
  if (value > 1_000_000_000) {
    return 'epochSec';
  }
  if (value >= 0) {
    return 'sensorMs';
  }
  return 'invalid';
};

const formatDateFromTimestamp = (kind: TimestampKind, value: number): string => {
  const date = kind === 'epochMs' ? new Date(value) : new Date(value * 1000);
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date);
};

const formatSensorSeconds = (value: number): string => {
  return `${(value / 1000).toFixed(1)} s`;
};

export const formatReceptionTime = (timestampMs: number | null | undefined): string => {
  if (!timestampMs && timestampMs !== 0) {
    return '--';
  }

  const value = Number(timestampMs);
  const kind = getTimestampKind(value);
  if (kind === 'invalid') {
    return '--';
  }

  if (kind === 'epochMs' || kind === 'epochSec') {
    return formatDateFromTimestamp(kind, value);
  }

  return `${formatSensorSeconds(value)} (uptime capteur)`;
};

export const formatIncidentTime = (timestampMs: number | null | undefined): string => {
  if (!timestampMs && timestampMs !== 0) {
    return '--';
  }

  const value = Number(timestampMs);
  const kind = getTimestampKind(value);
  if (kind === 'invalid') {
    return '--';
  }

  if (kind === 'epochMs' || kind === 'epochSec') {
    return formatDateFromTimestamp(kind, value);
  }

  return `${formatSensorSeconds(value)} (repère capteur)`;
};

export const formatSensorUptime = (timestampMs: number | null | undefined): string => {
  if (!timestampMs && timestampMs !== 0) {
    return '--';
  }

  const value = Number(timestampMs);
  const kind = getTimestampKind(value);
  if (kind !== 'sensorMs') {
    return '--';
  }
  return formatSensorSeconds(value);
};


export const formatBoolean = (value: boolean): string => (value ? 'Confirmé' : 'Non confirmé');

export const relativeFreshness = (timestampMs: number | null | undefined): string => {
  if (!timestampMs && timestampMs !== 0) {
    return '--';
  }

  const value = Number(timestampMs);
  if (Number.isNaN(value)) {
    return '--';
  }

  const kind = getTimestampKind(value);
  if (kind === 'sensorMs') {
    return 'Flux en direct (horloge capteur)';
  }

  const absoluteMs = kind === 'epochSec' ? value * 1000 : value;
  const deltaSeconds = Math.max(0, Math.floor((Date.now() - absoluteMs) / 1000));
  if (deltaSeconds < 60) {
    return `${deltaSeconds}s`;
  }

  const deltaMinutes = Math.floor(deltaSeconds / 60);
  if (deltaMinutes < 60) {
    return `${deltaMinutes} min`;
  }

  const deltaHours = Math.floor(deltaMinutes / 60);
  return `${deltaHours} h`;
};
