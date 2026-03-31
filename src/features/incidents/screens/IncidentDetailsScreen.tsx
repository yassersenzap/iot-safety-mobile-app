import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { EmergencyActions } from '@/components/EmergencyActions';
import { InfoPair } from '@/components/InfoPair';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { SeverityBadge } from '@/components/SeverityBadge';
import { SurfaceCard } from '@/components/SurfaceCard';
import { usePhoneLocation } from '@/hooks/usePhoneLocation';
import { useTelemetryStore } from '@/store/telemetryStore';
import { colors, spacing } from '@/theme';
import { getEventTypeLabel } from '@/utils/eventType';
import { formatBoolean, formatIncidentTime, formatNumber, formatSensorUptime } from '@/utils/format';
import { severityLabel } from '@/utils/severity';

export const IncidentDetailsScreen = () => {
  const { eventId } = useLocalSearchParams<{ eventId: string }>();
  const incident = useTelemetryStore((state) =>
    state.incidents.find((item) => item.id === String(eventId))
  );
  const { location, isLoading, requestAndCaptureLocation, error: locationError } = usePhoneLocation();

  if (!incident) {
    return (
      <Screen>
        <SectionTitle kicker="Historique événementiel" title="Détail incident" subtitle={`ID : ${eventId ?? 'inconnu'}`} />
        <EmptyState
          title="Incident non trouvé"
          subtitle="Retournez à la liste Incidents puis rouvrez un élément valide."
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <SectionTitle
        kicker="Historique événementiel"
        title="Détail incident"
        subtitle={`Événement #${incident.id}`}
      />

      <SurfaceCard tone="soft">
        <View style={styles.header}>
          <Text style={styles.cardTitle}>Résumé de l'événement</Text>
          <SeverityBadge severity={incident.severity} />
        </View>
        <InfoPair label="Sévérité" value={severityLabel[incident.severity]} />
        <InfoPair label="Type d'événement" value={getEventTypeLabel(incident.eventType)} />
        <InfoPair label="Horodatage incident" value={formatIncidentTime(incident.createdAt)} />
        <InfoPair label="Confirmation" value={formatBoolean(incident.confirmed)} />
        <InfoPair label="Zone" value={incident.zoneId} />
        <InfoPair label="Device ID" value={incident.deviceId} />
      </SurfaceCard>

      <SurfaceCard>
        <Text style={styles.cardTitle}>Mesures capteurs complètes</Text>
        <InfoPair label="ax" value={formatNumber(incident.ax)} />
        <InfoPair label="ay" value={formatNumber(incident.ay)} />
        <InfoPair label="az" value={formatNumber(incident.az)} />
        <InfoPair label="accMag" value={formatNumber(incident.accMag)} />
        <InfoPair label="angleDeg" value={formatNumber(incident.angleDeg)} />
        <InfoPair label="angleDiff" value={formatNumber(incident.angleDiff)} />
        <InfoPair label="distCm" value={formatNumber(incident.distCm)} />
        <InfoPair label="Uptime capteur" value={formatSensorUptime(incident.timestampMs)} />
      </SurfaceCard>

      <SurfaceCard>
        <Text style={styles.cardTitle}>Localisation téléphone et partage</Text>
        <Text style={styles.helper}>
          {location
            ? `Latitude ${location.latitude.toFixed(6)} | Longitude ${location.longitude.toFixed(6)}`
            : 'Aucune localisation capturée'}
        </Text>
        {locationError ? <Text style={styles.error}>{locationError}</Text> : null}
        <EmergencyActions
          source={incident}
          location={location}
          onRefreshLocation={requestAndCaptureLocation}
          locationLoading={isLoading}
        />
      </SurfaceCard>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  helper: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
  },
});
