import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { LoadingState } from '@/components/LoadingState';
import { MetricTile } from '@/components/MetricTile';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { SeverityBadge } from '@/components/SeverityBadge';
import { SurfaceCard } from '@/components/SurfaceCard';
import { useTelemetryStore } from '@/store/telemetryStore';
import { colors, spacing } from '@/theme';
import { getEventTypeLabel } from '@/utils/eventType';
import { formatNumber, formatReceptionTime, formatSensorUptime } from '@/utils/format';

const clampPercent = (value: number, min: number, max: number): number => {
  if (max <= min) {
    return 0;
  }
  const normalized = ((value - min) / (max - min)) * 100;
  return Math.max(0, Math.min(100, normalized));
};

export const MonitoringScreen = () => {
  const currentStatus = useTelemetryStore((state) => state.currentStatus);
  const isLoading = useTelemetryStore((state) => state.isCurrentLoading);
  const error = useTelemetryStore((state) => state.currentError);

  if (isLoading) {
    return (
      <Screen>
        <SectionTitle kicker="Télémétrie live" title="Monitoring capteurs" subtitle="Flux de mesures temps réel" />
        <LoadingState />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <SectionTitle kicker="Télémétrie live" title="Monitoring capteurs" subtitle="Flux de mesures temps réel" />
        <EmptyState title="Erreur de lecture currentStatus/latest" subtitle={error} />
      </Screen>
    );
  }

  if (!currentStatus) {
    return (
      <Screen>
        <SectionTitle kicker="Télémétrie live" title="Monitoring capteurs" subtitle="Flux de mesures temps réel" />
        <EmptyState title="Aucune télémétrie disponible" subtitle="En attente de données provenant du module IoT." />
      </Screen>
    );
  }

  const shockPercent = clampPercent(currentStatus.accMag, 9.8, 25);
  const distanceRiskPercent = clampPercent(120 - currentStatus.distCm, 0, 120);
  const tiltPercent = clampPercent(currentStatus.angleDeg, 0, 90);

  return (
    <Screen>
      <SectionTitle
        kicker="Télémétrie live"
        title="Monitoring capteurs"
        subtitle={`Dernière donnée reçue : ${formatReceptionTime(currentStatus.updatedAt)}`}
      />

      <SurfaceCard tone="soft">
        <View style={styles.header}>
          <Text style={styles.title}>Contexte de supervision</Text>
          <SeverityBadge severity={currentStatus.severity} />
        </View>
        <Text style={styles.subtitle}>
          Device {currentStatus.deviceId} | Zone {currentStatus.zoneId} | État détecté :
          {` ${getEventTypeLabel(currentStatus.eventType)}`}
        </Text>
      </SurfaceCard>

      <Text style={styles.sectionLabel}>Indicateurs de risque</Text>
      <View style={styles.grid}>
        <MetricTile
          label="accMag"
          value={formatNumber(currentStatus.accMag)}
          hint="Niveau choc"
          emphasis={currentStatus.severity === 'grave' ? 'danger' : 'info'}
        />
        <MetricTile
          label="distCm"
          value={formatNumber(currentStatus.distCm)}
          unit="cm"
          hint="Proximité obstacle"
          emphasis={currentStatus.distCm < 12 ? 'warning' : 'default'}
        />
        <MetricTile label="angleDeg" value={formatNumber(currentStatus.angleDeg)} unit="deg" hint="Inclinaison" />
        <MetricTile label="angleDiff" value={formatNumber(currentStatus.angleDiff)} unit="deg" hint="Variation" />
      </View>

      <SurfaceCard>
        <Text style={styles.title}>Tendances instantanées</Text>
        <View style={styles.signalRow}>
          <Text style={styles.signalLabel}>Choc inertiel</Text>
          <View style={styles.signalTrack}>
            <View style={[styles.signalFill, { width: `${shockPercent}%`, backgroundColor: colors.danger }]} />
          </View>
          <Text style={styles.signalValue}>{Math.round(shockPercent)}%</Text>
        </View>
        <View style={styles.signalRow}>
          <Text style={styles.signalLabel}>Risque proximité</Text>
          <View style={styles.signalTrack}>
            <View style={[styles.signalFill, { width: `${distanceRiskPercent}%`, backgroundColor: colors.warning }]} />
          </View>
          <Text style={styles.signalValue}>{Math.round(distanceRiskPercent)}%</Text>
        </View>
        <View style={styles.signalRow}>
          <Text style={styles.signalLabel}>Instabilité angle</Text>
          <View style={styles.signalTrack}>
            <View style={[styles.signalFill, { width: `${tiltPercent}%`, backgroundColor: colors.info }]} />
          </View>
          <Text style={styles.signalValue}>{Math.round(tiltPercent)}%</Text>
        </View>
      </SurfaceCard>

      <Text style={styles.sectionLabel}>Axes inertiels et repères capteur</Text>
      <View style={styles.grid}>
        <MetricTile label="ax" value={formatNumber(currentStatus.ax)} />
        <MetricTile label="ay" value={formatNumber(currentStatus.ay)} />
        <MetricTile label="az" value={formatNumber(currentStatus.az)} />
        <MetricTile label="Uptime capteur" value={formatSensorUptime(currentStatus.timestampMs)} />
      </View>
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
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    lineHeight: 20,
  },
  sectionLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginTop: spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  signalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  signalLabel: {
    width: 110,
    color: colors.textSecondary,
    fontSize: 13,
  },
  signalTrack: {
    flex: 1,
    height: 8,
    borderRadius: 99,
    backgroundColor: colors.surfaceStrong,
    overflow: 'hidden',
  },
  signalFill: {
    height: '100%',
    borderRadius: 99,
  },
  signalValue: {
    width: 42,
    color: colors.textPrimary,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '700',
  },
});
