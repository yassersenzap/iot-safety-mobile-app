import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AlertBanner } from '@/components/AlertBanner';
import { EmptyState } from '@/components/EmptyState';
import { InfoPair } from '@/components/InfoPair';
import { LoadingState } from '@/components/LoadingState';
import { MetricTile } from '@/components/MetricTile';
import { PrimaryAction } from '@/components/PrimaryAction';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { SeverityBadge } from '@/components/SeverityBadge';
import { SurfaceCard } from '@/components/SurfaceCard';
import { usePhoneLocation } from '@/hooks/usePhoneLocation';
import { useTelemetryStore } from '@/store/telemetryStore';
import { colors, spacing } from '@/theme';
import { getEventTypeLabel } from '@/utils/eventType';
import {
  formatBoolean,
  formatIncidentTime,
  formatNumber,
  formatReceptionTime,
  formatSensorUptime,
  relativeFreshness,
} from '@/utils/format';
import { getLocationPermissionLabel } from '@/utils/location';
import { isCriticalSeverity, isWarningSeverity, severityLabel } from '@/utils/severity';

export const HomeScreen = () => {
  const router = useRouter();
  const currentStatus = useTelemetryStore((state) => state.currentStatus);
  const isCurrentLoading = useTelemetryStore((state) => state.isCurrentLoading);
  const currentError = useTelemetryStore((state) => state.currentError);
  const incidents = useTelemetryStore((state) => state.incidents);
  const { location, requestAndCaptureLocation, isLoading: isLocationLoading, permission } = usePhoneLocation();

  if (isCurrentLoading) {
    return (
      <Screen>
        <SectionTitle kicker="Supervision mobile" title="Vue opérationnelle" subtitle="Synchronisation en temps réel..." />
        <LoadingState />
      </Screen>
    );
  }

  if (currentError) {
    return (
      <Screen>
        <SectionTitle
          kicker="Supervision mobile"
          title="Vue opérationnelle"
          subtitle="Situation actuelle du véhicule en direct"
        />
        <EmptyState title="Erreur de connexion RTDB" subtitle={currentError} />
      </Screen>
    );
  }

  if (!currentStatus) {
    return (
      <Screen>
        <SectionTitle
          kicker="Supervision mobile"
          title="Vue opérationnelle"
          subtitle="Situation actuelle du véhicule en direct"
        />
        <EmptyState
          title="Aucune donnée currentStatus/latest"
          subtitle="Vérifiez que l'ESP32 publie bien dans Firebase Realtime Database."
        />
      </Screen>
    );
  }

  const hasWarning = isWarningSeverity(currentStatus.severity, currentStatus.confirmed);
  const hasCritical = isCriticalSeverity(currentStatus.severity, currentStatus.confirmed);
  const latestEvent = incidents[0];

  return (
    <Screen>
      <SectionTitle
        kicker="Supervision mobile"
        title="Vue opérationnelle"
        subtitle="Extension mobile du dashboard web - données temps réel RTDB"
      />

      {hasWarning ? (
        <AlertBanner
          severity="leger"
          message="Un événement léger confirmé est actif. Continuez la surveillance depuis Monitoring et Incidents."
        />
      ) : null}

      {hasCritical ? (
        <AlertBanner
          severity="grave"
          message="Événement grave confirmé détecté. Priorisez les actions d'urgence immédiatement."
        />
      ) : null}

      <SurfaceCard tone="soft">
        <Text style={styles.cardSectionLabel}>Situation actuelle du véhicule</Text>
        <View style={styles.statusHeader}>
          <View style={styles.statusLead}>
            <Text style={styles.cardTitle}>{getEventTypeLabel(currentStatus.eventType)}</Text>
            <Text style={styles.helper}>Dernière donnée reçue : {formatReceptionTime(currentStatus.updatedAt)}</Text>
          </View>
          <SeverityBadge severity={currentStatus.severity} />
        </View>
        <InfoPair label="Statut de confirmation" value={formatBoolean(currentStatus.confirmed)} />
        <InfoPair label="Ancienneté de la mesure" value={relativeFreshness(currentStatus.updatedAt)} />
        <InfoPair label="Uptime capteur" value={formatSensorUptime(currentStatus.timestampMs)} />
        <InfoPair label="Zone" value={currentStatus.zoneId} />
        <InfoPair label="Device ID" value={currentStatus.deviceId} />
      </SurfaceCard>

      <Text style={styles.sectionLabel}>Indicateurs live prioritaires</Text>
      <View style={styles.metricsGrid}>
        <MetricTile
          label="Magnitude accélération"
          value={formatNumber(currentStatus.accMag)}
          hint="Force inertielle globale"
          emphasis={hasCritical ? 'danger' : 'info'}
        />
        <MetricTile
          label="Distance obstacle"
          value={formatNumber(currentStatus.distCm)}
          unit="cm"
          hint="Mesure HC-SR04"
          emphasis={currentStatus.distCm < 12 ? 'warning' : 'default'}
        />
        <MetricTile
          label="Angle absolu"
          value={formatNumber(currentStatus.angleDeg)}
          unit="deg"
          hint="Inclinaison véhicule"
        />
        <MetricTile
          label="Variation angle"
          value={formatNumber(currentStatus.angleDiff)}
          unit="deg"
          hint="Delta orientation"
        />
      </View>

      <SurfaceCard>
        <Text style={styles.cardSectionLabel}>Position téléphone (assistance d'urgence)</Text>
        <Text style={styles.helper}>
          {location
            ? `Latitude ${location.latitude.toFixed(6)} | Longitude ${location.longitude.toFixed(6)}`
            : 'Position non capturée pour le moment'}
        </Text>
        <Text style={styles.metaMuted}>Statut autorisation : {getLocationPermissionLabel(permission)}</Text>
        <PrimaryAction
          label="Actualiser la position"
          onPress={requestAndCaptureLocation}
          loading={isLocationLoading}
          variant="ghost"
        />
      </SurfaceCard>

      <SurfaceCard tone="soft">
        <Text style={styles.cardSectionLabel}>Dernier incident enregistré (historique)</Text>
        {latestEvent ? (
          <>
            <InfoPair label="Sévérité enregistrée" value={severityLabel[latestEvent.severity]} />
            <InfoPair label="Type d'événement" value={getEventTypeLabel(latestEvent.eventType)} />
            <InfoPair label="Horodatage incident" value={formatIncidentTime(latestEvent.createdAt)} />
            <InfoPair label="Confirmation" value={formatBoolean(latestEvent.confirmed)} />
            <PrimaryAction
              label="Ouvrir le détail incident"
              onPress={() => router.push(`/incidents/${latestEvent.id}`)}
              variant="ghost"
            />
          </>
        ) : (
          <Text style={styles.helper}>Aucun incident enregistré dans events.</Text>
        )}
      </SurfaceCard>

      {hasCritical ? (
        <PrimaryAction label="Ouvrir la vue d'urgence" onPress={() => router.push('/emergency')} variant="danger" />
      ) : null}
    </Screen>
  );
};

const styles = StyleSheet.create({
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  statusLead: {
    flex: 1,
    gap: spacing.xxs,
  },
  cardSectionLabel: {
    color: colors.info,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitle: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 20,
    lineHeight: 26,
  },
  helper: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  metaMuted: {
    color: colors.textMuted,
    fontSize: 12,
  },
  sectionLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginTop: spacing.xs,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
