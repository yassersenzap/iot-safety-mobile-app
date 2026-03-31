import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AlertBanner } from '@/components/AlertBanner';
import { EmptyState } from '@/components/EmptyState';
import { EmergencyActions } from '@/components/EmergencyActions';
import { InfoPair } from '@/components/InfoPair';
import { PrimaryAction } from '@/components/PrimaryAction';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { SeverityBadge } from '@/components/SeverityBadge';
import { SurfaceCard } from '@/components/SurfaceCard';
import { usePhoneLocation } from '@/hooks/usePhoneLocation';
import { useTelemetryStore } from '@/store/telemetryStore';
import { colors, spacing } from '@/theme';
import { getEventTypeLabel } from '@/utils/eventType';
import { formatBoolean, formatReceptionTime } from '@/utils/format';
import { getLocationPermissionLabel } from '@/utils/location';
import { isCriticalSeverity, severityLabel } from '@/utils/severity';

export const EmergencyScreen = () => {
  const router = useRouter();
  const currentStatus = useTelemetryStore((state) => state.currentStatus);
  const { location, requestAndCaptureLocation, isLoading, error: locationError, permission } = usePhoneLocation();

  if (!currentStatus || !isCriticalSeverity(currentStatus.severity, currentStatus.confirmed)) {
    return (
      <Screen>
        <SectionTitle kicker="Mode urgence" title="Centre d'urgence" subtitle="Actions prioritaires" />
        <EmptyState
          title="Aucune alerte grave confirmée"
          subtitle="L'état courant n'est pas critique. Vous pouvez revenir au dashboard."
        />
        <PrimaryAction label="Retour dashboard" onPress={() => router.replace('/')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <SectionTitle kicker="Mode urgence" title="Centre d'urgence" subtitle="Priorité maximale" />

      <AlertBanner
        severity="grave"
        message="Un incident grave confirmé est actif. Déclenchez immédiatement les actions de communication et d'assistance."
      />

      <SurfaceCard tone="critical">
        <View style={styles.header}>
          <Text style={styles.title}>Incident critique actif</Text>
          <SeverityBadge severity={currentStatus.severity} />
        </View>
        <InfoPair label="Niveau d'alerte" value={severityLabel[currentStatus.severity]} />
        <InfoPair label="Type d'incident" value={getEventTypeLabel(currentStatus.eventType)} />
        <InfoPair label="Confirmation" value={formatBoolean(currentStatus.confirmed)} />
        <InfoPair label="Dernière donnée reçue" value={formatReceptionTime(currentStatus.updatedAt)} />
        <InfoPair label="Zone" value={currentStatus.zoneId} />
        <InfoPair label="Device ID" value={currentStatus.deviceId} />
      </SurfaceCard>

      <SurfaceCard tone="soft">
        <Text style={styles.title}>Position téléphone</Text>
        <Text style={styles.helper}>
          {location
            ? `Latitude ${location.latitude.toFixed(6)} - Longitude ${location.longitude.toFixed(6)}`
            : "Position non capturée. Rafraîchissez la position pour enrichir l'alerte."}
        </Text>
        <Text style={styles.meta}>Statut autorisation : {getLocationPermissionLabel(permission)}</Text>
        {locationError ? <Text style={styles.error}>{locationError}</Text> : null}
      </SurfaceCard>

      <SurfaceCard>
        <EmergencyActions
          source={currentStatus}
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
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 18,
  },
  helper: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  meta: {
    color: colors.textMuted,
    fontSize: 12,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
  },
});

