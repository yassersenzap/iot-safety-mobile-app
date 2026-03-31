import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { EventRow } from '@/components/EventRow';
import { LoadingState } from '@/components/LoadingState';
import { MetricTile } from '@/components/MetricTile';
import { Screen } from '@/components/Screen';
import { SectionTitle } from '@/components/SectionTitle';
import { SurfaceCard } from '@/components/SurfaceCard';
import { useTelemetryStore } from '@/store/telemetryStore';
import { colors, spacing } from '@/theme';

export const IncidentsScreen = () => {
  const router = useRouter();
  const incidents = useTelemetryStore((state) => state.incidents);
  const isLoading = useTelemetryStore((state) => state.isIncidentsLoading);
  const error = useTelemetryStore((state) => state.incidentsError);
  const normalCount = incidents.filter((item) => item.severity === 'normal').length;
  const warningCount = incidents.filter((item) => item.severity === 'leger').length;
  const criticalCount = incidents.filter((item) => item.severity === 'grave').length;

  return (
    <Screen>
      <SectionTitle
        kicker="Historique événementiel"
        title="Incidents"
        subtitle={`${incidents.length} événements classés du plus récent au plus ancien`}
      />

      <SurfaceCard tone="soft">
        <Text style={styles.summaryTitle}>Répartition par sévérité</Text>
        <View style={styles.summaryGrid}>
          <MetricTile label="Grave" value={String(criticalCount)} emphasis="danger" />
          <MetricTile label="Léger" value={String(warningCount)} emphasis="warning" />
          <MetricTile label="Normal" value={String(normalCount)} emphasis="info" />
        </View>
      </SurfaceCard>

      <Text style={styles.listTitle}>Journal des incidents</Text>
      {isLoading ? <LoadingState label="Chargement de l'historique..." /> : null}
      {error ? <EmptyState title="Erreur de lecture events" subtitle={error} /> : null}
      {!isLoading && !error && incidents.length === 0 ? (
        <EmptyState title="Aucun incident détecté" subtitle="La collection events est actuellement vide." />
      ) : null}
      {!isLoading && !error
        ? incidents.map((event) => (
            <EventRow key={event.id} event={event} onPress={() => router.push(`/incidents/${event.id}`)} />
          ))
        : null}
    </Screen>
  );
};

const styles = StyleSheet.create({
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  listTitle: {
    color: colors.textSecondary,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginTop: spacing.xs,
  },
});
