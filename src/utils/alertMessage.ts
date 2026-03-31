import { CurrentStatus, IncidentEvent, PhoneLocation } from '@/types/telemetry';
import { getEventTypeLabel } from '@/utils/eventType';
import { formatBoolean, formatIncidentTime, formatReceptionTime, formatSensorUptime } from '@/utils/format';
import { severityLabel } from '@/utils/severity';

type AlertSource = CurrentStatus | IncidentEvent;

const isCurrentStatus = (source: AlertSource): source is CurrentStatus => {
  return 'updatedAt' in source;
};

const buildLocationLines = (location: PhoneLocation | null): string[] => {
  if (!location) {
    return [
      'Position téléphone : indisponible',
      'Lien Maps : indisponible',
      'Conseil : utilisez "Rafraîchir la position" avant de partager.',
    ];
  }

  const coords = `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`;
  const mapsLink = buildMapsUrl(location);
  return [`Position téléphone : ${coords}`, `Lien Maps : ${mapsLink}`];
};

const buildTimeLines = (incident: AlertSource): string[] => {
  const timeLabel = isCurrentStatus(incident)
    ? `Dernière donnée reçue : ${formatReceptionTime(incident.updatedAt)}`
    : `Horodatage incident : ${formatIncidentTime(incident.createdAt)}`;

  const uptime = formatSensorUptime(incident.timestampMs);
  const uptimeLine = uptime === '--' ? 'Uptime capteur : indisponible' : `Uptime capteur : ${uptime}`;

  return [timeLabel, uptimeLine];
};

export const buildMapsUrl = (location: PhoneLocation): string => {
  return `https://maps.google.com/?q=${location.latitude},${location.longitude}`;
};

export const buildAlertMessage = (incident: AlertSource, location: PhoneLocation | null): string => {
  const severity = severityLabel[incident.severity];
  const title = `ALERTE URGENCE - NIVEAU ${severity.toUpperCase()}`;

  const lines = [
    title,
    '',
    `Véhicule : ${incident.deviceId}`,
    `Zone : ${incident.zoneId}`,
    `Type d'incident : ${getEventTypeLabel(incident.eventType)}`,
    `Type technique : ${incident.eventType}`,
    `Confirmation : ${formatBoolean(incident.confirmed)}`,
    ...buildTimeLines(incident),
    ...buildLocationLines(location),
  ];

  return lines.join('\n');
};
